"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { period: "Mon", revenue: 9800, sessions: 3400 },
  { period: "Tue", revenue: 12100, sessions: 4300 },
  { period: "Wed", revenue: 11300, sessions: 3900 },
  { period: "Thu", revenue: 14800, sessions: 5100 },
  { period: "Fri", revenue: 16200, sessions: 5400 },
  { period: "Sat", revenue: 14300, sessions: 4700 },
  { period: "Sun", revenue: 17500, sessions: 5900 },
];

export function KPIAnalysis() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Revenue and Engagement Trend</CardTitle>
        <CardDescription>7-day blended view for executive monitoring.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.08} />
                </linearGradient>
                <linearGradient id="ses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="hsl(var(--muted-foreground)/0.15)" />
              <XAxis dataKey="period" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}
              />
              <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" fill="url(#rev)" strokeWidth={2} />
              <Area type="monotone" dataKey="sessions" stroke="hsl(var(--chart-2))" fill="url(#ses)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
