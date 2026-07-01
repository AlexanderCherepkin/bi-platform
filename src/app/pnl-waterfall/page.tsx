"use client";

import { useCallback, useEffect, useMemo, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RoleGate } from "@/components/auth/role-gate";
import { useAuth } from "@/components/auth/auth-provider";
import type { PnlWaterfallItem } from "@/types";
import { formatNumber } from "@/lib/utils";
import { ResponsiveTable } from "@/components/ui/table";

const YEARS = [2026, 2025, 2024];
const MONTHS = [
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

const WaterfallChart = dynamic(() => import("@/components/dashboard/waterfall-chart"), { ssr: false });

export default function PnlWaterfallPage() {
  return (
    <RoleGate allowed={["admin", "ceo", "cfo"]}>
      <PnlWaterfallContent />
    </RoleGate>
  );
}

function PnlWaterfallContent() {
  const { user } = useAuth();
  const now = new Date();
  const [year, setYear] = useState<string>(String(now.getFullYear()));
  const [month, setMonth] = useState<string>(String(now.getMonth() + 1));
  const [items, setItems] = useState<PnlWaterfallItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const queryString = useMemo(() => {
    const q = new URLSearchParams();
    q.set("year", year);
    q.set("month", month);
    return q.toString();
  }, [year, month]);

  const loadData = useCallback(() => {
    setLoading(true);
    fetch(`/api/metrics/pnl-waterfall?${queryString}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setItems(data);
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
        Waterfall P&L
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

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Выручка → COGS → Вал. прибыль → OPEX → Оп. прибыль → Налог → Чистая прибыль</CardTitle>
        </CardHeader>
        <CardContent>
          {items.length === 0 ? (
            <p className="text-slate-500">Нет данных за выбранный период.</p>
          ) : (
            <Suspense fallback={<div className="h-72 md:h-96 animate-pulse bg-gray-100 rounded" />}>
              <WaterfallChart data={items} />
            </Suspense>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Детализация</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <ResponsiveTable
            columns={[
              { key: "label", label: "Статья" },
              {
                key: "value",
                label: "Сумма",
                align: "right",
                render: (item) => {
                  const row = item as PnlWaterfallItem;
                  return (
                    <span className={row.is_negative ? "text-red-600" : row.is_total ? "text-indigo-600 font-medium" : "text-green-600"}>
                      {row.is_negative ? "-" : ""}
                      {formatNumber(Number(row.value))}
                    </span>
                  );
                },
              },
              {
                key: "type",
                label: "Тип",
                render: (item) => {
                  const row = item as PnlWaterfallItem;
                  return (
                    <span className="text-slate-500">
                      {row.is_total ? "Итог" : row.is_negative ? "Расход" : "Доход"}
                    </span>
                  );
                },
              },
            ]}
            rows={items}
          />
        </CardContent>
      </Card>
    </main>
  );
}
