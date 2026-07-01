"use client";

import { DataTable } from "@/components/db-overview/data-table";

interface ResultsPanelProps {
  columns: string[];
  rows: Record<string, unknown>[];
}

export function ResultsPanel({ columns, rows }: ResultsPanelProps) {
  return (
    <DataTable
      columns={columns}
      rows={rows}
      caption={rows.length > 0 ? `Всего строк: ${rows.length}` : undefined}
      title="Результаты SQL-запроса"
      filename={`sql-query-${new Date().toISOString().slice(0, 10)}`}
    />
  );
}
