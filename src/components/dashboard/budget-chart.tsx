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
import { formatNumber } from "@/lib/utils";
import { ChartWrapper } from "@/components/ui/chart-wrapper";

interface BudgetChartProps {
  data: { account: string; actual: number; budget: number }[];
}

export default function BudgetChart({ data }: BudgetChartProps) {
  return (
    <ChartWrapper className="h-72 md:h-96">
      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
        <BarChart data={data} margin={{ top: 20, right: 20, bottom: 100, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="account" angle={-45} textAnchor="end" interval="preserveStartEnd" tick={{ fontSize: 11 }} />
          <YAxis width={80} tickFormatter={(v) => formatNumber(Number(v ?? 0))} />
          <Tooltip formatter={(v) => formatNumber(Number(v ?? 0))} />
          <Legend />
          <Bar dataKey="budget" name="Бюджет" fill="#4f46e5" />
          <Bar dataKey="actual" name="Факт" fill="#10b981" />
        </BarChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}
