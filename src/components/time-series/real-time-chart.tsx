"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface DataPoint {
  time: string;
  value: number;
}

const MAX_POINTS = 20;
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

      setData((prev) => {
        const newData = [...prev, { time, value }];
        return newData.slice(-MAX_POINTS);
      });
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

    setData((prev) => {
      const newData = [...prev, { time, value }];
      return newData.slice(-MAX_POINTS);
    });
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

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Switch
          id="mode-toggle"
          checked={isLive}
          onCheckedChange={setIsLive}
        />
        <Label htmlFor="mode-toggle">
          {isLive ? "Live BTC Price (USD)" : "Simulated Data"}
        </Label>
        {isLive && <RefreshCw className="size-4 animate-spin text-muted-foreground" />}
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
            {isLive 
              ? "Fetching real-time BTC/USD from CoinDesk API" 
              : "Generating local simulated data points every 3s"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted-foreground)/0.1)" />
                <XAxis 
                  dataKey="time" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  stroke="hsl(var(--muted-foreground))"
                />
                <YAxis 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  domain={['auto', 'auto']}
                  stroke="hsl(var(--muted-foreground))"
                  tickFormatter={(value) => `$${value.toLocaleString()}`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: "hsl(var(--background))", borderColor: "hsl(var(--border))" }}
                  itemStyle={{ color: "hsl(var(--foreground))" }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "hsl(var(--primary))" }}
                  activeDot={{ r: 6 }}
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
