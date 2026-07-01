"use client";

import { cn } from "@/lib/utils";
import { MobileTable } from "./mobile-table";

export interface TableColumn {
  key: string;
  label: string;
  align?: "left" | "right" | "center";
  render?: (row: unknown) => React.ReactNode;
}

interface ResponsiveTableProps {
  columns: TableColumn[];
  rows: unknown[];
  rowKey?: (row: unknown, index: number) => string | number;
  className?: string;
}

export function ResponsiveTable({
  columns,
  rows,
  rowKey,
  className,
}: ResponsiveTableProps) {
  if (!rows.length) return null;

  const mobileRows = rows.map((row) => {
    const obj: Record<string, unknown> = {};
    for (const col of columns) {
      const value = col.render ? col.render(row) : (row as Record<string, unknown>)[col.key];
      obj[col.label] = value ?? (row as Record<string, unknown>)[col.key];
    }
    return obj;
  });

  const mobileColumns = columns.map((c) => c.label);

  return (
    <div className={cn("min-w-0", className)}>
      <div className="overflow-x-auto hidden lg:block">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "p-2 font-semibold border-b whitespace-nowrap",
                    col.align === "right"
                      ? "text-right"
                      : col.align === "center"
                      ? "text-center"
                      : "text-left"
                  )}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={rowKey ? rowKey(row, i) : i} className="border-t">
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn(
                      "p-2 whitespace-nowrap",
                      col.align === "right"
                        ? "text-right"
                        : col.align === "center"
                        ? "text-center"
                        : "text-left"
                    )}
                  >
                    {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <MobileTable
        columns={mobileColumns}
        rows={mobileRows}
        keyField={rowKey ? "__idx" : undefined}
      />
    </div>
  );
}
