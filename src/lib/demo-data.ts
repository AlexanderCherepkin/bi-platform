export const DEMO_USER = {
  access_token: "demo-token",
};

function base64Url(source: string): string {
  return Buffer.from(source).toString("base64url");
}

export function createDemoAccessToken(username: string, role: string): string {
  const header = base64Url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = base64Url(
    JSON.stringify({
      sub: username,
      role,
      exp: Math.floor(Date.now() / 1000) + 86400,
    })
  );
  const signature = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk";
  return `${header}.${payload}.${signature}`;
}

export function getDemoToken(): string {
  return "demo-token";
}

export function isDemoToken(token: string): boolean {
  return token.startsWith("eyJ");
}

export const demoPnlData: {
  year: number;
  month: number;
  revenue: string;
  cogs: string;
  gross_profit: string;
  opex: string;
  operating_profit: string;
  tax: string;
  net_profit: string;
  gross_margin_pct: string;
  operating_margin_pct: string;
  net_margin_pct: string;
}[] = [
  { year: 2026, month: 1, revenue: "1200000", cogs: "700000", gross_profit: "500000", opex: "300000", operating_profit: "200000", tax: "40000", net_profit: "160000", gross_margin_pct: "41.7", operating_margin_pct: "16.7", net_margin_pct: "13.3" },
  { year: 2026, month: 2, revenue: "1350000", cogs: "780000", gross_profit: "570000", opex: "320000", operating_profit: "250000", tax: "50000", net_profit: "200000", gross_margin_pct: "42.2", operating_margin_pct: "18.5", net_margin_pct: "14.8" },
  { year: 2026, month: 3, revenue: "1100000", cogs: "650000", gross_profit: "450000", opex: "290000", operating_profit: "160000", tax: "32000", net_profit: "128000", gross_margin_pct: "40.9", operating_margin_pct: "14.5", net_margin_pct: "11.6" },
  { year: 2026, month: 4, revenue: "1450000", cogs: "820000", gross_profit: "630000", opex: "340000", operating_profit: "290000", tax: "58000", net_profit: "232000", gross_margin_pct: "43.4", operating_margin_pct: "20.0", net_margin_pct: "16.0" },
  { year: 2026, month: 5, revenue: "1600000", cogs: "900000", gross_profit: "700000", opex: "360000", operating_profit: "340000", tax: "68000", net_profit: "272000", gross_margin_pct: "43.8", operating_margin_pct: "21.3", net_margin_pct: "17.0" },
  { year: 2026, month: 6, revenue: "1550000", cogs: "880000", gross_profit: "670000", opex: "350000", operating_profit: "320000", tax: "64000", net_profit: "256000", gross_margin_pct: "43.2", operating_margin_pct: "20.6", net_margin_pct: "16.5" },
];

export const demoCashflowData: {
  year: number;
  month: number;
  cash_inflow: string;
  cash_outflow: string;
  net_cashflow: string;
}[] = [
  { year: 2026, month: 1, cash_inflow: "1100000", cash_outflow: "900000", net_cashflow: "200000" },
  { year: 2026, month: 2, cash_inflow: "1250000", cash_outflow: "950000", net_cashflow: "300000" },
  { year: 2026, month: 3, cash_inflow: "1050000", cash_outflow: "880000", net_cashflow: "170000" },
  { year: 2026, month: 4, cash_inflow: "1300000", cash_outflow: "1050000", net_cashflow: "250000" },
  { year: 2026, month: 5, cash_inflow: "1500000", cash_outflow: "1150000", net_cashflow: "350000" },
  { year: 2026, month: 6, cash_inflow: "1400000", cash_outflow: "1100000", net_cashflow: "300000" },
];

export const demoManagersKpi: {
  year: number;
  month: number;
  manager: string;
  department: string;
  deals: number;
  won: number;
  lost: number;
  total_amount: number;
  won_amount: number;
  win_rate_pct: number;
  margin: number;
  margin_pct: number;
}[] = [
  { year: 2026, month: 6, manager: "Иванов А.", department: "Продажи", deals: 12, won: 8, lost: 4, total_amount: 450000, won_amount: 320000, win_rate_pct: 66.7, margin: 95000, margin_pct: 21.1 },
  { year: 2026, month: 6, manager: "Петров Б.", department: "Продажи", deals: 9, won: 5, lost: 4, total_amount: 320000, won_amount: 210000, win_rate_pct: 55.6, margin: 58000, margin_pct: 18.1 },
  { year: 2026, month: 6, manager: "Сидоров В.", department: "Продажи", deals: 15, won: 11, lost: 4, total_amount: 580000, won_amount: 450000, win_rate_pct: 73.3, margin: 140000, margin_pct: 24.1 },
  { year: 2026, month: 6, manager: "Козлова Г.", department: "Маркетинг", deals: 7, won: 4, lost: 3, total_amount: 210000, won_amount: 150000, win_rate_pct: 57.1, margin: 42000, margin_pct: 20.0 },
];

