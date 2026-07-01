import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";
import { isDemoMode } from "@/lib/demo";
import { demoPnlWaterfall } from "@/lib/demo-data";

export async function GET(request: Request) {
  try {
    if (isDemoMode()) {
      return NextResponse.json(demoPnlWaterfall);
    }
    const { searchParams } = new URL(request.url);
    const query = searchParams.toString();
    const qs = query ? `?${query}` : "";
    const data = await apiFetch(`/metrics/pnl-waterfall${qs}`);
    return NextResponse.json(data);
  } catch (error: unknown) {
    return apiErrorResponse(error);
  }
}
