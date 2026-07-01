"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, type Role } from "@/components/auth/auth-provider";

interface RoleGateProps {
  allowed: Role[];
  fallback?: React.ReactNode;
  loading?: React.ReactNode;
  children: React.ReactNode;
}

export function RoleGate({ allowed, fallback, loading, children }: RoleGateProps) {
  const { user, isLoading, hasRole } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (!hasRole(...allowed)) {
      router.replace("/");
    }
  }, [user, isLoading, hasRole, allowed, router]);

  if (isLoading) {
    return loading ? (
      <>{loading}</>
    ) : (
      <div className="min-h-screen flex items-center justify-center text-slate-600">
        Загрузка…
      </div>
    );
  }

  if (!user || !hasRole(...allowed)) {
    return fallback ? (
      <>{fallback}</>
    ) : (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <h1 className="text-2xl font-bold text-red-700 mb-2">Доступ запрещён</h1>
        <p className="text-slate-600 mb-4">
          У вашей роли нет прав для просмотра этой страницы.
        </p>
        <Link href="/" className="text-indigo-600 hover:underline">На главную</Link>
      </div>
    );
  }

  return <>{children}</>;
}
