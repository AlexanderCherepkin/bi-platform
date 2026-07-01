"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth, type Role } from "@/components/auth/auth-provider";

type NavItem = {
  href: string;
  label: string;
  roles: Role[];
};

const nav: NavItem[] = [
  { href: "/", label: "Главная", roles: ["admin", "ceo", "cfo", "sales_head", "manager", "viewer"] },
  { href: "/dashboard", label: "Дашборд", roles: ["admin", "ceo", "cfo"] },
  { href: "/embedded-reports", label: "Metabase", roles: ["admin", "ceo", "cfo", "sales_head"] },
  { href: "/db-overview", label: "Обзор БД", roles: ["admin", "cfo", "sales_head", "manager"] },
  { href: "/sql-query", label: "SQL Query", roles: ["admin", "cfo", "sales_head", "manager"] },
  { href: "/data-input", label: "Ввод данных", roles: ["admin", "cfo", "sales_head", "manager"] },
  { href: "/data-import", label: "Импорт из файла", roles: ["admin", "cfo", "manager"] },
  { href: "/pnl-waterfall", label: "Waterfall P&L", roles: ["admin", "ceo", "cfo"] },
  { href: "/budget-vs-actual", label: "Бюджет vs Факт", roles: ["admin", "ceo", "cfo"] },
  { href: "/sales-funnel", label: "Воронка продаж", roles: ["admin", "ceo", "sales_head"] },
  { href: "/managers", label: "KPI менеджеров", roles: ["admin", "ceo", "sales_head"] },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);


  const visibleNav = nav.filter((item) => user && item.roles.includes(user.role));
  const hiddenOnMobile = isMobile && !open;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed top-3 left-3 z-40 lg:hidden p-2 rounded-lg bg-slate-900 text-white shadow"
        aria-label="Открыть меню"
      >
        <MenuIcon />
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        aria-hidden={hiddenOnMobile ? "true" : undefined}
        className={cn(
          "fixed top-0 left-0 z-50 h-screen w-64 bg-slate-900 text-slate-100 flex-col shrink-0",
          "lg:sticky lg:flex transition-transform duration-200 will-change-transform",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">BI Platform</h2>
              <p className="text-xs text-slate-400 mt-1">Корпоративная аналитика</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              tabIndex={hiddenOnMobile ? -1 : undefined}
              className="lg:hidden p-1 text-slate-400 hover:text-white"
              aria-label="Закрыть меню"
            >
              <CloseIcon />
            </button>
          </div>
          {user && (
            <div className="mt-3 text-xs text-slate-300">
              <span className="font-medium">{user.username}</span>
              <span className="block text-slate-400 capitalize">{user.role}</span>
            </div>
          )}
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {visibleNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              tabIndex={hiddenOnMobile ? -1 : undefined}
              className={cn(
                "block px-4 py-2.5 rounded-lg text-sm font-medium transition",
                pathname === item.href
                  ? "bg-indigo-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-700 space-y-2">
          {user ? (
            <button
              onClick={logout}
              tabIndex={hiddenOnMobile ? -1 : undefined}
              className="w-full text-left px-4 py-2 rounded-lg text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition"
            >
              Выйти
            </button>
          ) : (
            <Link
              href="/login"
              tabIndex={hiddenOnMobile ? -1 : undefined}
              className="block px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              Войти
            </Link>
          )}
          <div className="text-xs text-slate-400 pt-1">PostgreSQL + FastAPI + Next.js</div>
        </div>
      </aside>
    </>
  );
}

function MenuIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
