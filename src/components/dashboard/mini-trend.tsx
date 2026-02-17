"use client";

import { memo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AXIS_TICK, CHART_3 } from "@/lib/chart-colors";
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

const data = [
  { hour: "08", value: 320 },
  { hour: "10", value: 420 },
  { hour: "12", value: 560 },
  { hour: "14", value: 690 },
  { hour: "16", value: 640 },
  { hour: "18", value: 740 },
  { hour: "20", value: 860 },
];

export const MiniTrend = memo(function MiniTrend() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">Engagement Velocity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="hour" tickLine={false} axisLine={false} tick={{ fill: AXIS_TICK }} />
              <YAxis hide domain={["dataMin - 80", "dataMax + 80"]} />
              <Line type="monotone" dataKey="value" stroke={CHART_3} strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-3 text-xs text-emerald-400">+12.5% compared to same time yesterday</p>
      </CardContent>
    </Card>
  );
});
