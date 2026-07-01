"use client";

import { exportCsv, exportExcel } from "@/lib/export";

export interface ExportButtonsProps {
  data: Record<string, unknown>[];
  filename: string;
}

export function ExportButtons({ data, filename }: ExportButtonsProps) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => exportCsv(data, filename)}
        disabled={!data.length}
        className="px-3 py-1.5 text-sm border rounded hover:bg-gray-50 disabled:opacity-50"
      >
        Export CSV
      </button>
      <button
        onClick={() => exportExcel(data, filename)}
        disabled={!data.length}
        className="px-3 py-1.5 text-sm border rounded hover:bg-gray-50 disabled:opacity-50"
      >
        Export Excel
      </button>
    </div>
  );
}
