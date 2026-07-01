import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.toString();
    const qs = query ? `?${query}` : "";
    const data = await apiFetch(`/metrics/budget-vs-actual${qs}`);
    return NextResponse.json(data);
  } catch (error: unknown) {
    return apiErrorResponse(error);
  }
}
