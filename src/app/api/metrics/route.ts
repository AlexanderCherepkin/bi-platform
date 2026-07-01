import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";
import { isDemoMode } from "@/lib/demo";
import { demoPnlData, demoCashflowData } from "@/lib/demo-data";

export async function GET(request: Request) {
  try {
    if (isDemoMode()) {
      return NextResponse.json({ pnl: demoPnlData, cashflow: demoCashflowData });
    }
    const { searchParams } = new URL(request.url);
    const query = searchParams.toString();
    const qs = query ? `?${query}` : "";
    const [pnl, cashflow] = await Promise.all([
      apiFetch(`/metrics/pnl${qs}`),
      apiFetch(`/metrics/cashflow${qs}`),
    ]);
    return NextResponse.json({ pnl, cashflow });
  } catch (error: unknown) {
    return apiErrorResponse(error);
  }
}
