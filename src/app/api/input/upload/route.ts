import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const data = await apiFetch("/input/upload", {
      method: "POST",
      body: formData,
    });
    return NextResponse.json(data);
  } catch (err: unknown) {
    return apiErrorResponse(err);
  }
}
