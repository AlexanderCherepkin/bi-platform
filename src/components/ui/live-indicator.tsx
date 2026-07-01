interface LiveIndicatorProps {
  connected: boolean;
}

export function LiveIndicator({ connected }: LiveIndicatorProps) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
      <span
        className={`inline-block w-2 h-2 rounded-full ${
          connected ? "bg-green-500 animate-pulse" : "bg-slate-300"
        }`}
      />
      {connected ? "Live" : "Offline"}
    </span>
  );
}
