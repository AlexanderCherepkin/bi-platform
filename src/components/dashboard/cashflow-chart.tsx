"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
  Line,
  Area,
  ComposedChart,
} from "recharts";
import type { CashflowRow } from "@/types";
import type { ForecastPoint } from "@/types/forecast";
import { formatMonth, formatNumber } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { ChartWrapper } from "@/components/ui/chart-wrapper";

export default function CashflowChart({
  data,
  onDrill,
}: {
  data: CashflowRow[];
  onDrill?: (year: number, month: number) => void;
}) {
  const [showForecast, setShowForecast] = useState(false);
  const [forecast, setForecast] = useState<ForecastPoint[]>([]);
  const [forecastMeta, setForecastMeta] = useState<{
    history_months?: number;
    forecast_months?: number;
    model?: string;
    status?: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/forecast/cashflow")
      .then((r) => r.json())
      .then((rows: ForecastPoint[]) => {
        setForecast(rows);
      })
      .catch(() => setForecast([]));
    fetch("/api/forecast/cashflow/meta")
      .then((r) => r.json())
      .then(setForecastMeta)
      .catch(() => setForecastMeta(null));
  }, []);

  const actualData = useMemo(
    () =>
      data
        .slice()
        .reverse()
        .map((r) => ({
          name: formatMonth(r.year, r.month),
          year: r.year,
          month: r.month,
          isForecast: false,
          Приток: Number(r.cash_inflow),
          Отток: Number(r.cash_outflow),
          "Чистый CF": Number(r.net_cashflow),
        })),
    [data]
  );

  const forecastByMonth = useMemo(() => {
    const map: Record<
      string,
      {
        inflow?: number;
        outflow?: number;
        net?: number;
        netLower?: number;
        netUpper?: number;
      }
    > = {};
    forecast.forEach((p) => {
      const key = p.forecast_date.slice(0, 7);
      if (!map[key]) map[key] = {};
      if (p.metric_type === "inflow") map[key].inflow = p.predicted_value;
      if (p.metric_type === "outflow") map[key].outflow = p.predicted_value;
      if (p.metric_type === "net_cashflow") {
        map[key].net = p.predicted_value;
        map[key].netLower = p.lower_bound;
        map[key].netUpper = p.upper_bound;
      }
    });
    return map;
  }, [forecast]);

  const chartData = useMemo(() => {
    if (!showForecast || !forecast.length) return actualData;
    const futureRows = Object.entries(forecastByMonth)
      .map(([monthKey, v]) => {
        const [y, m] = monthKey.split("-").map(Number);
        return {
          name: monthKey,
          year: y,
          month: m,
          isForecast: true,
          Приток: v.inflow ?? 0,
          Отток: v.outflow ?? 0,
          "Чистый CF": v.net ?? (v.inflow ?? 0) - (v.outflow ?? 0),
          "Чистый CF (нижн.)": v.netLower ?? 0,
          "Чистый CF (верхн.)": v.netUpper ?? 0,
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
    return [...actualData, ...futureRows];
  }, [actualData, forecastByMonth, forecast.length, showForecast]);

  const hasForecast = chartData.some((d) => d.isForecast);

  const handleClick = (data: { payload?: unknown }) => {
    const entry = data.payload as { year?: number; month?: number; isForecast?: boolean } | undefined;
    if (entry?.year && entry.month != null && onDrill && !entry.isForecast) onDrill(entry.year, entry.month);
  };

  const isCalibration =
    showForecast &&
    forecastMeta?.status === "skipped" &&
    forecastMeta.history_months !== undefined &&
    forecastMeta.history_months < 12;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Switch
          checked={showForecast}
          onChange={setShowForecast}
          label="Показать прогноз (AI)"
        />
        {isCalibration && (
          <span
            className="text-xs text-amber-600 cursor-help"
            title="Недостаточно исторических данных для точного прогноза. Используется режим калибровки."
          >
            Режим калибровки
          </span>
        )}
      </div>
      <ChartWrapper className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
          <ComposedChart data={chartData} barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(v) => formatNumber(Number(v ?? 0))} />
            <Legend />
            <Bar dataKey="Приток" fill="#10b981" maxBarSize={32} onClick={handleClick}>
              {chartData.map((d, i) => (
                <Cell
                  key={`c-in-${i}`}
                  cursor={onDrill && !d.isForecast ? "pointer" : "default"}
                  fillOpacity={d.isForecast ? 0.4 : 1}
                />
              ))}
            </Bar>
            <Bar dataKey="Отток" fill="#ef4444" maxBarSize={32} onClick={handleClick}>
              {chartData.map((d, i) => (
                <Cell
                  key={`c-out-${i}`}
                  cursor={onDrill && !d.isForecast ? "pointer" : "default"}
                  fillOpacity={d.isForecast ? 0.4 : 1}
                />
              ))}
            </Bar>
            {hasForecast && (
              <Area
                type="monotone"
                dataKey="Чистый CF (нижн.)"
                stroke="none"
                fill="#3b82f6"
                fillOpacity={0.15}
                legendType="none"
              />
            )}
            {hasForecast && (
              <Area
                type="monotone"
                dataKey="Чистый CF (верхн.)"
                stroke="none"
                fill="#3b82f6"
                fillOpacity={0.15}
                legendType="none"
              />
            )}
            <Line
              type="monotone"
              dataKey="Чистый CF"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ r: 3 }}
              strokeDasharray={hasForecast ? "5 5" : "0"}
              connectNulls
            />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartWrapper>
    </div>
  );
}
