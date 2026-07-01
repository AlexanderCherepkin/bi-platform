"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { DataTable } from "@/components/db-overview/data-table";
import { Card, CardContent } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";

export default function TransactionsDrilldownPage() {
  return (
    <Suspense fallback={<div className="p-8">Загрузка...</div>}>
      <TransactionsDrilldownContent />
    </Suspense>
  );
}

function TransactionsDrilldownContent() {
  const searchParams = useSearchParams();
  const year = searchParams.get("year");
  const month = searchParams.get("month");

  const [columns, setColumns] = useState<string[]>([]);
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);

  const periodLabel = useMemo(
    () => (year && month ? `${year}-${String(month).padStart(2, "0")}` : "Все периоды"),
    [year, month]
  );

  useEffect(() => {
    const filters: string[] = [];
    const params: Record<string, string | number> = {};
    if (year) {
      filters.push("t.transaction_date BETWEEN :start AND :end");
      params["start"] = `${year}-${String(month || "01").padStart(2, "0")}-01`;
      const lastDay = new Date(Number(year), Number(month || 12), 0).getDate();
      params["end"] = `${year}-${String(month || "12").padStart(2, "0")}-${lastDay}`;
    }

    const sql = `
      SELECT
        t.transaction_id,
        t.transaction_date,
        t.posting_date,
        t.document_number,
        a.account_name,
        c.currency_code,
        t.amount_original,
        t.amount_rub,
        t.source_system,
        t.is_manual_entry,
        t.description
      FROM fact_transactions t
      LEFT JOIN dim_account a ON a.account_id = t.account_id
      LEFT JOIN dim_currency c ON c.currency_id = t.currency_id
      ${filters.length ? "WHERE " + filters.join(" AND ") : ""}
      ORDER BY t.transaction_date DESC
      LIMIT 500
    `;

    fetch("/api/db/query", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sql, params }),
    })
      .then((r) => r.json())
      .then((data) => {
        setColumns(data.columns || []);
        setRows(data.rows || []);
        setLoading(false);
      });
  }, [year, month]);

  if (loading) return <div className="p-8">Загрузка...</div>;

  const totalRub = rows.reduce((sum, r) => sum + Number(r.amount_rub || 0), 0);

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="flex flex-wrap items-center gap-2 mb-4 text-gray-600">
        <Link href="/dashboard" className="hover:text-indigo-600">
          Дашборд
        </Link>
        <span>/</span>
        <Link href="/db-overview" className="hover:text-indigo-600">
          Обзор БД
        </Link>
        <span>/</span>
        <span className="font-bold text-gray-800">Транзакции за {periodLabel}</span>
      </div>

      <h1 className="text-2xl font-bold mb-4">
        Транзакции за {periodLabel}
      </h1>

      <Card className="mb-4">
        <CardContent className="p-4 flex flex-wrap gap-4 text-sm">
          <div>
            <span className="text-gray-500">Записей:</span>{" "}
            <span className="font-semibold">{rows.length}</span>
          </div>
          <div>
            <span className="text-gray-500">Сумма (руб.):</span>{" "}
            <span className="font-semibold">{formatNumber(totalRub)}</span>
          </div>
        </CardContent>
      </Card>

      <DataTable
        columns={columns}
        rows={rows}
        caption={rows.length >= 500 ? "Показано первые 500 строк" : undefined}
        title={`Транзакции за ${periodLabel}`}
        filename={`transactions-${periodLabel}`}
      />
    </main>
  );
}
