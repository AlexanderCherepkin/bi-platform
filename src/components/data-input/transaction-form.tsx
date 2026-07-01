"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { post_input_transactions } from "@/lib/api/generated/actions";
import type { TransactionFormData } from "@/types";

const emptyForm: TransactionFormData = {
  transaction_date: new Date().toISOString().split("T")[0],
  posting_date: new Date().toISOString().split("T")[0],
  account_id: 1,
  currency_id: 1,
  amount_original: "",
  description: "",
  source_system: "manual",
};

export function TransactionForm() {
  const [form, setForm] = useState<TransactionFormData>(emptyForm);
  const [message, setMessage] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await post_input_transactions({
        transaction_date: form.transaction_date,
        posting_date: form.posting_date || null,
        account_id: form.account_id,
        currency_id: form.currency_id,
        amount_original: Number(form.amount_original),
        description: form.description || null,
      });
      setMessage(`✅ Транзакция сохранена (ID: ${result.transaction_id})`);
      setForm({ ...emptyForm });
    } catch (err: unknown) {
      const detail = err instanceof Error ? err.message : JSON.stringify(err);
      setMessage(`❌ Ошибка: ${detail}`);
    }
  };

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Новая транзакция</CardTitle>
      </CardHeader>
      <CardContent>
        {message && (
          <div className="mb-4 p-3 bg-gray-100 rounded">{message}</div>
        )}
        <form onSubmit={submit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm text-gray-600">Дата транзакции</span>
              <input
                type="date"
                className="w-full border rounded p-2"
                value={form.transaction_date}
                onChange={(e) =>
                  setForm({ ...form, transaction_date: e.target.value })
                }
                required
              />
            </label>
            <label className="block">
              <span className="text-sm text-gray-600">Дата проводки</span>
              <input
                type="date"
                className="w-full border rounded p-2"
                value={form.posting_date}
                onChange={(e) => setForm({ ...form, posting_date: e.target.value })}
                required
              />
            </label>
            <label className="block">
              <span className="text-sm text-gray-600">Сумма</span>
              <input
                type="number"
                step="0.01"
                className="w-full border rounded p-2"
                value={form.amount_original}
                onChange={(e) => setForm({ ...form, amount_original: e.target.value })}
                required
              />
            </label>
            <label className="block">
              <span className="text-sm text-gray-600">Счет (ID)</span>
              <input
                type="number"
                className="w-full border rounded p-2"
                value={form.account_id}
                onChange={(e) => setForm({ ...form, account_id: Number(e.target.value) })}
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-sm text-gray-600">Описание</span>
              <input
                type="text"
                className="w-full border rounded p-2"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Напр. Оплата поставщику"
              />
            </label>
          </div>
          <button
            type="submit"
            className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Сохранить
          </button>
        </form>
      </CardContent>
    </Card>
  );
}
