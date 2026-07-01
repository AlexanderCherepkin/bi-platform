import { NextResponse } from "next/server";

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

export async function apiFetch(path: string, options: RequestInit = {}) {
  const token = await getToken();
  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const detail = err?.detail ?? err?.message ?? err;
    const text =
      typeof detail === "string"
        ? detail
        : JSON.stringify(detail) || `API error ${res.status}`;
    throw new Error(text);
  }

  return res.json();
}

export async function runSql(sql: string, params?: Record<string, string | number | boolean | null>) {
  return apiFetch("/db/query", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sql, params }),
  });
}

export function apiErrorResponse(error: unknown, status = 503) {
  const message = error instanceof Error ? error.message : String(error);
  console.error("API error:", message);
  return NextResponse.json(
    { error: `Backend API unavailable: ${message}` },
    { status }
  );
}
