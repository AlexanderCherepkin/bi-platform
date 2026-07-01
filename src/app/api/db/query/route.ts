import { NextResponse } from "next/server";
import { runSql, apiErrorResponse } from "@/lib/api";
import { isDemoMode } from "@/lib/demo";

export async function POST(request: Request) {
  try {
    const { sql } = await request.json();
    if (isDemoMode()) {
      return NextResponse.json({
        columns: ["demo", "message"],
        rows: [["demo", "В демо-режиме SQL-запросы не выполняются на реальной базе."]],
      });
    }
    const data = await runSql(sql);
    return NextResponse.json(data);
  } catch (error: unknown) {
    return apiErrorResponse(error, 400);
  }
}
