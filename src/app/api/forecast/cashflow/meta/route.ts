import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";

export async function GET() {
  try {
    const data = await apiFetch("/forecast/cashflow/meta");
    return NextResponse.json(data);
  } catch (err: unknown) {
    return apiErrorResponse(err);
  }
}
