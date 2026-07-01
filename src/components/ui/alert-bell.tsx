"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { createRealtimeStream, type RealtimeEvent } from "@/lib/realtime";

interface AlertPayload {
  alert_id: number;
  message: string;
  severity: string;
}

interface AlertBellIconProps {
  count?: number;
}

export function AlertBellIcon({ count = 0 }: AlertBellIconProps) {
  const label = count > 0 ? `Уведомления: ${count > 9 ? "9+" : count} новых` : "Уведомления";
  return (
    <Link href="/alerts" className="relative p-2 rounded-lg hover:bg-slate-800 transition" aria-label={label}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-slate-300"
        aria-hidden="true"
      >
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </svg>
      {count > 0 && (
        <span aria-hidden="true" className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </Link>
  );
}

export function AlertBell() {
  const [count, setCount] = useState(0);

  const fetchUnreadCount = useCallback(async () => {
    try {
      const res = await fetch("/api/alerts/history?status=new&limit=100");
      if (!res.ok) return;
      const data = (await res.json()) as { alert_id: number }[];
      setCount(data.length);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => fetchUnreadCount());

    const handleEvent = (evt: RealtimeEvent) => {
      if (evt.event === "alert") {
        queueMicrotask(() => {
          setCount((c) => c + 1);
          const data = evt.data as { payload?: unknown } | undefined;
          const payload = data?.payload as AlertPayload | undefined;
          if (payload && typeof window !== "undefined") {
            window.alert(`${payload.severity?.toUpperCase()}: ${payload.message}`);
          }
        });
      }
    };

    const stream = createRealtimeStream(handleEvent, () => {});
    return () => stream.close();
  }, [fetchUnreadCount]);

  return <AlertBellIcon count={count} />;
}
