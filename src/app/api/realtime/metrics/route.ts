import { NextResponse } from "next/server";
import { isDemoMode } from "@/lib/demo";

const API_BASE = process.env.API_URL || "http://localhost:8000";
const API_USER = process.env.API_USER || "admin";
const API_PASS = process.env.API_PASS || "admin123";

let cachedToken: string | null = null;
let tokenExpiresAt = 0;

async function getToken(): Promise<string> {
  if (cachedToken && tokenExpiresAt > Date.now() + 60_000) {
    return cachedToken;
  }
  const res = await fetch(`${API_BASE}/auth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ username: API_USER, password: API_PASS }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Auth failed: ${res.status}`);
  const data = await res.json();
  cachedToken = data.access_token ?? null;
  tokenExpiresAt = Date.now() + 8 * 60 * 60 * 1000;
  if (!cachedToken) throw new Error("No access_token in auth response");
  return cachedToken;
}

export async function GET() {
  try {
    if (isDemoMode()) {
      const encoder = new TextEncoder();
      let interval: NodeJS.Timeout | null = null;
      const stream = new ReadableStream({
        start(controller) {
          controller.enqueue(encoder.encode("data: {\"demo\":true}\n\n"));
          interval = setInterval(() => {
            controller.enqueue(encoder.encode("data: {\"demo\":true}\n\n"));
          }, 30_000);
        },
        cancel() {
          if (interval) clearInterval(interval);
        },
      });
      return new Response(stream, {
        status: 200,
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      });
    }

    const token = await getToken();
    const res = await fetch(`${API_BASE}/realtime/metrics`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "text/event-stream",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`SSE upstream error ${res.status}`);
    }

    if (!res.body) {
      throw new Error("SSE upstream returned empty body");
    }

    return new Response(res.body, {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Realtime SSE proxy error:", message);
    return NextResponse.json(
      { error: `Realtime unavailable: ${message}` },
      { status: 503 }
    );
  }
}
