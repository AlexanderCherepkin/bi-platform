"use client";

import { cn } from "@/lib/utils";

interface MobileTableProps {
  columns: string[];
  rows: Record<string, unknown>[];
  className?: string;
  keyField?: string;
  renderCell?: (col: string, value: unknown) => React.ReactNode;
}

export function MobileTable({
  columns,
  rows,
  className,
  keyField,
  renderCell,
}: MobileTableProps) {
  if (!rows.length) return null;

  return (
    <div className={cn("lg:hidden divide-y", className)}>
      {rows.map((row, i) => (
        <div key={keyField ? String(row[keyField]) : i} className="py-2 px-3">
          {columns.map((col) => {
            const value = row[col];
            const rendered = renderCell ? renderCell(col, value) : defaultRender(value);
            return (
              <div key={col} className="flex justify-between gap-3 py-0.5">
                <span className="text-xs text-gray-500">{col}</span>
                <span className="text-sm text-right">{rendered}</span>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function isReactElement(value: unknown): boolean {
  return value != null && typeof value === "object" && "$$typeof" in (value as object);
}

function defaultRender(value: unknown): React.ReactNode {
  if (value === null || value === undefined) return <span className="text-gray-400">NULL</span>;
  if (isReactElement(value)) return value as React.ReactNode;
  return String(value).substring(0, 200);
}
