"use client";

import { useCallback, useEffect, useMemo, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RoleGate } from "@/components/auth/role-gate";
import { useAuth } from "@/components/auth/auth-provider";
import type { BudgetVsActualRow } from "@/types";
import { formatNumber } from "@/lib/utils";
import { ResponsiveTable } from "@/components/ui/table";
import { createRealtimeStream } from "@/lib/realtime";
import { LiveIndicator } from "@/components/ui/live-indicator";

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

const BudgetChart = dynamic(() => import("@/components/dashboard/budget-chart"), { ssr: false });

export default function BudgetVsActualPage() {
  return (
    <RoleGate allowed={["admin", "ceo", "cfo"]}>
      <BudgetVsActualContent />
    </RoleGate>
  );
}

function BudgetVsActualContent() {
  const { user } = useAuth();
  const [rows, setRows] = useState<BudgetVsActualRow[]>([]);
  const [year, setYear] = useState<string>(String(new Date().getFullYear()));
  const [month, setMonth] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [live, setLive] = useState(false);

  const queryString = useMemo(() => {
    const q = new URLSearchParams();
    if (year) q.set("year", year);
    if (month) q.set("month", month);
    return q.toString();
  }, [year, month]);

  const loadData = useCallback(() => {
    setLoading(true);
    fetch(`/api/metrics/budget-vs-actual?${queryString}`)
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

  useEffect(() => {
    const stream = createRealtimeStream(
      (evt) => {
        if (evt.event === "metrics_update") {
          loadData();
        }
      },
      () => setLive(false)
    );
    const id = setTimeout(() => setLive(true), 0);
    return () => {
      clearTimeout(id);
      stream.close();
    };
  }, [queryString, loadData]);

  const chartData = useMemo(() => {
    const map = new Map<string, { account: string; actual: number; budget: number }>();
    rows.forEach((r) => {
      const key = r.account_name;
      const existing = map.get(key);
      if (existing) {
        existing.actual += Number(r.actual_amount_rub);
        existing.budget += Number(r.budget_amount_rub);
      } else {
        map.set(key, { account: key, actual: Number(r.actual_amount_rub), budget: Number(r.budget_amount_rub) });
      }
    });
    const sorted = Array.from(map.values()).sort((a, b) => Math.abs(b.budget) - Math.abs(a.budget));
    const top = 10;
    if (sorted.length <= top) return sorted;
    const head = sorted.slice(0, top);
    const tail = sorted.slice(top);
    const other = tail.reduce(
      (acc, r) => {
        acc.actual += r.actual;
        acc.budget += r.budget;
        return acc;
      },
      { account: "Прочее", actual: 0, budget: 0 }
    );
    return [...head, other];
  }, [rows]);

  const truncatedAccounts = chartData.length > 10 && chartData.some((d) => d.account === "Прочее");

  if (loading && rows.length === 0) return <div className="p-8">Загрузка...</div>;
  if (error) return <div className="p-8 text-red-600">Ошибка: {error}</div>;

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">
          Бюджет vs Факт
          {user && <span className="ml-2 text-sm font-normal text-slate-500">({user.role})</span>}
        </h1>
        <LiveIndicator connected={live} />
      </div>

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

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>План vs Факт по счетам</CardTitle>
        </CardHeader>
        <CardContent>
          {chartData.length === 0 ? (
            <p className="text-slate-500">Нет данных за выбранный период.</p>
          ) : (
            <Suspense fallback={<div className="h-72 md:h-96 animate-pulse bg-gray-100 rounded" />}>
              <BudgetChart data={chartData} />
            </Suspense>
          )}
          {truncatedAccounts && <p className="text-xs text-slate-500 mt-2">На графике показаны топ-10 счетов по модулю бюджета; остальные объединены в «Прочее».</p>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Детализация</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto max-h-[60vh] overflow-y-auto lg:max-h-none">
          <ResponsiveTable
            columns={[
              { key: "period", label: "Период", render: (r) => { const row = r as BudgetVsActualRow; return `${row.year}-${String(row.month).padStart(2, "0")}`; } },
              { key: "account", label: "Счёт", render: (r) => { const row = r as BudgetVsActualRow; return `${row.account_code} — ${row.account_name}`; } },
              { key: "account_type", label: "Тип" },
              { key: "budget_amount_rub", label: "Бюджет", align: "right", render: (r) => { const row = r as BudgetVsActualRow; return formatNumber(row.budget_amount_rub); } },
              { key: "actual_amount_rub", label: "Факт", align: "right", render: (r) => { const row = r as BudgetVsActualRow; return formatNumber(row.actual_amount_rub); } },
              {
                key: "variance_amount_rub",
                label: "Отклонение",
                align: "right",
                render: (r) => {
                  const row = r as BudgetVsActualRow;
                  return (
                    <span className={row.variance_amount_rub < 0 ? "text-red-600" : "text-green-600"}>
                      {formatNumber(Number(row.variance_amount_rub))}
                    </span>
                  );
                },
              },
              {
                key: "variance_pct",
                label: "Отклонение %",
                align: "right",
                render: (r) => {
                  const row = r as BudgetVsActualRow;
                  return (
                    <span className={(Number(row.variance_pct) ?? 0) > 0 ? "text-green-600" : "text-red-600"}>
                      {row.variance_pct == null ? "—" : `${row.variance_pct}%`}
                    </span>
                  );
                },
              },
            ]}
            rows={rows}
          />
        </CardContent>
      </Card>
    </main>
  );
}
