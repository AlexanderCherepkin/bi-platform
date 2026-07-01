"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { DataTable } from "@/components/db-overview/data-table";

export default function TableViewPage() {
  const params = useParams();
  const schema = params.schema as string;
  const table = params.table as string;

  const [columns, setColumns] = useState<string[]>([]);
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!schema || !table) return;
    fetch("/api/db/query", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sql: `SELECT * FROM "${schema}"."${table}" LIMIT 100`,
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        setColumns(data.columns || []);
        setRows(data.rows || []);
        setLoading(false);
      });
  }, [schema, table]);

  if (loading) return <div className="p-8">Загрузка...</div>;

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="flex flex-wrap items-center gap-2 mb-6 text-gray-600">
        <Link href="/db-overview" className="hover:text-indigo-600">
          Обзор БД
        </Link>
        <span>/</span>
        <span className="font-medium">{schema}</span>
        <span>/</span>
        <span className="font-bold text-gray-800">{table}</span>
      </div>

      <h1 className="text-2xl font-bold mb-4">
        {schema}.{table}
      </h1>

      <DataTable
        columns={columns}
        rows={rows}
        caption={rows.length > 0 ? `Показано ${rows.length} строк` : undefined}
        title={`${schema}.${table}`}
        filename={`${schema}-${table}`}
      />
    </main>
  );
}