export const demoSalesFunnel: {
  year: number;
  month: number;
  pipeline: string;
  stage: string;
  status: string;
  deals_count: number;
  amount_rub: number;
  won_amount: number;
  lost_amount: number;
}[] = [
  { year: 2026, month: 6, pipeline: "Основная", stage: "Лиды", status: "open", deals_count: 240, amount_rub: 1200000, won_amount: 0, lost_amount: 0 },
  { year: 2026, month: 6, pipeline: "Основная", stage: "Квалификация", status: "open", deals_count: 180, amount_rub: 900000, won_amount: 0, lost_amount: 0 },
  { year: 2026, month: 6, pipeline: "Основная", stage: "Предложение", status: "open", deals_count: 120, amount_rub: 600000, won_amount: 0, lost_amount: 0 },
  { year: 2026, month: 6, pipeline: "Основная", stage: "Переговоры", status: "open", deals_count: 60, amount_rub: 300000, won_amount: 0, lost_amount: 0 },
  { year: 2026, month: 6, pipeline: "Основная", stage: "Закрыто", status: "won", deals_count: 30, amount_rub: 150000, won_amount: 150000, lost_amount: 0 },
];

export const demoBudgetVsActual: {
  year: number;
  month: number;
  account_id: number;
  account_code: string;
  account_name: string;
  account_type: string;
  actual_amount_rub: number;
  budget_amount_rub: number;
  variance_amount_rub: number;
  variance_pct: number;
}[] = [
  { year: 2026, month: 1, account_id: 1, account_code: "OPEX-001", account_name: "ФОТ", account_type: "opex", actual_amount_rub: 290000, budget_amount_rub: 300000, variance_amount_rub: 10000, variance_pct: 3.3 },
  { year: 2026, month: 2, account_id: 2, account_code: "OPEX-002", account_name: "Аренда", account_type: "opex", actual_amount_rub: 340000, budget_amount_rub: 320000, variance_amount_rub: -20000, variance_pct: -6.3 },
  { year: 2026, month: 3, account_id: 3, account_code: "OPEX-003", account_name: "Маркетинг", account_type: "opex", actual_amount_rub: 280000, budget_amount_rub: 290000, variance_amount_rub: 10000, variance_pct: 3.4 },
  { year: 2026, month: 4, account_id: 4, account_code: "OPEX-004", account_name: "Закупки", account_type: "opex", actual_amount_rub: 360000, budget_amount_rub: 340000, variance_amount_rub: -20000, variance_pct: -5.9 },
  { year: 2026, month: 5, account_id: 5, account_code: "OPEX-005", account_name: "Хознужды", account_type: "opex", actual_amount_rub: 350000, budget_amount_rub: 360000, variance_amount_rub: 10000, variance_pct: 2.8 },
  { year: 2026, month: 6, account_id: 6, account_code: "OPEX-006", account_name: "Логистика", account_type: "opex", actual_amount_rub: 355000, budget_amount_rub: 350000, variance_amount_rub: -5000, variance_pct: -1.4 },
];

export const demoPnlWaterfall: {
  label: string;
  value: number;
  is_total: boolean;
  is_negative: boolean;
}[] = [
  { label: "Выручка", value: 1600000, is_total: false, is_negative: false },
  { label: "Себестоимость", value: -880000, is_total: false, is_negative: true },
  { label: "Валовая прибыль", value: 720000, is_total: true, is_negative: false },
  { label: "OPEX", value: -350000, is_total: false, is_negative: true },
  { label: "Операционная прибыль", value: 370000, is_total: true, is_negative: false },
  { label: "Налоги", value: -64000, is_total: false, is_negative: true },
  { label: "Чистая прибыль", value: 306000, is_total: true, is_negative: false },
];

export const demoDbTables = [
  { schema: "public", table: "dim_date" },
  { schema: "public", table: "dim_currency" },
  { schema: "public", table: "dim_counterparty" },
  { schema: "public", table: "fact_transactions" },
  { schema: "public", table: "fact_sales" },
  { schema: "public", table: "fact_expenses" },
  { schema: "staging", table: "stg_amocrm_leads" },
  { schema: "staging", table: "stg_1c_transactions" },
];

export const demoEtlStatus = {
  last_run: {
    status: "success",
    started_at: "2026-06-30T11:00:00Z",
    finished_at: "2026-06-30T12:00:00Z",
    records_processed: 10120,
    records_inserted: 9800,
    records_updated: 320,
    records_failed: 0,
    error_message: null,
    sources: ["1c", "amocrm", "gsheets"],
    details: {
      "1c": { status: "success", rows_transformed: 8560 },
      amocrm: { status: "success", rows_transformed: 1240 },
      gsheets: { status: "partial", rows_transformed: 320, error: "Некоторые строки пустые" },
    },
  },
  recent_runs: [
    {
      run_id: 1,
      etl_name: "daily",
      started_at: "2026-06-30T11:00:00Z",
      finished_at: "2026-06-30T12:00:00Z",
      status: "success",
      records_processed: 10120,
      records_inserted: 9800,
      records_updated: 320,
      records_failed: 0,
    },
  ],
};

export const demoAlerts = [
  { rule_id: 1, name: "Падение выручки", metric_name: "revenue", condition: "drop", threshold_value: 10, severity: "warning", is_active: true },
  { rule_id: 2, name: "Отрицательный cashflow", metric_name: "cashflow", condition: "less_than", threshold_value: 0, severity: "critical", is_active: true },
  { rule_id: 3, name: "Рост OPEX", metric_name: "opex", condition: "growth", threshold_value: 15, severity: "warning", is_active: false },
];

export const demoAlertHistory = [
  { alert_id: 1, metric_name: "revenue", metric_value: -12.5, threshold_value: 10, message: "Выручка упала более чем на 10%", severity: "warning", status: "new", created_at: "2026-06-29T10:00:00Z" },
  { alert_id: 2, metric_name: "cashflow", metric_value: -45.2, threshold_value: 0, message: "Отрицательный операционный cashflow", severity: "critical", status: "acknowledged", created_at: "2026-06-28T09:30:00Z" },
];
