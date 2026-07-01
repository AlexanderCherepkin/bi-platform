import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      sources?: string[];
      dry_run?: boolean;
    };
    const data = await apiFetch("/etl/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sources: body.sources,
        dry_run: body.dry_run ?? false,
      }),
    });
    return NextResponse.json(data);
  } catch (err: unknown) {
    return apiErrorResponse(err);
  }
}
