"use client";

import { useCallback, useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { RoleGate } from "@/components/auth/role-gate";
import { formatNumber } from "@/lib/utils";

interface Alert {
  alert_id: number;
  rule_id: number | null;
  metric_name: string | null;
  metric_value: number | null;
  threshold_value: number | null;
  message: string;
  severity: string | null;
  status: string;
  acknowledged_by: string | null;
  created_at: string;
}

export default function AlertsPage() {
  return (
    <RoleGate allowed={["admin", "ceo", "cfo"]}>
      <AlertsPageContent />
    </RoleGate>
  );
}

function AlertsPageContent() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const qs = filter === "all" ? "" : `?status=${filter}`;
      const res = await fetch(`/api/alerts/history${qs}`);
      if (!res.ok) throw new Error("Failed to load alerts");
      setAlerts(await res.json());
    } catch (err: unknown) {
      window.alert(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    queueMicrotask(() => load());
  }, [load]);

  const ack = async (alertId: number) => {
    try {
      const res = await fetch(`/api/alerts/${alertId}/ack`, { method: "POST" });
      if (!res.ok) throw new Error("Ack failed");
      load();
    } catch (err: unknown) {
      window.alert(err instanceof Error ? err.message : String(err));
    }
  };

  const severityBadge = (severity: string | null) => {
    const color =
      severity === "critical"
        ? "bg-red-100 text-red-700"
        : severity === "warning"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-blue-100 text-blue-700";
    return (
      <span className={`px-2 py-0.5 rounded text-xs font-medium ${color}`}>
        {severity?.toUpperCase()}
      </span>
    );
  };

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Алерты и аномалии</h1>
        <div className="flex flex-wrap gap-2">
          {["all", "new", "acknowledged"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium border ${
                filter === status
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
              }`}
            >
              {status === "all" && "Все"}
              {status === "new" && "Новые"}
              {status === "acknowledged" && "Подтверждённые"}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="p-8">Загрузка...</div>
      ) : alerts.length === 0 ? (
        <div className="p-8 text-gray-500">Алертов не найдено.</div>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <Card key={alert.alert_id}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {severityBadge(alert.severity)}
                    <span className="text-sm text-gray-500">
                      {new Date(alert.created_at).toLocaleString("ru-RU")}
                    </span>
                  </div>
                  {alert.status === "new" && (
                    <button
                      onClick={() => ack(alert.alert_id)}
                      className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700"
                    >
                      Подтвердить
                    </button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-900">{alert.message}</p>
                <div className="mt-2 text-sm text-gray-500 flex flex-wrap gap-4">
                  <span>Метрика: {alert.metric_name || "—"}</span>
                  <span>Значение: {formatNumber(alert.metric_value ?? 0)} ₽</span>
                  <span>Порог: {formatNumber(alert.threshold_value ?? 0)} ₽</span>
                  {alert.acknowledged_by && (
                    <span>Подтвердил: {alert.acknowledged_by}</span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}
