"use client";

import { useEffect } from "react";

export function SuppressRechartsWarnings() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
      const message = args.join(" ");
      if (
        message.includes("width(-1)") &&
        message.includes("height(-1)") &&
        message.includes("chart should be greater than 0")
      ) {
        return;
      }
      originalWarn.apply(console, args);
    };
    return () => {
      console.warn = originalWarn;
    };
  }, []);

  return null;
}
