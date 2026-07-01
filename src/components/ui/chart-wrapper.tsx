"use client";

import { useEffect, useRef, useState } from "react";

interface ChartWrapperProps {
  children: React.ReactNode;
  className?: string;
  fallbackClassName?: string;
}

export function ChartWrapper({
  children,
  className = "",
}: ChartWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setReady(true);
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);

    return () => {
      ro.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      style={{ minWidth: 0, minHeight: 0 }}
    >
      {ready ? (
        children
      ) : (
        <div className="absolute inset-0 animate-pulse bg-gray-100 rounded" />
      )}
    </div>
  );
}
