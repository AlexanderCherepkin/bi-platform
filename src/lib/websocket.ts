import { getToken } from "@/lib/auth";
import type { RealtimeEvent } from "@/lib/realtime";

export interface WebSocketStreamOptions {
  token?: string;
  url?: string;
  onEvent: (evt: RealtimeEvent) => void;
  onError?: (err: Event) => void;
  onClose?: () => void;
  reconnect?: boolean;
}

const RECONNECT_INITIAL_MS = 1000;
const RECONNECT_MAX_MS = 30000;

function getDefaultWsUrl(): string {
  if (typeof window === "undefined") return "";
  if (process.env.NEXT_PUBLIC_WS_URL) return process.env.NEXT_PUBLIC_WS_URL;
  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  const host = window.location.hostname || "localhost";
  return `${protocol}//${host}:8000/realtime/ws`;
}

function normalizeMessage(raw: unknown): RealtimeEvent {
  const msg = raw as Record<string, unknown>;
  if (msg.type === "metrics_update") {
    return { event: "metrics_update", data: msg.payload ?? msg.data };
  }
  if (msg.type === "heartbeat") {
    return { event: "heartbeat", data: msg.payload ?? msg.data ?? {} };
  }
  if (msg.type === "connected") {
    return { event: "connected", data: msg.payload ?? msg.data };
  }
  if (msg.type === "alert") {
    return { event: "alert", data: msg.payload ?? msg.data };
  }
  return { event: "connected", data: raw };
}

export function createWebSocketStream({
  token,
  url,
  onEvent,
  onError,
  onClose,
  reconnect = true,
}: WebSocketStreamOptions): { close: () => void } {
  let ws: WebSocket | null = null;
  let disposed = false;
  let reconnectDelay = RECONNECT_INITIAL_MS;

  const target = url || getDefaultWsUrl();
  const authToken = token || getToken();

  function connect() {
    if (disposed || !target) return;

    try {
      ws = new WebSocket(target);
    } catch (err) {
      if (onError) onError(err as Event);
      scheduleReconnect();
      return;
    }

    ws.onopen = () => {
      reconnectDelay = RECONNECT_INITIAL_MS;
      if (authToken) {
        ws?.send(JSON.stringify({ type: "auth", token: authToken }));
      }
    };

    ws.onmessage = (event) => {
      try {
        const raw = JSON.parse(event.data);
        onEvent(normalizeMessage(raw));
      } catch {
        // Ignore malformed messages
      }
    };

    ws.onerror = (err) => {
      if (onError && ws) onError(err);
    };

    ws.onclose = () => {
      ws = null;
      if (onClose) onClose();
      if (!disposed && reconnect) {
        scheduleReconnect();
      }
    };
  }

  function scheduleReconnect() {
    setTimeout(() => {
      reconnectDelay = Math.min(reconnectDelay * 2, RECONNECT_MAX_MS);
      connect();
    }, reconnectDelay);
  }

  connect();

  return {
    close: () => {
      disposed = true;
      ws?.close();
      ws = null;
    },
  };
}
