"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExportButtons } from "@/components/ui/export-buttons";
import { MobileTable } from "@/components/ui/mobile-table";

interface DataTableProps {
  columns: string[];
  rows: Record<string, unknown>[];
  caption?: string;
  title?: string;
  filename?: string;
}

export function DataTable({ columns, rows, caption, title, filename }: DataTableProps) {
  if (!rows.length) {
    return (
      <Card className="p-8 text-center text-gray-500">
        Нет данных для отображения
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      {title && (
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <CardTitle>{title}</CardTitle>
            <ExportButtons data={rows} filename={filename || "export"} />
          </div>
        </CardHeader>
      )}
      <CardContent className="p-0 overflow-x-auto max-h-[60vh] overflow-y-auto lg:max-h-none">
        <div className="overflow-x-auto hidden lg:block">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 sticky top-0">
              <tr>
                {columns.map((col) => (
                  <th
                    key={col}
                    className="text-left p-3 font-semibold border-b whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-t hover:bg-gray-50">
                  {columns.map((col) => (
                    <td key={col} className="p-3 whitespace-nowrap">
                      {row[col] !== null ? (
                        String(row[col]).substring(0, 100)
                      ) : (
                        <span className="text-gray-400">NULL</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <MobileTable columns={columns} rows={rows} />
      </CardContent>
      {caption && <p className="p-3 text-gray-500 text-sm border-t">{caption}</p>}
    </Card>
  );
}
