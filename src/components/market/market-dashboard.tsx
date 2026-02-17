"use client";

import { useEffect, useMemo, useState } from "react";
import Script from "next/script";
import { AXIS_LABEL, CHART_LINE, CHART_VOLUME, LEGEND_LABEL } from "@/lib/chart-colors";
import { TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Row {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

type HighchartsGlobal = {
  chart: (renderTo: string, options: unknown) => unknown;
};

const TICKERS = ["AAPL", "MSFT", "TSLA"] as const;
type Ticker = (typeof TICKERS)[number];

export function MarketDashboard() {
  const [ticker, setTicker] = useState<Ticker>("AAPL");
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [chartsReady, setChartsReady] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch(`/api/market?ticker=${ticker}`);
        if (!response.ok) throw new Error("API failure");
        const json = await response.json();
        setRows(json.rows ?? []);
        setError(null);
      } catch {
        setError("Unable to load market data.");
      }
    };

    load();
  }, [ticker]);

  const latest = rows[rows.length - 1];
  const previous = rows[rows.length - 2] ?? latest;
  const delta = latest && previous ? latest.close - previous.close : 0;
  const pct = latest && previous ? (delta / previous.close) * 100 : 0;

  const options = useMemo(
    () => ({
      title: { text: undefined },
      chart: { backgroundColor: "transparent", height: 420 },
      xAxis: {
        categories: rows.map((r) => r.date),
        labels: { style: { color: AXIS_LABEL } },
      },
      yAxis: [
        { title: { text: "Price" }, labels: { style: { color: AXIS_LABEL } } },
        { title: { text: "Volume" }, opposite: true, labels: { style: { color: AXIS_LABEL } } },
      ],
      tooltip: { shared: true },
      legend: { itemStyle: { color: LEGEND_LABEL } },
      series: [
        {
          type: "line",
          name: `${ticker} Close`,
          data: rows.map((r) => r.close),
          color: CHART_LINE,
          lineWidth: 2.5,
          marker: { enabled: false },
        },
        {
          type: "column",
          yAxis: 1,
          name: "Volume",
          data: rows.map((r) => r.volume),
          color: CHART_VOLUME,
        },
      ],
      credits: { enabled: false },
    }),
    [rows, ticker]
  );

  useEffect(() => {
    if (!chartsReady || rows.length === 0) return;
    const lib = (window as Window & { Highcharts?: HighchartsGlobal }).Highcharts;
    if (!lib) return;
    lib.chart("market-highcharts-container", options);
  }, [chartsReady, options, rows.length]);

  return (
    <div className="space-y-4">
      <Script src="https://code.highcharts.com/highcharts.js" strategy="afterInteractive" onLoad={() => setChartsReady(true)} />
      <div className="flex items-center justify-end">
        <Select value={ticker} onValueChange={(v) => setTicker(v as Ticker)}>
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {TICKERS.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {error ? <div className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{error}</div> : null}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Latest Close</CardDescription>
            <CardTitle>${latest?.close.toFixed(2) ?? "--"}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Daily Change</CardDescription>
            <CardTitle className={delta >= 0 ? "text-emerald-400" : "text-rose-400"}>
              {delta >= 0 ? "+" : ""}
              {delta.toFixed(2)} ({pct.toFixed(2)}%)
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Latest Volume</CardDescription>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="size-4 text-chart-2" />
              {latest?.volume.toLocaleString() ?? "--"}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{ticker} Price & Volume</CardTitle>
          <CardDescription>Visualization rendered with Highcharts. Data source: Stooq daily history.</CardDescription>
        </CardHeader>
        <CardContent>
          <div id="market-highcharts-container" className="h-[420px] w-full" />
        </CardContent>
      </Card>
    </div>
  );
}
