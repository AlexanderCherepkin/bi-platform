"use client";

import { useState } from "react";
import { TransactionForm } from "@/components/data-input/transaction-form";
import { RoleGate } from "@/components/auth/role-gate";
import { post_input_expenses } from "@/lib/api/generated/actions";

function DataInputPageContent() {
  const [activeTab, setActiveTab] = useState<"expense" | "transaction">("expense");

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Ручной ввод данных</h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <button
          onClick={() => setActiveTab("expense")}
          className={`px-4 py-2 rounded-lg font-medium ${
            activeTab === "expense"
              ? "bg-indigo-600 text-white"
              : "bg-white text-gray-700 border"
          }`}
        >
          Новый расход
        </button>
        <button
          onClick={() => setActiveTab("transaction")}
          className={`px-4 py-2 rounded-lg font-medium ${
            activeTab === "transaction"
              ? "bg-indigo-600 text-white"
              : "bg-white text-gray-700 border"
          }`}
        >
          Новая транзакция
        </button>
      </div>

      {activeTab === "transaction" ? (
        <TransactionForm />
      ) : (
        <ExpenseForm />
      )}
    </main>
  );
}

function ExpenseForm() {
  const [form, setForm] = useState({
    expense_date: new Date().toISOString().split("T")[0],
    account_id: 1,
    expense_category: "",
    expense_item: "",
    currency_id: 1,
    amount_original: "",
    description: "",
  });
  const [message, setMessage] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await post_input_expenses({
        expense_date: form.expense_date,
        account_id: form.account_id,
        expense_category: form.expense_category,
        expense_item: form.expense_item,
        currency_id: form.currency_id,
        amount_original: Number(form.amount_original),
        description: form.description || null,
      });
      setMessage(`✅ Расход сохранен (ID: ${result.expense_id})`);
      setForm({
        ...form,
        expense_category: "",
        expense_item: "",
        amount_original: "",
        description: "",
      });
    } catch (err: unknown) {
      const detail = err instanceof Error ? err.message : JSON.stringify(err);
      setMessage(`❌ Ошибка: ${detail}`);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white rounded-lg shadow p-6 max-w-2xl border border-gray-200"
    >
      <h2 className="text-xl font-semibold mb-4">Новый расход</h2>
      {message && <div className="mb-4 p-3 bg-gray-100 rounded">{message}</div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm text-gray-600">Дата</span>
          <input
            type="date"
            className="w-full border rounded p-2"
            value={form.expense_date}
            onChange={(e) => setForm({ ...form, expense_date: e.target.value })}
            required
          />
        </label>
        <label className="block">
          <span className="text-sm text-gray-600">Категория</span>
          <input
            type="text"
            className="w-full border rounded p-2"
            value={form.expense_category}
            onChange={(e) => setForm({ ...form, expense_category: e.target.value })}
            required
            placeholder="Напр. Канцелярия"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm text-gray-600">Статья расхода</span>
          <input
            type="text"
            className="w-full border rounded p-2"
            value={form.expense_item}
            onChange={(e) => setForm({ ...form, expense_item: e.target.value })}
            required
            placeholder="Напр. Бумага А4"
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
          <span className="text-sm text-gray-600">Валюта (ID)</span>
          <input
            type="number"
            className="w-full border rounded p-2"
            value={form.currency_id}
            onChange={(e) => setForm({ ...form, currency_id: Number(e.target.value) })}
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
  );
}

export default function DataInputPage() {
  return (
    <RoleGate allowed={["admin", "cfo", "sales_head", "manager"]}>
      <DataInputPageContent />
    </RoleGate>
  );
}
