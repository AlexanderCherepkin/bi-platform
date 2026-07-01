import { NextResponse } from "next/server";
import { apiFetch, apiErrorResponse } from "@/lib/api";
import { isDemoMode } from "@/lib/demo";

const demoDimensions = {
  departments: ["Продажи", "Закупки", "Маркетинг", "Бухгалтерия", "IT"],
  counterparties: ["ООО Альфа", "ООО Бета", "ИП Гамма", "ООО Дельта"],
  currencies: ["RUB", "USD", "EUR", "CNY"],
  managers: ["Иванов А.", "Петров Б.", "Сидоров В.", "Козлова Г."],
};

export async function GET() {
  try {
    if (isDemoMode()) {
      return NextResponse.json(demoDimensions);
    }
    const data = await apiFetch("/db/dimensions");
    return NextResponse.json(data);
  } catch (error: unknown) {
    return apiErrorResponse(error);
  }
}
