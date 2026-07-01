// Auto-generated from FastAPI OpenAPI schema
// Do not edit manually — regenerate with scripts/generators/openapi_to_typescript.py

export interface Body_login_auth_token_post {
  grant_type?: string | null;
  username: string;
  password: string;
  scope?: string;
  client_id?: string | null;
  client_secret?: string | null;
}

export interface Body_run_query_db_query_post {
  sql: string;
}

export interface DataInputOut {
  entry_id: number;
  template_id: number;
  submitted_by: string;
  submitted_at: string /* date-time */;
  entry_data: Record<string, unknown>;
  status: string;
  applied_at?: string /* date-time */ | null;
}

export interface DataInputSubmit {
  template_code: string;
  entry_data: Record<string, unknown>;
}

export interface ExpenseCreate {
  expense_date: string /* date */;
  account_id: number;
  department_id?: number | null;
  employee_id?: number | null;
  expense_category: string;
  expense_item: string;
  currency_id: number;
  amount_original: number | string;
  description?: string | null;
  receipt_info?: string | null;
}

export interface ExpenseOut {
  expense_id: number;
  expense_date: string /* date */;
  account_id: number;
  amount_original: string;
  amount_rub: string;
  expense_category: string;
  expense_item: string;
  is_manual_entry: boolean;
  created_at: string /* date-time */;
}

export interface HTTPValidationError {
  detail?: Array<ValidationError>;
}

export interface PnlSummary {
  year: number;
  month: number;
  revenue: string;
  cogs: string;
  gross_profit: string;
  opex: string;
  operating_profit: string;
  tax: string;
  net_profit: string;
  gross_margin_pct?: string | null;
  operating_margin_pct?: string | null;
  net_margin_pct?: string | null;
}

export interface SyncRequest {
  sources?: Array<string> | null;
  dry_run?: boolean;
}

export interface Token {
  access_token: string;
  token_type?: string;
}

export interface TransactionCreate {
  transaction_date: string /* date */;
  posting_date?: string /* date */ | null;
  account_id: number;
  counterparty_id?: number | null;
  department_id?: number | null;
  currency_id: number;
  amount_original: number | string;
  description?: string | null;
}

export interface TransactionOut {
  transaction_id: number;
  transaction_date: string /* date */;
  account_id: number;
  amount_original: string;
  amount_rub: string;
  source_system: string;
  is_manual_entry: boolean;
  created_at: string /* date-time */;
}

export interface UserCreate {
  username: string;
  email: string;
  password: string;
  full_name?: string | null;
  role?: string;
  department_id?: number | null;
}

export interface UserOut {
  user_id: number;
  username: string;
  email: string;
  full_name?: string | null;
  role: string;
  department_id?: number | null;
  is_active: boolean;
}

export interface ValidationError {
  loc: Array<number | string>;
  msg: string;
  type: string;
}

