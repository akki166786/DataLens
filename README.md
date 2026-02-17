# DataLens — Data-Heavy Frontend Performance Dashboard

A frontend-only dashboard showcasing performance-aware rendering, clear state boundaries, and realistic dashboard patterns. Built with Next.js (App Router), TypeScript, React, shadcn/ui, Tailwind, and Recharts.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Purpose |
|-------|---------|
| **/** | Dashboard: 4 widgets (KPIs, mini trend, categorical summary). Mock data only. |
| **/time-series** | Real-time line chart. Live (CoinDesk BTC) or simulated mode. |
| **/bar-analytics** | Revenue vs profit. Monthly / quarterly. Raw + derived, memoized. |
| **/data-grid** | 7.5k rows, virtualization, sort, filter, search, pagination. |
| **/weather-analytics** | Real-time weather dashboard (Open-Meteo public API). |
| **/market-analytics** | Market dashboard with Highcharts + public stock data feed. |

## Why mock data?

- **Dashboard, Bar Analytics, Data Grid**: No backend. Mock data keeps the app runnable locally and isolates frontend performance (rendering, memoization, virtualization) from network variability.
- **Time Series**: Simulated mode is the primary path; live mode uses a free API (CoinDesk) for demo purposes. The app must work fully when the API fails.

## Why live data has a fallback

Free public APIs are unreliable (rate limits, downtime, CORS). If the CoinDesk fetch fails, we show an error alert, switch to simulated mode, and keep the chart updating. No unhandled rejections; the rest of the app is unaffected.

## Performance considerations

- **Dashboard**: KPICard, MiniTrend, CategoricalSummary are wrapped in `React.memo` so widget re-renders are independent. Static data → no unnecessary cross-widget updates.
- **Time Series**: Updates append incrementally; we keep a sliding window (last N points). `lastValueRef` avoids putting `data` in `generateMockData` deps, so the effect doesn’t re-run every tick. Timers are cleared on unmount and when switching mode.
- **Bar Analytics**: Raw monthly data is separate from derived (profit, margin, quarterly aggregates). `useMemo` depends only on `view`; toggling UI doesn’t recompute unrelated data.
- **Data Grid**: Custom virtualized list (scroll → visible range → render only those rows). Filter/sort/search are client-side. Search is debounced (300ms). Row keys are stable (`id`). Pagination applies to filtered/sorted data; we virtualize within the current page. No full DataGrid library.

## Architecture

- **State**: Local by default. Sidebar collapse is via shadcn `SidebarProvider`. No Redux/MobX.
- **Routing**: Next.js App Router. Each page is a separate workspace.
- **Layout**: Collapsible sidebar + main content. Shared layout wraps all pages.

## Known trade-offs

- **Data Grid**: Virtualization is custom (scroll-based visible window). Simpler than a full grid lib; sufficient for 5k–10k rows. Column resize, server-side pagination, or CSV export would require more code.
- **Time Series**: We re-render the chart when `data` changes. Recharts receives new data; we don’t redraw the whole SVG from scratch. For much higher frequency, a canvas-based or more incremental approach could be considered.
- **Bar Analytics**: All data is in memory. Fine for the current dataset; large payloads would need pagination or aggregation elsewhere.

## Tech stack

Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui, Recharts, and Highcharts (CDN). No auth, backend, or database.
