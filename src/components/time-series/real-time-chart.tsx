"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { AXIS_TICK, CHART_1, GRID_STROKE, TOOLTIP_BG, TOOLTIP_BORDER, TOOLTIP_TEXT } from "@/lib/chart-colors";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface DataPoint {
  time: string;
  value: number;
}

const MAX_POINTS = 28;
const INITIAL_VALUE = 50000;

export function RealTimeChart() {
  const [data, setData] = useState<DataPoint[]>([]);
  const [isLive, setIsLive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastValueRef = useRef(INITIAL_VALUE);

  const fetchLiveData = useCallback(async () => {
    try {
      const response = await fetch("https://api.coindesk.com/v1/bpi/currentprice.json");
      if (!response.ok) throw new Error("API failure");
      const json = await response.json();
      const value = json.bpi.USD.rate_float;
      const time = new Date().toLocaleTimeString();
      lastValueRef.current = value;

      setData((prev) => [...prev, { time, value }].slice(-MAX_POINTS));
      setError(null);
    } catch (err) {
      console.error("Live data fetch failed", err);
      setError("Failed to fetch live data. Falling back to simulated mode.");
      setIsLive(false);
    }
  }, []);

  const generateMockData = useCallback(() => {
    const time = new Date().toLocaleTimeString();
    const randomChange = (Math.random() - 0.5) * 200;
    const value = lastValueRef.current + randomChange;
    lastValueRef.current = value;
    setData((prev) => [...prev, { time, value }].slice(-MAX_POINTS));
  }, []);

  const isLiveRef = useRef(isLive);
  isLiveRef.current = isLive;
  const fetchRef = useRef(fetchLiveData);
  fetchRef.current = fetchLiveData;
  const mockRef = useRef(generateMockData);
  mockRef.current = generateMockData;

  useEffect(() => {
    const update = () => {
      if (isLiveRef.current) fetchRef.current();
      else mockRef.current();
    };

    const id = setTimeout(update, 0);
    const intervalId = setInterval(update, 3000);

    return () => {
      clearTimeout(id);
      clearInterval(intervalId);
    };
  }, [isLive]);

  const latest = data[data.length - 1]?.value ?? INITIAL_VALUE;
  const previous = data[data.length - 2]?.value ?? latest;
  const delta = latest - previous;
  const deltaPct = previous === 0 ? 0 : (delta / previous) * 100;

  const tone = useMemo(
    () => (delta > 0 ? "text-emerald-400" : delta < 0 ? "text-rose-400" : "text-slate-400"),
    [delta]
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Current Value</CardDescription>
            <CardTitle>${latest.toLocaleString(undefined, { maximumFractionDigits: 2 })}</CardTitle>
          </CardHeader>
          <CardContent className={`text-sm ${tone}`}>
            {delta >= 0 ? "+" : ""}
            {delta.toFixed(2)} ({deltaPct.toFixed(2)}%)
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Mode</CardDescription>
            <CardTitle>{isLive ? "Live BTC Feed" : "Simulated Stream"}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">Refresh interval: every 3 seconds.</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Controls</CardDescription>
            <CardTitle className="text-base">Switch data source</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Switch id="mode-toggle" checked={isLive} onCheckedChange={setIsLive} />
              <Label htmlFor="mode-toggle" className="text-sm">
                {isLive ? "Live BTC Price (USD)" : "Simulated Data"}
              </Label>
              {isLive && <RefreshCw className="size-4 animate-spin text-muted-foreground" />}
            </div>
          </CardContent>
        </Card>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Performance Stream</CardTitle>
          <CardDescription>
            {isLive ? "Fetching real-time BTC/USD from CoinDesk API" : "Generating local simulated data points"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[420px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={GRID_STROKE} />
                <XAxis dataKey="time" fontSize={12} tickLine={false} axisLine={false} tick={{ fill: AXIS_TICK }} stroke={AXIS_TICK} />
                <YAxis
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  domain={["auto", "auto"]}
                  tick={{ fill: AXIS_TICK }}
                  stroke={AXIS_TICK}
                  tickFormatter={(value) => `$${value.toLocaleString()}`}
                />
                <Tooltip
                  contentStyle={{ backgroundColor: TOOLTIP_BG, borderColor: TOOLTIP_BORDER, color: TOOLTIP_TEXT }}
                  itemStyle={{ color: TOOLTIP_TEXT }}
                  labelStyle={{ color: TOOLTIP_TEXT }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={CHART_1}
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: CHART_1 }}
                  activeDot={{ r: 5, fill: CHART_1, stroke: CHART_1 }}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
