export interface PnlRow {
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
}

export interface CashflowRow {
  year: number;
  month: number;
  cash_inflow: string;
  cash_outflow: string;
  net_cashflow: string;
}

export interface TableInfo {
  table_schema: string;
  table_name: string;
}

export interface QueryResult {
  columns: string[];
  rows: Record<string, unknown>[];
}

export interface ExpenseFormData {
  expense_date: string;
  account_id: number;
  expense_category: string;
  expense_item: string;
  currency_id: number;
  amount_original: string;
  description: string;
}

export interface TransactionFormData {
  transaction_date: string;
  posting_date: string;
  account_id: number;
  currency_id: number;
  amount_original: string;
  description: string;
  source_system: string;
}

export interface SalesFunnelRow {
  year: number;
  month: number;
  pipeline: string;
  stage: string;
  status: string;
  deals_count: number;
  amount_rub: number;
  won_amount: number;
  lost_amount: number;
}

export interface ManagerKpiRow {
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
}

export interface PnlWaterfallItem {
  label: string;
  value: number;
  is_total: boolean;
  is_negative: boolean;
}

export interface BudgetVsActualRow {
  year: number;
  month: number;
  account_id: number;
  account_code: string;
  account_name: string;
  account_type: string;
  actual_amount_rub: number;
  budget_amount_rub: number;
  variance_amount_rub: number;
  variance_pct: number | null;
}
