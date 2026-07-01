import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";
import { isDemoMode } from "@/lib/demo";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    if (isDemoMode()) {
      return NextResponse.json({
        status: "demo",
        rows: 12,
        message: "В демо-режиме импорт не сохраняется в базу данных.",
      });
    }
    const data = await apiFetch("/input/upload", {
      method: "POST",
      body: formData,
    });
    return NextResponse.json(data);
  } catch (err: unknown) {
    return apiErrorResponse(err);
  }
}
