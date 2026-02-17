"use client";

import { useEffect, useMemo, useState } from "react";
import { CloudRain, ThermometerSun, Wind } from "lucide-react";
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const CITIES = {
  London: { lat: 51.5072, lon: -0.1276 },
  Tokyo: { lat: 35.6764, lon: 139.65 },
  "New York": { lat: 40.7128, lon: -74.006 },
  Bengaluru: { lat: 12.9716, lon: 77.5946 },
};

type CityName = keyof typeof CITIES;

interface WeatherPoint {
  time: string;
  temperature: number;
  humidity: number;
  precipitation: number;
  wind: number;
}

export function WeatherDashboard() {
  const [city, setCity] = useState<CityName>("London");
  const [rows, setRows] = useState<WeatherPoint[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const { lat, lon } = CITIES[city];
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,wind_speed_10m&forecast_days=1`;
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("Weather API failure");
        const json = await response.json();
        const next = json.hourly.time.slice(0, 24).map((t: string, i: number) => ({
          time: new Date(t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          temperature: json.hourly.temperature_2m[i],
          humidity: json.hourly.relative_humidity_2m[i],
          precipitation: json.hourly.precipitation_probability[i],
          wind: json.hourly.wind_speed_10m[i],
        }));
        setRows(next);
        setError(null);
      } catch {
        setError("Unable to fetch weather data right now.");
      }
    };
    load();
    return () => controller.abort();
  }, [city]);

  const latest = rows[0];
  const avgTemp = useMemo(
    () => (rows.length ? rows.reduce((s, r) => s + r.temperature, 0) / rows.length : 0),
    [rows]
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-end">
        <Select value={city} onValueChange={(v) => setCity(v as CityName)}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.keys(CITIES).map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {error ? <div className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{error}</div> : null}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Avg Temperature</CardDescription>
            <CardTitle className="flex items-center gap-2">
              <ThermometerSun className="size-4 text-chart-1" /> {avgTemp.toFixed(1)}°C
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Humidity (latest)</CardDescription>
            <CardTitle>{latest ? `${latest.humidity}%` : "--"}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Wind Speed (latest)</CardDescription>
            <CardTitle className="flex items-center gap-2">
              <Wind className="size-4 text-chart-2" /> {latest ? `${latest.wind} km/h` : "--"}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Temperature & Humidity</CardTitle>
            <CardDescription>24-hour trend for {city}.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={rows}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted-foreground)/0.1)" />
                  <XAxis dataKey="time" tickLine={false} axisLine={false} />
                  <YAxis yAxisId="left" tickLine={false} axisLine={false} />
                  <YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Line yAxisId="left" type="monotone" dataKey="temperature" stroke="hsl(var(--chart-1))" dot={false} strokeWidth={2.5} />
                  <Line yAxisId="right" type="monotone" dataKey="humidity" stroke="hsl(var(--chart-2))" dot={false} strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Precipitation Probability</CardTitle>
            <CardDescription>Chance of rain through the day.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={rows}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted-foreground)/0.1)" />
                  <XAxis dataKey="time" tickLine={false} axisLine={false} />
                  <YAxis tickFormatter={(v) => `${v}%`} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="precipitation" stroke="hsl(var(--chart-3))" fill="hsl(var(--chart-3)/0.35)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-3 inline-flex items-center gap-2 text-xs text-muted-foreground">
              <CloudRain className="size-4" /> Data source: Open-Meteo public API.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
