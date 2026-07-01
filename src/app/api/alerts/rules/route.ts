import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";
import { isDemoMode } from "@/lib/demo";
import { demoAlerts } from "@/lib/demo-data";

export async function GET() {
  try {
    if (isDemoMode()) {
      return NextResponse.json(demoAlerts);
    }
    const data = await apiFetch("/alerts/rules");
    return NextResponse.json(data);
  } catch (err: unknown) {
    return apiErrorResponse(err);
  }
}
