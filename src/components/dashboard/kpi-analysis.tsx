"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AXIS_TICK, CHART_1, CHART_2, GRID_STROKE, TOOLTIP_BG, TOOLTIP_BORDER, TOOLTIP_TEXT } from "@/lib/chart-colors";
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
                  <stop offset="5%" stopColor={CHART_1} stopOpacity={0.6} />
                  <stop offset="95%" stopColor={CHART_1} stopOpacity={0.08} />
                </linearGradient>
                <linearGradient id="ses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_2} stopOpacity={0.45} />
                  <stop offset="95%" stopColor={CHART_2} stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke={GRID_STROKE} />
              <XAxis dataKey="period" tickLine={false} axisLine={false} tick={{ fill: AXIS_TICK }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: AXIS_TICK }} />
              <Tooltip
                contentStyle={{ backgroundColor: TOOLTIP_BG, borderColor: TOOLTIP_BORDER, color: TOOLTIP_TEXT }}
                itemStyle={{ color: TOOLTIP_TEXT }}
                labelStyle={{ color: TOOLTIP_TEXT }}
              />
              <Area type="monotone" dataKey="revenue" stroke={CHART_1} fill="url(#rev)" strokeWidth={2} />
              <Area type="monotone" dataKey="sessions" stroke={CHART_2} fill="url(#ses)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
