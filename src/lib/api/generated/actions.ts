'use server';

// Auto-generated from FastAPI OpenAPI schema
// Do not edit manually — regenerate with scripts/generators/openapi_to_typescript.py

import { revalidatePath } from 'next/cache';
import { apiFetch } from '@/lib/api';
import type {
  Body_login_auth_token_post,
  Body_run_query_db_query_post,
  DataInputOut,
  DataInputSubmit,
  ExpenseCreate,
  ExpenseOut,
  HTTPValidationError,
  PnlSummary,
  SyncRequest,
  Token,
  TransactionCreate,
  TransactionOut,
  UserCreate,
  UserOut,
  ValidationError,
} from './types';

export async function post_auth_token(payload: Body_login_auth_token_post): Promise<any> {
  const res = await apiFetch(`/auth/token`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  revalidatePath('/');
  return res;
}

export async function post_auth_register(payload: UserCreate): Promise<any> {
  const res = await apiFetch(`/auth/register`, {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: { 'Content-Type': 'application/json' },
  });
  revalidatePath('/');
  return res;
}

export async function post_input_expenses(payload: ExpenseCreate): Promise<any> {
  const res = await apiFetch(`/input/expenses`, {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: { 'Content-Type': 'application/json' },
  });
  revalidatePath('/');
  return res;
}

export async function post_input_transactions(payload: TransactionCreate): Promise<any> {
  const res = await apiFetch(`/input/transactions`, {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: { 'Content-Type': 'application/json' },
  });
  revalidatePath('/');
  return res;
}

export async function post_input_submit(payload: DataInputSubmit): Promise<any> {
  const res = await apiFetch(`/input/submit`, {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: { 'Content-Type': 'application/json' },
  });
  revalidatePath('/');
  return res;
}

export async function get_input_entries(): Promise<any> {
  const res = await apiFetch(`/input/entries`, {
    method: 'GET',
  });
  revalidatePath('/');
  return res;
}

export async function get_metrics_pnl(): Promise<any> {
  const res = await apiFetch(`/metrics/pnl`, {
    method: 'GET',
  });
  revalidatePath('/');
  return res;
}

export async function get_metrics_cashflow(): Promise<any> {
  const res = await apiFetch(`/metrics/cashflow`, {
    method: 'GET',
  });
  revalidatePath('/');
  return res;
}

export async function get_metrics_sales_funnel(): Promise<any> {
  const res = await apiFetch(`/metrics/sales-funnel`, {
    method: 'GET',
  });
  revalidatePath('/');
  return res;
}

export async function get_metrics_kpi_managers(): Promise<any> {
  const res = await apiFetch(`/metrics/kpi/managers`, {
    method: 'GET',
  });
  revalidatePath('/');
  return res;
}

export async function get_admin_users(): Promise<any> {
  const res = await apiFetch(`/admin/users`, {
    method: 'GET',
  });
  revalidatePath('/');
  return res;
}

export async function post_admin_users_user_id_activate(user_id: string | number): Promise<any> {
  const res = await apiFetch(`/admin/users/${user_id}/activate`, {
    method: 'POST',
  });
  revalidatePath('/');
  return res;
}

export async function post_admin_users_user_id_deactivate(user_id: string | number): Promise<any> {
  const res = await apiFetch(`/admin/users/${user_id}/deactivate`, {
    method: 'POST',
  });
  revalidatePath('/');
  return res;
}

export async function post_admin_entries_entry_id_approve(entry_id: string | number): Promise<any> {
  const res = await apiFetch(`/admin/entries/${entry_id}/approve`, {
    method: 'POST',
  });
  revalidatePath('/');
  return res;
}

export async function post_admin_entries_entry_id_reject(entry_id: string | number): Promise<any> {
  const res = await apiFetch(`/admin/entries/${entry_id}/reject`, {
    method: 'POST',
  });
  revalidatePath('/');
  return res;
}

export async function get_db_tables(): Promise<any> {
  const res = await apiFetch(`/db/tables`, {
    method: 'GET',
  });
  revalidatePath('/');
  return res;
}

export async function post_db_query(payload: Body_run_query_db_query_post): Promise<any> {
  const res = await apiFetch(`/db/query`, {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: { 'Content-Type': 'application/json' },
  });
  revalidatePath('/');
  return res;
}

export async function post_etl_sync(payload: SyncRequest): Promise<any> {
  const res = await apiFetch(`/etl/sync`, {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: { 'Content-Type': 'application/json' },
  });
  revalidatePath('/');
  return res;
}

export async function get_etl_status(): Promise<any> {
  const res = await apiFetch(`/etl/status`, {
    method: 'GET',
  });
  revalidatePath('/');
  return res;
}

export async function post_etl_scheduler_start(): Promise<any> {
  const res = await apiFetch(`/etl/scheduler/start`, {
    method: 'POST',
  });
  revalidatePath('/');
  return res;
}

export async function post_etl_scheduler_stop(): Promise<any> {
  const res = await apiFetch(`/etl/scheduler/stop`, {
    method: 'POST',
  });
  revalidatePath('/');
  return res;
}

export async function get_health(): Promise<any> {
  const res = await apiFetch(`/health`, {
    method: 'GET',
  });
  revalidatePath('/');
  return res;
}
