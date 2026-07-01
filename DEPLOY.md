# Vercel Deployment Notes

## Backend

The Next.js frontend depends on a FastAPI backend. The backend is deployed
separately, for example on Render:

https://github.com/AlexanderCherepkin/bi-platform-api

See `bi_platform/DEPLOY.md` for the backend deployment steps.

## Required Vercel environment variables

Open your Vercel project → **Settings** → **Environment Variables**
(Production environment) and set:

| Variable | Example value | Purpose |
|---|---|---|
| `API_URL` | `https://bi-platform-api.onrender.com` | Server-side proxy URL to FastAPI |
| `NEXT_PUBLIC_API_URL` | `https://bi-platform-api.onrender.com` | Browser-side API URL |
| `NEXT_PUBLIC_WS_URL` | `wss://bi-platform-api.onrender.com` | WebSocket / SSE realtime URL |
| `API_USER` | `admin` | Service account for server-side SSE proxy |
| `API_PASS` | `admin123` | Service account password |

If you deployed Metabase publicly, also set:

| Variable | Example value |
|---|---|
| `NEXT_PUBLIC_METABASE_URL` | `https://your-metabase.onrender.com` |
| `NEXT_PUBLIC_METABASE_DASHBOARD_UUID` | dashboard UUID |
| `NEXT_PUBLIC_METABASE_DASHBOARD_URL` | full public dashboard URL |

## Demo credentials

- `admin` / `admin123`
- `ceo` / `ceo123`
- `cfo` / `cfo123`
- `sales_head` / `sales123`
- `manager1` / `manager123`

After changing environment variables, redeploy the latest Vercel deployment.
