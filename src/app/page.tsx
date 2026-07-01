"use client";

import Link from "next/link";
import { useAuth, type Role } from "@/components/auth/auth-provider";

type Module = {
  href: string;
  title: string;
  desc: string;
  roles: Role[];
};

const modules: Module[] = [
  { href: "/dashboard", title: "Дашборд", desc: "Графики P&L, Cashflow, KPI", roles: ["admin", "ceo", "cfo"] },
  { href: "/embedded-reports", title: "Metabase", desc: "Встроенные self-service отчёты", roles: ["admin", "ceo", "cfo", "sales_head"] },
  { href: "/db-overview", title: "Обзор БД", desc: "Таблицы и данные DWH", roles: ["admin", "cfo", "sales_head", "manager"] },
  { href: "/sql-query", title: "SQL Query", desc: "Выполнение SQL запросов", roles: ["admin", "cfo", "sales_head", "manager"] },
  { href: "/data-input", title: "Ввод данных", desc: "Ручной ввод расходов и транзакций", roles: ["admin", "cfo", "sales_head", "manager"] },
  { href: "/pnl-waterfall", title: "Waterfall P&L", desc: "Водопадная визуализация прибыли и убытков", roles: ["admin", "ceo", "cfo"] },
  { href: "/budget-vs-actual", title: "Бюджет vs Факт", desc: "Сравнение плана и факта по счетам", roles: ["admin", "ceo", "cfo"] },
  { href: "/sales-funnel", title: "Воронка продаж", desc: "Этапы сделок и конверсия", roles: ["admin", "ceo", "sales_head"] },
  { href: "/managers", title: "KPI менеджеров", desc: "Выручка, win-rate и маржа по менеджерам", roles: ["admin", "ceo", "sales_head"] },
];

function ModuleGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-3 gap-3 content-start min-h-[15rem]">{children}</div>
  );
}

function SkeletonCard() {
  return (
    <div className="block bg-white/5 backdrop-blur rounded-lg p-3 h-[4.25rem] border border-white/10">
      <div className="h-4 w-2/3 bg-white/20 rounded mb-2"></div>
      <div className="h-3 w-full bg-white/10 rounded"></div>
    </div>
  );
}

export default function Home() {
  const { user, isLoading } = useAuth();
  const visible = modules.filter((m) => user && m.roles.includes(user.role));

  return (
    <main className="flex-1 overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-700 text-white flex flex-col items-center justify-start lg:justify-center p-6 lg:p-10">
      <div className="text-center max-w-5xl w-full">
        <h1 className="text-4xl font-bold mb-2">BI Platform</h1>
        <p className="text-lg mb-6 opacity-90">
          Корпоративная система бизнес-аналитики
        </p>

        <div className="min-h-[15rem] mb-8 flex items-center justify-center">
          {isLoading ? (
            <ModuleGrid>
              {Array.from({ length: 9 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </ModuleGrid>
          ) : user ? (
            <nav aria-label="Модули" className="grid grid-cols-3 gap-3 content-start w-full">
              {visible.map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  className="block bg-white/10 backdrop-blur rounded-lg p-3 min-h-[4.25rem] hover:bg-white/20 transition text-left border border-white/20"
                >
                  <span className="text-sm md:text-base font-semibold mb-1 leading-tight block">{m.title}</span>
                  <p className="text-xs opacity-80 leading-tight">{m.desc}</p>
                </Link>
              ))}
            </nav>
          ) : (
            <a
              href="/login"
              className="inline-block px-8 py-3 bg-white text-indigo-700 rounded-xl font-semibold hover:bg-white/90 transition"
            >
              Войти в систему
            </a>
          )}
        </div>

        <div className="text-sm opacity-60">
          <p>PostgreSQL + FastAPI + Next.js + Docker</p>
        </div>
      </div>
    </main>
  );
}
