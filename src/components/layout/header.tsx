"use client";

import { useAuth } from "@/components/auth/auth-provider";
import { AlertBell } from "@/components/ui/alert-bell";

export function Header() {
  const { user, isLoading } = useAuth();
  const showBell = user && ["admin", "ceo", "cfo"].includes(user.role);

  // Always reserve header space to prevent layout shift while auth state resolves.
  return (
    <header className="h-14 bg-slate-900 border-b border-slate-700 flex items-center justify-end px-4 lg:pl-4 pl-14 min-h-[3.5rem]">
      {!isLoading && showBell && <AlertBell />}
    </header>
  );
}
