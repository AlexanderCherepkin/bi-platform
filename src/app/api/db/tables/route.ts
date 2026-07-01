import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";
import { isDemoMode } from "@/lib/demo";
import { demoDbTables } from "@/lib/demo-data";

export async function GET() {
  try {
    if (isDemoMode()) {
      return NextResponse.json(demoDbTables);
    }
    const data = await apiFetch("/db/tables");
    return NextResponse.json(data);
  } catch (error: unknown) {
    return apiErrorResponse(error);
  }
}
