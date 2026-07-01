"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  Line,
  ComposedChart,
} from "recharts";
import type { ManagerKpiRow } from "@/types";
import { formatNumber } from "@/lib/utils";
import { ChartWrapper } from "@/components/ui/chart-wrapper";

interface ManagersChartsProps {
  rows: ManagerKpiRow[];
}

export default function ManagersCharts({ rows }: ManagersChartsProps) {
  const chartData = rows.map((r) => ({
    name: r.manager,
    department: r.department,
    total_amount: r.total_amount,
    won_amount: r.won_amount,
    win_rate_pct: r.win_rate_pct,
    margin_pct: r.margin_pct,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="px-4 py-3 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Выручка по менеджерам, ₽</h2>
        </div>
        <ChartWrapper className="p-4 h-64 md:h-80">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(v) => formatNumber(Number(v ?? 0))} />
              <Legend />
              <Bar dataKey="total_amount" name="Общая сумма" fill="#4f46e5" />
              <Bar dataKey="won_amount" name="Won" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="px-4 py-3 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Win-rate и маржа, %</h2>
        </div>
        <ChartWrapper className="p-4 h-64 md:h-80">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(v) => `${v ?? 0}%`} />
              <Legend />
              <Bar dataKey="win_rate_pct" name="Win-rate" fill="#f59e0b" />
              <Line type="monotone" dataKey="margin_pct" name="Маржа" stroke="#ef4444" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>
    </div>
  );
}
