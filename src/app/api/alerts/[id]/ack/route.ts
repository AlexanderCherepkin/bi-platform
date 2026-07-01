import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";
import { isDemoMode } from "@/lib/demo";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (isDemoMode()) {
      return NextResponse.json({ alert_id: Number(id), status: "acknowledged" });
    }
    const data = await apiFetch(`/alerts/${id}/ack`, { method: "POST" });
    return NextResponse.json(data);
  } catch (err: unknown) {
    return apiErrorResponse(err);
  }
}
