"use client";

import { useEffect, useState } from "react";

export interface FilterState {
  year_from: string;
  year_to: string;
  month_from: string;
  month_to: string;
  department_id: string;
  counterparty_id: string;
  currency_id: string;
  employee_id: string;
}

export const EMPTY_FILTERS: FilterState = {
  year_from: "",
  year_to: "",
  month_from: "",
  month_to: "",
  department_id: "",
  counterparty_id: "",
  currency_id: "",
  employee_id: "",
};

interface Dimension {
  id: number;
  name: string;
}

interface Dimensions {
  departments: Dimension[];
  counterparties: Dimension[];
  currencies: Dimension[];
  employees: Dimension[];
}

interface DashboardFiltersProps {
  value: FilterState;
  onChange: (filters: FilterState) => void;
}

export function DashboardFilters({ value, onChange }: DashboardFiltersProps) {
  const [dims, setDims] = useState<Dimensions>({
    departments: [],
    counterparties: [],
    currencies: [],
    employees: [],
  });

  useEffect(() => {
    fetch("/api/db/dimensions")
      .then((r) => r.json())
      .then((data) => {
        setDims({
          departments: data.departments || [],
          counterparties: data.counterparties || [],
          currencies: data.currencies || [],
          employees: data.employees || [],
        });
      });
  }, []);

  const update = (key: keyof FilterState, v: string) => {
    onChange({ ...value, [key]: v });
  };

  const years = [2024, 2025, 2026];
  const months = [
    { value: "", label: "Любой" },
    { value: "1", label: "Янв" },
    { value: "2", label: "Фев" },
    { value: "3", label: "Мар" },
    { value: "4", label: "Апр" },
    { value: "5", label: "Май" },
    { value: "6", label: "Июн" },
    { value: "7", label: "Июл" },
    { value: "8", label: "Авг" },
    { value: "9", label: "Сен" },
    { value: "10", label: "Окт" },
    { value: "11", label: "Ноя" },
    { value: "12", label: "Дек" },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6 border border-gray-200">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3">
        <label className="block">
          <span className="text-xs text-gray-500">Год с</span>
          <select
            className="w-full border rounded p-2 text-sm"
            value={value.year_from}
            onChange={(e) => update("year_from", e.target.value)}
          >
            <option value="">Любой</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs text-gray-500">Год по</span>
          <select
            className="w-full border rounded p-2 text-sm"
            value={value.year_to}
            onChange={(e) => update("year_to", e.target.value)}
          >
            <option value="">Любой</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs text-gray-500">Месяц с</span>
          <select
            className="w-full border rounded p-2 text-sm"
            value={value.month_from}
            onChange={(e) => update("month_from", e.target.value)}
          >
            {months.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs text-gray-500">Месяц по</span>
          <select
            className="w-full border rounded p-2 text-sm"
            value={value.month_to}
            onChange={(e) => update("month_to", e.target.value)}
          >
            {months.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs text-gray-500">Департамент</span>
          <select
            className="w-full border rounded p-2 text-sm"
            value={value.department_id}
            onChange={(e) => update("department_id", e.target.value)}
          >
            <option value="">Все</option>
            {dims.departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs text-gray-500">Контрагент</span>
          <select
            className="w-full border rounded p-2 text-sm"
            value={value.counterparty_id}
            onChange={(e) => update("counterparty_id", e.target.value)}
          >
            <option value="">Все</option>
            {Array.from(new Map(dims.counterparties.map((d) => [d.name, d])).values()).map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs text-gray-500">Валюта</span>
          <select
            className="w-full border rounded p-2 text-sm"
            value={value.currency_id}
            onChange={(e) => update("currency_id", e.target.value)}
          >
            <option value="">Все</option>
            {dims.currencies.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs text-gray-500">Менеджер</span>
          <select
            className="w-full border rounded p-2 text-sm"
            value={value.employee_id}
            onChange={(e) => update("employee_id", e.target.value)}
          >
            <option value="">Все</option>
            {dims.employees.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
