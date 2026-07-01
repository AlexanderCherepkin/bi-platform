"use client";

import { Card, CardContent } from "@/components/ui/card";
import type { PnlRow, CashflowRow } from "@/types";
import { formatNumber } from "@/lib/utils";

export function KpiCards({ pnl, cashflow }: { pnl: PnlRow[]; cashflow: CashflowRow[] }) {
  const totalRevenue = pnl.reduce((sum, r) => sum + Number(r.revenue), 0);
  const totalNetProfit = pnl.reduce((sum, r) => sum + Number(r.net_profit), 0);
  const totalCashflow = cashflow.reduce((sum, r) => sum + Number(r.net_cashflow), 0);
  const margin = totalRevenue > 0 ? (totalNetProfit / totalRevenue) * 100 : 0;

  const items = [
    { label: "Выручка", value: formatNumber(totalRevenue), color: "text-indigo-600" },
    { label: "Чистая прибыль", value: formatNumber(totalNetProfit), color: "text-emerald-600" },
    { label: "Чистый Cashflow", value: formatNumber(totalCashflow), color: "text-blue-600" },
    { label: "Маржа", value: `${margin.toFixed(1)}%`, color: "text-amber-600" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {items.map((item) => (
        <Card key={item.label} className="h-24">
          <CardContent>
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className={`text-2xl font-bold mt-1 ${item.color}`}>{item.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
