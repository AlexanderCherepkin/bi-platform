"use client";

import { useCallback, useEffect, useMemo, useRef, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { KpiCards } from "@/components/dashboard/kpi-cards";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RoleGate } from "@/components/auth/role-gate";
import { useAuth } from "@/components/auth/auth-provider";
import type { PnlRow, CashflowRow } from "@/types";
import { formatMonth, formatNumber } from "@/lib/utils";
import { ResponsiveTable } from "@/components/ui/table";
import { useRouter } from "next/navigation";
import {
  DashboardFilters,
  EMPTY_FILTERS,
  type FilterState,
} from "@/components/dashboard/dashboard-filters";
import { ExportButtons } from "@/components/ui/export-buttons";
import { createRealtimeStream } from "@/lib/realtime";
import { LiveIndicator } from "@/components/ui/live-indicator";
import { EtlStatusWidget } from "@/components/dashboard/etl-status-widget";
import { exportDashboardPdf } from "@/lib/export";

const PnlChart = dynamic(() => import("@/components/dashboard/pnl-chart"), { ssr: false });
const CashflowChart = dynamic(() => import("@/components/dashboard/cashflow-chart"), { ssr: false });

function DashboardSkeleton() {
  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="h-8 w-56 bg-gray-200 rounded animate-pulse" />
          <div className="h-5 w-5 bg-gray-200 rounded-full animate-pulse" />
        </div>
        <div className="h-10 w-28 bg-gray-200 rounded animate-pulse" />
      </div>

      <div className="h-16 w-full bg-white rounded border border-gray-200 mb-6 animate-pulse" />

      <div className="bg-white rounded-lg shadow border border-gray-200 mb-6">
        <div className="px-4 py-3 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
          <div className="h-6 w-48 bg-gray-200 rounded animate-pulse" />
          <div className="h-9 w-40 bg-gray-200 rounded animate-pulse" />
        </div>
        <div className="p-4 h-[34rem] animate-pulse" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow border border-gray-200 p-4 h-24 animate-pulse"
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow border border-gray-200 h-[26rem] animate-pulse" />
        <div className="bg-white rounded-lg shadow border border-gray-200 h-[26rem] animate-pulse" />
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200 h-[37rem] animate-pulse" />
    </main>
  );
}

export default function Dashboard() {
  return (
    <RoleGate allowed={["admin", "ceo", "cfo"]} loading={<DashboardSkeleton />}>
      <DashboardContent />
    </RoleGate>
  );
}

