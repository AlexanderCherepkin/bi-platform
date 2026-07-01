export const isDemoMode = (): boolean =>
  process.env.NEXT_PUBLIC_DEMO_MODE === "1";
