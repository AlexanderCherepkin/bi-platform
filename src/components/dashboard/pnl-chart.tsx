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
  Cell,
} from "recharts";
import type { PnlRow } from "@/types";
import { formatMonth, formatNumber } from "@/lib/utils";
import { ChartWrapper } from "@/components/ui/chart-wrapper";

export default function PnlChart({
  data,
  onDrill,
}: {
  data: PnlRow[];
  onDrill?: (year: number, month: number) => void;
}) {
  const chartData = data
    .slice()
    .reverse()
    .map((r) => ({
      name: formatMonth(r.year, r.month),
      year: r.year,
      month: r.month,
      Выручка: Number(r.revenue),
      "Валовая прибыль": Number(r.gross_profit),
      "Операционная прибыль": Number(r.operating_profit),
      "Чистая прибыль": Number(r.net_profit),
    }));

  const handleClick = (data: { payload?: unknown }) => {
    const entry = data.payload as { year?: number; month?: number } | undefined;
    if (entry?.year && entry.month != null && onDrill) onDrill(entry.year, entry.month);
  };

  return (
    <ChartWrapper className="h-64 md:h-80">
      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
        <BarChart data={chartData} barCategoryGap="20%">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip formatter={(v) => formatNumber(Number(v ?? 0))} />
          <Legend />
          <Bar dataKey="Выручка" fill="#4f46e5" maxBarSize={32} onClick={handleClick}>
            {chartData.map((_, i) => (
              <Cell key={`c-${i}`} cursor={onDrill ? "pointer" : "default"} />
            ))}
          </Bar>
          <Bar dataKey="Валовая прибыль" fill="#10b981" maxBarSize={32} onClick={handleClick}>
            {chartData.map((_, i) => (
              <Cell key={`c-${i}`} cursor={onDrill ? "pointer" : "default"} />
            ))}
          </Bar>
          <Bar dataKey="Операционная прибыль" fill="#f59e0b" maxBarSize={32} onClick={handleClick}>
            {chartData.map((_, i) => (
              <Cell key={`c-${i}`} cursor={onDrill ? "pointer" : "default"} />
            ))}
          </Bar>
          <Bar dataKey="Чистая прибыль" fill="#ef4444" maxBarSize={32} onClick={handleClick}>
            {chartData.map((_, i) => (
              <Cell key={`c-${i}`} cursor={onDrill ? "pointer" : "default"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}
