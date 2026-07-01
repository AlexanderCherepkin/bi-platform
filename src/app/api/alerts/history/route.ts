import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";
import { isDemoMode } from "@/lib/demo";
import { demoAlertHistory } from "@/lib/demo-data";

export async function GET(request: Request) {
  try {
    if (isDemoMode()) {
      return NextResponse.json(demoAlertHistory);
    }
    const { searchParams } = new URL(request.url);
    const qs = searchParams.toString();
    const data = await apiFetch(`/alerts/history${qs ? `?${qs}` : ""}`);
    return NextResponse.json(data);
  } catch (err: unknown) {
    return apiErrorResponse(err);
  }
}
