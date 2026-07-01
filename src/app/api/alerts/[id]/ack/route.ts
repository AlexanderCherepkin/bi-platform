import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const data = await apiFetch(`/alerts/${id}/ack`, { method: "POST" });
    return NextResponse.json(data);
  } catch (err: unknown) {
    return apiErrorResponse(err);
  }
}
