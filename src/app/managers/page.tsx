"use client";

import { useCallback, useEffect, useMemo, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RoleGate } from "@/components/auth/role-gate";
import { useAuth } from "@/components/auth/auth-provider";
import type { ManagerKpiRow } from "@/types";
import { formatNumber } from "@/lib/utils";
import { ResponsiveTable } from "@/components/ui/table";

const YEARS = [2026, 2025, 2024];
const MONTHS = [
  { value: "", label: "Все месяцы" },
  { value: "1", label: "Январь" },
  { value: "2", label: "Февраль" },
  { value: "3", label: "Март" },
  { value: "4", label: "Апрель" },
  { value: "5", label: "Май" },
  { value: "6", label: "Июнь" },
  { value: "7", label: "Июль" },
  { value: "8", label: "Август" },
  { value: "9", label: "Сентябрь" },
  { value: "10", label: "Октябрь" },
  { value: "11", label: "Ноябрь" },
  { value: "12", label: "Декабрь" },
];

const ManagersCharts = dynamic(() => import("@/components/dashboard/managers-charts"), { ssr: false });

export default function ManagersPage() {
  return (
    <RoleGate allowed={["admin", "ceo", "sales_head"]}>
      <ManagersContent />
    </RoleGate>
  );
}

function ManagersContent() {
  const { user } = useAuth();
  const [rows, setRows] = useState<ManagerKpiRow[]>([]);
  const [year, setYear] = useState<string>(String(new Date().getFullYear()));
  const [month, setMonth] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const queryString = useMemo(() => {
    const q = new URLSearchParams();
    if (year) q.set("year", year);
    if (month) q.set("month", month);
    return q.toString();
  }, [year, month]);

  const loadData = useCallback(() => {
    setLoading(true);
    fetch(`/api/metrics/kpi/managers?${queryString}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setRows(data);
        }
        setLoading(false);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : String(err));
        setLoading(false);
      });
  }, [queryString]);

  useEffect(() => {
    queueMicrotask(() => loadData());
  }, [loadData]);

  if (loading) return <div className="p-8">Загрузка...</div>;
  if (error) return <div className="p-8 text-red-600">Ошибка: {error}</div>;

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        KPI менеджеров
        {user && <span className="ml-2 text-sm font-normal text-slate-500">({user.role})</span>}
      </h1>

      <Card className="mb-6">
        <CardContent className="p-4 flex flex-wrap gap-4 items-end">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-700">Год</label>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="border rounded px-3 py-2 text-sm"
            >
              {YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-700">Месяц</label>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="border rounded px-3 py-2 text-sm"
            >
              {MONTHS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      <Suspense fallback={<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow border border-gray-200 h-64 md:h-80 animate-pulse" />
        <div className="bg-white rounded-lg shadow border border-gray-200 h-64 md:h-80 animate-pulse" />
      </div>}>
        <ManagersCharts rows={rows} />
      </Suspense>

      <Card>
        <CardHeader>
          <CardTitle>Таблица KPI</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto max-h-[60vh] overflow-y-auto lg:max-h-none">
          <ResponsiveTable
            columns={[
              { key: "manager", label: "Менеджер" },
              { key: "department", label: "Департамент" },
              { key: "deals", label: "Сделок", align: "right" },
              { key: "won", label: "Won", align: "right" },
              { key: "lost", label: "Lost", align: "right" },
              { key: "total_amount", label: "Общая сумма", align: "right", render: (r) => { const row = r as ManagerKpiRow; return formatNumber(row.total_amount); } },
              { key: "win_rate_pct", label: "Win-rate", align: "right", render: (r) => { const row = r as ManagerKpiRow; return row.win_rate_pct == null ? "—" : `${row.win_rate_pct}%`; } },
              { key: "margin", label: "Маржа", align: "right", render: (r) => { const row = r as ManagerKpiRow; return formatNumber(row.margin); } },
              { key: "margin_pct", label: "Маржа %", align: "right", render: (r) => { const row = r as ManagerKpiRow; return row.margin_pct == null ? "—" : `${row.margin_pct}%`; } },
            ]}
            rows={rows}
          />
        </CardContent>
      </Card>
    </main>
  );
}
