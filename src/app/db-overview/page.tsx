"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { RoleGate } from "@/components/auth/role-gate";
import type { TableInfo } from "@/types";

function DbOverviewPageContent() {
  const [tables, setTables] = useState<TableInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/db/tables")
      .then((r) => r.json())
      .then((data) => {
        setTables(data.tables || []);
        setLoading(false);
      });
  }, []);

  const schemas = Array.from(new Set(tables.map((t) => t.table_schema)));

  if (loading) return <div className="p-8">Загрузка...</div>;

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Обзор базы данных</h1>
      {schemas.map((schema) => (
        <div key={schema} className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-indigo-700">
            Схема: {schema}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tables
              .filter((t) => t.table_schema === schema)
              .map((t) => (
                <a
                  key={t.table_name}
                  href={`/db-overview/${schema}/${t.table_name}`}
                  className="block hover:shadow-lg transition"
                >
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-lg font-medium text-gray-800">
                        {t.table_name}
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        Просмотр данных →
                      </div>
                    </CardContent>
                  </Card>
                </a>
              ))}
          </div>
        </div>
      ))}
    </main>
  );
}

export default function DbOverviewPage() {
  return (
    <RoleGate allowed={["admin", "cfo", "sales_head", "manager"]}>
      <DbOverviewPageContent />
    </RoleGate>
  );
}
