import { getToken } from "@/lib/auth";
import { createWebSocketStream } from "@/lib/websocket";
import { isDemoMode } from "@/lib/demo";

export interface RealtimeEvent {
  event: "connected" | "metrics_update" | "heartbeat" | "alert";
  data?: unknown;
}

export function createRealtimeStream(
  onEvent: (evt: RealtimeEvent) => void,
  onError?: (err: Event) => void
): { close: () => void } {
  const token = typeof window !== "undefined" ? getToken() : null;

  if (isDemoMode()) {
    return createSSEStream(onEvent, onError);
  }

  if (token && typeof window !== "undefined" && "WebSocket" in window) {
    let sseFallback: { close: () => void } | null = null;
    let closed = false;

    const ws = createWebSocketStream({
      token,
      onEvent,
      onError,
      onClose: () => {
        if (!closed) {
          sseFallback = createSSEStream(onEvent, onError);
        }
      },
      reconnect: false,
    });

    return {
      close: () => {
        closed = true;
        ws.close();
        sseFallback?.close();
      },
    };
  }

  return createSSEStream(onEvent, onError);
}

function createSSEStream(
  onEvent: (evt: RealtimeEvent) => void,
  onError?: (err: Event) => void
): { close: () => void } {
  const es = new EventSource("/api/realtime/metrics");

  es.addEventListener("connected", (e) => {
    onEvent({ event: "connected", data: safeJson((e as MessageEvent).data) });
  });

  es.addEventListener("metrics_update", (e) => {
    onEvent({ event: "metrics_update", data: safeJson((e as MessageEvent).data) });
  });

  es.addEventListener("heartbeat", (e) => {
    onEvent({ event: "heartbeat", data: safeJson((e as MessageEvent).data) });
  });

  es.addEventListener("alert", (e) => {
    onEvent({ event: "alert", data: safeJson((e as MessageEvent).data) });
  });

  es.onerror = (err) => {
    if (onError) onError(err);
  };

  return {
    close: () => {
      es.close();
    },
  };
}

function safeJson(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}
