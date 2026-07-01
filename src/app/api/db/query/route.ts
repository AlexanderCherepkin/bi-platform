import { NextResponse } from "next/server";
import { runSql, apiErrorResponse } from "@/lib/api";

export async function POST(request: Request) {
  try {
    const { sql, params } = await request.json();
    const data = await runSql(sql, params);
    return NextResponse.json(data);
  } catch (error: unknown) {
    return apiErrorResponse(error, 400);
  }
}
