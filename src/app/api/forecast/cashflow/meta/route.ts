import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";
import { isDemoMode } from "@/lib/demo";

export async function GET() {
  try {
    if (isDemoMode()) {
      return NextResponse.json({
        model_name: "SARIMA",
        mape: 8.5,
        last_trained: "2026-06-30T00:00:00Z",
        horizon_days: 90,
      });
    }
    const data = await apiFetch("/forecast/cashflow/meta");
    return NextResponse.json(data);
  } catch (err: unknown) {
    return apiErrorResponse(err);
  }
}
