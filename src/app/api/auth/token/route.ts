import { NextResponse } from "next/server";
import { isDemoMode } from "@/lib/demo";
import { createDemoAccessToken } from "@/lib/demo-data";

const API_BASE = process.env.API_URL || "http://localhost:8000";

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const username = form.get("username")?.toString() || "";
    const password = form.get("password")?.toString() || "";

    if (isDemoMode()) {
      const users: Record<string, string> = {
        admin: "admin123",
        ceo: "ceo123",
        cfo: "cfo123",
        sales_head: "sales123",
        manager1: "manager123",
      };
      if (users[username] !== password) {
        return NextResponse.json({ detail: "Incorrect username or password" }, { status: 401 });
      }
      const role = username === "manager1" ? "manager" : username;
      const access_token = createDemoAccessToken(username, role);
      return NextResponse.json({ access_token, role }, { status: 200 });
    }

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
