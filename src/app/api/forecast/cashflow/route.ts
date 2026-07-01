import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";
import { isDemoMode } from "@/lib/demo";
import { demoCashflowData } from "@/lib/demo-data";
import type { ForecastPoint } from "@/types/forecast";

export async function GET() {
  try {
    if (isDemoMode()) {
      const actual: ForecastPoint[] = demoCashflowData.map((r, i) => ({
        forecast_date: `2026-${String(i + 1).padStart(2, "0")}-01`,
        metric_type: "net_cashflow",
        predicted_value: Number(r.net_cashflow),
        lower_bound: Number(r.net_cashflow) * 0.9,
        upper_bound: Number(r.net_cashflow) * 1.1,
        model_name: "SARIMA",
        generated_at: "2026-06-30T00:00:00Z",
      }));
      const future: ForecastPoint[] = [
        { forecast_date: "2026-07-01", metric_type: "net_cashflow", predicted_value: 280000, lower_bound: 250000, upper_bound: 310000, model_name: "SARIMA", generated_at: "2026-06-30T00:00:00Z" },
        { forecast_date: "2026-08-01", metric_type: "net_cashflow", predicted_value: 310000, lower_bound: 280000, upper_bound: 340000, model_name: "SARIMA", generated_at: "2026-06-30T00:00:00Z" },
        { forecast_date: "2026-09-01", metric_type: "net_cashflow", predicted_value: 330000, lower_bound: 300000, upper_bound: 360000, model_name: "SARIMA", generated_at: "2026-06-30T00:00:00Z" },
      ];
      return NextResponse.json([...actual, ...future]);
    }
    const data = await apiFetch("/forecast/cashflow");
    return NextResponse.json(data);
  } catch (err: unknown) {
    return apiErrorResponse(err);
  }
}
