import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";
import { isDemoMode } from "@/lib/demo";
import { demoEtlStatus } from "@/lib/demo-data";

export async function GET() {
  try {
    if (isDemoMode()) {
      return NextResponse.json(demoEtlStatus);
    }
    const data = await apiFetch("/etl/status");
    return NextResponse.json(data);
  } catch (err: unknown) {
    return apiErrorResponse(err);
  }
}
