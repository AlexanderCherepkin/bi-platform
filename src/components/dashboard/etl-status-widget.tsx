"use client";

import { useCallback, useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/components/auth/auth-provider";
import { formatNumber } from "@/lib/utils";

interface EtlSourceDetail {
  status: string;
  stats?: Record<string, number>;
  rows_transformed?: number;
  error?: string;
}

interface EtlRun {
  status: string;
  started_at?: string;
  finished_at?: string;
  records_processed?: number;
  records_inserted?: number;
  records_updated?: number;
  records_failed?: number;
  error_message?: string | null;
  sources?: string[];
  details?: Record<string, EtlSourceDetail>;
}

interface EtlStatus {
  last_run?: EtlRun | null;
  recent_runs?: {
    run_id: number;
    etl_name: string;
    started_at: string;
    finished_at: string | null;
    status: string;
    records_processed: number;
    records_inserted: number;
    records_updated: number;
    records_failed: number;
  }[];
}

function formatDateTime(value: string | undefined | null): string {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function statusBadgeClass(status: string): string {
  switch (status) {
    case "success":
      return "bg-green-100 text-green-700";
    case "partial":
      return "bg-amber-100 text-amber-700";
    case "failed":
      return "bg-red-100 text-red-700";
    case "running":
      return "bg-blue-100 text-blue-700 animate-pulse";
    case "skipped":
      return "bg-slate-100 text-slate-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

export function EtlStatusWidget() {
  const { hasRole } = useAuth();
  const canRun = hasRole("admin", "cfo");

  const [status, setStatus] = useState<EtlStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/etl/status");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as EtlStatus;
      setStatus(data);
      const isActive = data.last_run?.status === "running";
      setRunning(isActive);
      if (isActive) setError(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => fetchStatus());
  }, [fetchStatus]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => fetchStatus(), 5000);
    return () => clearInterval(id);
  }, [running, fetchStatus]);

  const handleRun = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/etl/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sources: ["1c", "amocrm", "gsheets"] }),
      });
      const data = (await res.json()) as EtlRun;
      if (!res.ok) {
        throw new Error(
          typeof data.error_message === "string" ? data.error_message : "ETL run failed"
        );
      }
      setRunning(data.status === "running");
      await fetchStatus();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  const last = status?.last_run;
  const recent = status?.recent_runs?.slice(0, 5) ?? [];

  return (
    <Card className="mb-6 h-[36rem] lg:h-auto">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <CardTitle as="h2">ETL — статус синхронизации</CardTitle>
          {canRun && (
            <button
              type="button"
              onClick={handleRun}
              disabled={loading || running}
              className="px-4 py-2 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
            >
              {running ? "Выполняется..." : loading ? "Запуск..." : "Запустить ETL сейчас"}
            </button>
          )}
        </div>
      </CardHeader>
      <CardContent className="h-full overflow-y-auto">
        {error && <p className="text-sm text-red-600 mb-3">Ошибка: {error}</p>}

        {!last && !error && <p className="text-slate-500">Нет данных о запусках.</p>}

        {last && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusBadgeClass(last.status)}`}>
                {last.status.toUpperCase()}
              </span>
              <span className="text-sm text-slate-500">
                Последний: {formatDateTime(last.finished_at ?? last.started_at)}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <div className="bg-slate-50 rounded p-2">
                <div className="text-slate-500">Обработано</div>
                <div className="font-medium">{formatNumber(last.records_processed ?? 0)}</div>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <div className="text-slate-500">Вставлено</div>
                <div className="font-medium">{formatNumber(last.records_inserted ?? 0)}</div>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <div className="text-slate-500">Обновлено</div>
                <div className="font-medium">{formatNumber(last.records_updated ?? 0)}</div>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <div className="text-slate-500">Ошибок</div>
                <div className={`font-medium ${(last.records_failed ?? 0) > 0 ? "text-red-600" : ""}`}>
                  {formatNumber(last.records_failed ?? 0)}
                </div>
              </div>
            </div>

            {last.error_message && (
              <p className="text-sm text-red-600">{last.error_message}</p>
            )}

            {last.details && Object.keys(last.details).length > 0 && (
              <div className="text-sm">
                <div className="font-medium text-slate-700 mb-1">Источники:</div>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(last.details).map(([source, detail]) => (
                    <span
                      key={source}
                      className={`px-2 py-1 rounded text-xs font-medium ${statusBadgeClass(detail.status)}`}
                      title={detail.error || ""}
                    >
                      {source}: {detail.status}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {recent.length > 0 && (
          <div className="mt-4 border-t pt-3">
            <div className="text-sm font-medium text-slate-700 mb-2">История запусков</div>
            <ul className="space-y-1.5">
              {recent.map((run) => (
                <li key={run.run_id} className="flex flex-wrap items-center gap-3 text-sm">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${statusBadgeClass(run.status)}`}>
                    {run.status}
                  </span>
                  <span className="text-slate-500">{formatDateTime(run.started_at)}</span>
                  <span className="text-slate-600">
                    {formatNumber(run.records_processed)} записей
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
