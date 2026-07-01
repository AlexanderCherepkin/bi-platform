"use client";

import { useState, useCallback } from "react";
import { RoleGate } from "@/components/auth/role-gate";
import { getToken } from "@/lib/auth";

export default function DataImportPage() {
  return (
    <RoleGate allowed={["admin", "cfo", "manager"]}>
      <DataImportContent />
    </RoleGate>
  );
}

function DataImportContent() {
  const token = getToken();
  const [targetTable, setTargetTable] = useState<"fact_transactions" | "fact_expenses">("fact_expenses");
  const [file, setFile] = useState<File | null>(null);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    upload_id: number;
    filename: string;
    total_rows: number;
    valid_rows: number;
    invalid_rows: number;
    status: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!file) return;
      setLoading(true);
      setError(null);
      setResult(null);

      const formData = new FormData();
      formData.append("file", file);
      formData.append("target_table", targetTable);
      if (notes) formData.append("notes", notes);

      try {
        const res = await fetch("/api/input/upload", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.detail || `Upload failed: ${res.status}`);
        }
        setResult(data);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    [file, targetTable, notes, token]
  );

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Импорт из файла</h1>

      <form
        onSubmit={submit}
        className="bg-white rounded-lg shadow p-6 max-w-2xl border border-gray-200 mb-6"
      >
        <div className="grid grid-cols-1 gap-4">
          <label className="block">
            <span className="text-sm text-gray-600">Тип загрузки</span>
            <select
              className="w-full border rounded p-2"
              value={targetTable}
              onChange={(e) => setTargetTable(e.target.value as typeof targetTable)}
            >
              <option value="fact_expenses">Расходы</option>
              <option value="fact_transactions">Транзакции / выручка</option>
            </select>
          </label>

          <label className="block">
            <span className="text-sm text-gray-600">Файл CSV или XLSX</span>
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              className="w-full border rounded p-2"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              required
            />
          </label>

          <label className="block">
            <span className="text-sm text-gray-600">Примечание (необязательно)</span>
            <input
              type="text"
              className="w-full border rounded p-2"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Напр. Импорт расходов за июнь"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={loading || !file}
          className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Загрузка..." : "Загрузить в staging"}
        </button>
      </form>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6 max-w-2xl border border-red-200">
          {error}
        </div>
      )}

      {result && (
        <div className="bg-white rounded-lg shadow p-6 max-w-2xl border border-gray-200">
          <h2 className="text-xl font-semibold mb-4">Результат загрузки</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="text-gray-600">Файл</div>
            <div>{result.filename}</div>
            <div className="text-gray-600">ID загрузки</div>
            <div>{result.upload_id}</div>
            <div className="text-gray-600">Всего строк</div>
            <div>{result.total_rows}</div>
            <div className="text-green-600">Валидных</div>
            <div className="text-green-600 font-medium">{result.valid_rows}</div>
            <div className="text-red-600">С ошибками</div>
            <div className="text-red-600 font-medium">{result.invalid_rows}</div>
            <div className="text-gray-600">Статус</div>
            <div className="capitalize">{result.status}</div>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Данные загружены только в staging-таблицы. Проверьте валидность строк перед
            финальной загрузкой в фактические таблицы.
          </p>
        </div>
      )}
    </main>
  );
}
