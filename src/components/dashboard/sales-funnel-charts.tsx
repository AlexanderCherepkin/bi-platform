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
} from "recharts";
import type { SalesFunnelRow } from "@/types";
import { formatNumber } from "@/lib/utils";
import { ChartWrapper } from "@/components/ui/chart-wrapper";

interface SalesFunnelChartsProps {
  rows: SalesFunnelRow[];
}

export default function SalesFunnelCharts({ rows }: SalesFunnelChartsProps) {
  const stageDataMap = new Map<string, { stage: string; deals: number; amount: number; won: number; lost: number }>();
  rows.forEach((r) => {
    const existing = stageDataMap.get(r.stage);
    if (existing) {
      existing.deals += r.deals_count;
      existing.amount += r.amount_rub;
      existing.won += r.won_amount;
      existing.lost += r.lost_amount;
    } else {
      stageDataMap.set(r.stage, {
        stage: r.stage,
        deals: r.deals_count,
        amount: r.amount_rub,
        won: r.won_amount,
        lost: r.lost_amount,
      });
    }
  });
  const stageData = Array.from(stageDataMap.values());

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="px-4 py-3 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Сделки по этапам</h2>
        </div>
        <ChartWrapper className="p-4 h-64 md:h-80">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <BarChart data={stageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip formatter={(v) => formatNumber(Number(v ?? 0))} />
              <Legend />
              <Bar dataKey="deals" name="Кол-во сделок" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="px-4 py-3 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Сумма по этапам, ₽</h2>
        </div>
        <ChartWrapper className="p-4 h-64 md:h-80">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <BarChart data={stageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip formatter={(v) => formatNumber(Number(v ?? 0))} />
              <Legend />
              <Bar dataKey="amount" name="В воронке" fill="#10b981" />
              <Bar dataKey="won" name="Won" fill="#22c55e" />
              <Bar dataKey="lost" name="Lost" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>
    </div>
  );
}
