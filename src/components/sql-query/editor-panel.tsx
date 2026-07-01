"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface EditorPanelProps {
  sql: string;
  onChange: (sql: string) => void;
  onRun: () => void;
  loading: boolean;
}

export function EditorPanel({ sql, onChange, onRun, loading }: EditorPanelProps) {
  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>SQL Query Editor</CardTitle>
      </CardHeader>
      <CardContent>
        <textarea
          className="w-full h-40 p-3 font-mono text-sm border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={sql}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Введите SQL запрос..."
        />
        <div className="flex gap-2 mt-3">
          <button
            onClick={onRun}
            disabled={loading}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "Выполняется..." : "Выполнить"}
          </button>
          <button
            onClick={() => onChange("")}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50"
          >
            Очистить
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
