export interface ForecastPoint {
  forecast_date: string;
  metric_type: "inflow" | "outflow" | "net_cashflow";
  predicted_value: number;
  lower_bound: number;
  upper_bound: number;
  model_name: string;
  generated_at: string;
}