function DashboardContent() {
  const { user } = useAuth();
  const router = useRouter();
  const dashboardRef = useRef<HTMLElement>(null);
  const [pnl, setPnl] = useState<PnlRow[]>([]);
  const [cashflow, setCashflow] = useState<CashflowRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [live, setLive] = useState(false);

  const drillToTransactions = (year: number, month: number) => {
    const q = new URLSearchParams();
    q.set("year", String(year));
    q.set("month", String(month));
    router.push(`/db-overview/transactions?${q.toString()}`);
  };

  const queryString = useMemo(() => {
    const q = new URLSearchParams();
    Object.entries(filters).forEach(([key, val]) => {
      if (val) q.set(key, val);
    });
    return q.toString();
  }, [filters]);

  const loadMetrics = useCallback(() => {
    setLoading(true);
    fetch(`/api/metrics?${queryString}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setPnl(data.pnl || []);
          setCashflow(data.cashflow || []);
        }
        setLoading(false);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : String(err));
        setLoading(false);
      });
  }, [queryString]);

  useEffect(() => {
    queueMicrotask(() => loadMetrics());
  }, [loadMetrics]);

  useEffect(() => {
    const stream = createRealtimeStream(
      (evt) => {
        if (evt.event === "metrics_update") {
          loadMetrics();
        }
      },
      () => setLive(false)
    );
    const id = setTimeout(() => setLive(true), 0);
    return () => {
      clearTimeout(id);
      stream.close();
    };
  }, [queryString, loadMetrics]);

  if (loading && pnl.length === 0) return <DashboardSkeleton />;
  if (error) return <div className="p-8 text-red-600">Ошибка: {error}</div>;

  const handleDownloadPdf = async () => {
    if (dashboardRef.current) {
      await exportDashboardPdf(dashboardRef.current, `dashboard-${new Date().toISOString().slice(0, 10)}`);
    }
  };

  return (
    <main ref={dashboardRef} className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl md:text-3xl font-bold">
            BI Dashboard — Финансы
            {user && <span className="ml-2 text-sm font-normal text-slate-500">({user.role})</span>}
          </h1>
          <LiveIndicator connected={live} />
        </div>
        <button
          onClick={handleDownloadPdf}
          className="px-4 py-2 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700 w-full sm:w-auto"
        >
          Скачать PDF
        </button>
      </div>

      <DashboardFilters value={filters} onChange={setFilters} />

      <EtlStatusWidget />

      <KpiCards pnl={pnl} cashflow={cashflow} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="min-h-[26rem] lg:min-h-0">
          <CardHeader>
            <CardTitle as="h2">P&L (последние 12 месяцев)</CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <Suspense fallback={<div className="h-64 md:h-80 animate-pulse bg-gray-100 rounded" />}>
              <PnlChart data={pnl} onDrill={drillToTransactions} />
            </Suspense>
            <p className="text-xs text-gray-500 mt-2">
              Кликните по столбцу, чтобы открыть транзакции месяца
            </p>
          </CardContent>
        </Card>

        <Card className="min-h-[26rem] lg:min-h-0">
          <CardHeader>
            <CardTitle as="h2">Cashflow (последние 12 месяцев)</CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <Suspense fallback={<div className="h-64 md:h-80 animate-pulse bg-gray-100 rounded" />}>
              <CashflowChart data={cashflow} onDrill={drillToTransactions} />
            </Suspense>
            <p className="text-xs text-gray-500 mt-2">
              Кликните по столбцу, чтобы открыть транзакции месяца
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="min-h-[37rem] lg:min-h-0">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <CardTitle as="h2">Таблица P&L</CardTitle>
            <ExportButtons
              data={pnl.map((r) => ({
                period: formatMonth(r.year, r.month),
                revenue: Number(r.revenue),
                cogs: Number(r.cogs),
                gross_profit: Number(r.gross_profit),
                opex: Number(r.opex),
                operating_profit: Number(r.operating_profit),
                tax: Number(r.tax),
                net_profit: Number(r.net_profit),
              }))}
              filename={`pnl-${new Date().toISOString().slice(0, 10)}`}
            />
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto max-h-[60vh] overflow-y-auto lg:max-h-none">
          <ResponsiveTable
            columns={[
              { key: "period", label: "Период", render: (r) => { const row = r as PnlRow; return formatMonth(row.year, row.month); } },
              { key: "revenue", label: "Выручка", align: "right", render: (r) => { const row = r as PnlRow; return formatNumber(row.revenue); } },
              { key: "cogs", label: "COGS", align: "right", render: (r) => { const row = r as PnlRow; return formatNumber(row.cogs); } },
              { key: "gross_profit", label: "Вал. прибыль", align: "right", render: (r) => { const row = r as PnlRow; return formatNumber(row.gross_profit); } },
              { key: "opex", label: "OPEX", align: "right", render: (r) => { const row = r as PnlRow; return formatNumber(row.opex); } },
              { key: "operating_profit", label: "Оп. прибыль", align: "right", render: (r) => { const row = r as PnlRow; return formatNumber(row.operating_profit); } },
              { key: "tax", label: "Налог", align: "right", render: (r) => { const row = r as PnlRow; return formatNumber(row.tax); } },
              { key: "net_profit", label: "Чистая прибыль", align: "right", render: (r) => { const row = r as PnlRow; return formatNumber(row.net_profit); } },
            ]}
            rows={pnl}
          />
        </CardContent>
      </Card>
    </main>
  );
}
