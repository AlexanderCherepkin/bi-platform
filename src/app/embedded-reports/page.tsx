"use client";

import { useEffect, useState } from "react";
import { RoleGate } from "@/components/auth/role-gate";

const METABASE_URL = process.env.NEXT_PUBLIC_METABASE_URL || "http://localhost:3001";
const DASHBOARD_UUID = process.env.NEXT_PUBLIC_METABASE_DASHBOARD_UUID;

function EmbeddedReportsContent() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 8000);
    return () => clearTimeout(timer);
  }, []);

  const dashboardUrl = DASHBOARD_UUID
    ? `${METABASE_URL}/public/dashboard/${DASHBOARD_UUID}`
    : null;

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-2">Embedded Reports — Metabase</h1>
      <p className="text-slate-600 mb-6">
        Self-service аналитика: дашборд Metabase встроен напрямую в интерфейс.
      </p>

      {!dashboardUrl ? (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-yellow-900">
          <h2 className="font-semibold mb-2">Дашборд не настроен</h2>
          <p className="text-sm mb-4">
            Переменные окружения <code>NEXT_PUBLIC_METABASE_URL</code> и{" "}
            <code>NEXT_PUBLIC_METABASE_DASHBOARD_UUID</code> не заданы.
          </p>
          <pre className="bg-white border border-yellow-200 rounded-lg p-4 text-xs overflow-x-auto">
            {`# .env.local
NEXT_PUBLIC_METABASE_URL=http://localhost:3001
NEXT_PUBLIC_METABASE_DASHBOARD_UUID=<uuid>

# Запустите bootstrap скрипт:
make metabase-embed`}
          </pre>
        </div>
      ) : (
        <div className="relative rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          {!loaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-white z-10">
              <div className="flex items-center gap-3 text-slate-600">
                <div className="w-6 h-6 border-2 border-slate-300 border-t-indigo-600 rounded-full animate-spin" />
                Загрузка Metabase…
              </div>
            </div>
          )}

          <iframe
            src={dashboardUrl}
            title="Metabase Executive Overview"
            className="w-full min-h-[calc(100vh-180px)]"
            style={{ border: 0 }}
            allow="fullscreen"
            onLoad={() => setLoaded(true)}
          />
        </div>
      )}
    </main>
  );
}

export default function EmbeddedReports() {
  return (
    <RoleGate allowed={["admin", "ceo", "cfo", "sales_head"]}>
      <EmbeddedReportsContent />
    </RoleGate>
  );
}
