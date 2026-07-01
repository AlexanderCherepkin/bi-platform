"use client";

import { useState } from "react";
import { EditorPanel } from "@/components/sql-query/editor-panel";
import { ResultsPanel } from "@/components/sql-query/results-panel";
import { RoleGate } from "@/components/auth/role-gate";

function SqlQueryPageContent() {
  const [sql, setSql] = useState("SELECT * FROM vw_pnl_waterfall LIMIT 20");
  const [columns, setColumns] = useState<string[]>([]);
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runQuery = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/db/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sql }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Query failed");
      setColumns(data.columns || []);
      setRows(data.rows || []);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">SQL Query Editor</h1>

      <EditorPanel
        sql={sql}
        onChange={setSql}
        onRun={runQuery}
        loading={loading}
      />

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-4">
          {error}
        </div>
      )}

      <ResultsPanel columns={columns} rows={rows} />
    </main>
  );
}

export default function SqlQueryPage() {
  return (
    <RoleGate allowed={["admin", "cfo", "sales_head", "manager"]}>
      <SqlQueryPageContent />
    </RoleGate>
  );
}
