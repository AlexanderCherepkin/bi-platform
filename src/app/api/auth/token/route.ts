import { NextResponse } from "next/server";

const API_BASE = process.env.API_URL || "http://localhost:8000";

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const username = form.get("username")?.toString() || "";
    const password = form.get("password")?.toString() || "";

    const res = await fetch(`${API_BASE}/auth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ username, password }),
      cache: "no-store",
    });

    const data = await res.json().catch(() => ({}));

    return NextResponse.json(data, { status: res.status });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Auth proxy error:", message);
    return NextResponse.json(
      { detail: "Backend authentication service unavailable" },
      { status: 503 }
    );
  }
}
