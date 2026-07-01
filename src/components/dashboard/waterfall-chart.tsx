"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
  Cell,
} from "recharts";
import { formatNumber } from "@/lib/utils";
import { ChartWrapper } from "@/components/ui/chart-wrapper";

export interface WaterfallDataPoint {
  label: string;
  value: number;
  base: number;
  delta: number;
  is_total: boolean;
  is_negative: boolean;
}

function computeWaterfall(items: { label: string; value: number | string; is_total: boolean; is_negative: boolean }[]): WaterfallDataPoint[] {
  let running = 0;
  return items.map((item) => {
    const value = Number(item.value);
    const effective = item.is_negative ? -value : value;
    let start = 0;
    let end = 0;
    if (item.is_total) {
      start = 0;
      end = effective;
      running = effective;
    } else {
      start = running;
      end = running + effective;
      running = end;
    }
    return {
      label: item.label,
      value,
      base: Math.min(start, end),
      delta: Math.abs(end - start),
      is_total: item.is_total,
      is_negative: item.is_negative,
    };
  });
}

export default function WaterfallChart({ data }: { data: { label: string; value: number | string; is_total: boolean; is_negative: boolean }[] }) {
  const chartData = computeWaterfall(data);

  const maxValue = Math.max(...chartData.map((d) => d.base + d.delta), 0);
  const minValue = Math.min(...chartData.map((d) => d.base), 0);

  return (
    <ChartWrapper className="h-72 md:h-96">
      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
        <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 80, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" angle={-45} textAnchor="end" interval="preserveStartEnd" tick={{ fontSize: 11 }} />
          <YAxis domain={[minValue > 0 ? 0 : minValue, maxValue]} width={110} tickFormatter={(v) => formatNumber(Number(v ?? 0))} />
          <Tooltip
            formatter={(_value, _name, props: { payload?: unknown }) => {
              const p = props?.payload as WaterfallDataPoint | undefined;
              if (!p) return ["", ""];
              return [formatNumber(p.value), p.label];
            }}
            labelFormatter={() => ""}
          />
          <ReferenceLine y={0} stroke="#94a3b8" />
          <Bar dataKey="base" stackId="waterfall" fill="transparent" isAnimationActive={false} />
          <Bar dataKey="delta" stackId="waterfall" isAnimationActive={false}>
            {chartData.map((d, i) => (
              <Cell key={`c-${i}`} fill={d.is_total ? "#4f46e5" : d.is_negative ? "#ef4444" : "#10b981"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}
