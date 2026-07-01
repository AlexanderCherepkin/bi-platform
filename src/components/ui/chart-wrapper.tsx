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
  fallbackClassName = "",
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

  if (!ready) {
    return (
      <div
        ref={ref}
        className={`${fallbackClassName || className} animate-pulse bg-gray-100 rounded`}
      />
    );
  }

  return <div ref={ref} className={className}>{children}</div>;
}
