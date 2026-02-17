"use client";

import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AXIS_TICK, BAR_COST, BAR_PROFIT, BAR_REVENUE, GRID_STROKE, LEGEND_LABEL, TOOLTIP_BG, TOOLTIP_BORDER, TOOLTIP_TEXT } from "@/lib/chart-colors";

const RAW_MONTHLY_DATA = [
  { month: "Jan", revenue: 4500, cost: 3000 },
  { month: "Feb", revenue: 5200, cost: 3200 },
  { month: "Mar", revenue: 4800, cost: 3100 },
  { month: "Apr", revenue: 6100, cost: 3800 },
  { month: "May", revenue: 5500, cost: 3500 },
  { month: "Jun", revenue: 6700, cost: 4200 },
  { month: "Jul", revenue: 7200, cost: 4500 },
  { month: "Aug", revenue: 6800, cost: 4300 },
  { month: "Sep", revenue: 7500, cost: 4800 },
  { month: "Oct", revenue: 8200, cost: 5100 },
  { month: "Nov", revenue: 7800, cost: 4900 },
  { month: "Dec", revenue: 9000, cost: 5500 },
];

export function AnalyticsChart() {
  const [view, setView] = useState<"monthly" | "quarterly">("monthly");

  const processedData = useMemo(() => {
    if (view === "monthly") {
      return RAW_MONTHLY_DATA.map((item) => ({
        ...item,
        profit: item.revenue - item.cost,
        margin: Number((((item.revenue - item.cost) / item.revenue) * 100).toFixed(1)),
      }));
    }

    const quarters = [
      { name: "Q1", revenue: 0, cost: 0 },
      { name: "Q2", revenue: 0, cost: 0 },
      { name: "Q3", revenue: 0, cost: 0 },
      { name: "Q4", revenue: 0, cost: 0 },
    ];

    RAW_MONTHLY_DATA.forEach((item, index) => {
      const qIndex = Math.floor(index / 3);
      quarters[qIndex].revenue += item.revenue;
      quarters[qIndex].cost += item.cost;
    });

    return quarters.map((q) => ({
      ...q,
      profit: q.revenue - q.cost,
      margin: Number((((q.revenue - q.cost) / q.revenue) * 100).toFixed(1)),
    }));
  }, [view]);

  return (
    <Card>
      <CardHeader className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <CardTitle>Financial Performance</CardTitle>
          <CardDescription>Revenue and profit comparison with period-level aggregation.</CardDescription>
        </div>
        <Tabs value={view} onValueChange={(v) => setView(v as "monthly" | "quarterly")}>
          <TabsList>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="quarterly">Quarterly</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent>
        <div className="h-[460px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={processedData} margin={{ top: 12, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={GRID_STROKE} />
              <XAxis dataKey={view === "monthly" ? "month" : "name"} fontSize={12} tickLine={false} axisLine={false} tick={{ fill: AXIS_TICK }} />
              <YAxis
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tick={{ fill: AXIS_TICK }}
                tickFormatter={(value) => `$${value.toLocaleString()}`}
              />
              <Tooltip
                contentStyle={{ backgroundColor: TOOLTIP_BG, borderColor: TOOLTIP_BORDER, color: TOOLTIP_TEXT }}
                itemStyle={{ color: TOOLTIP_TEXT }}
                labelStyle={{ color: TOOLTIP_TEXT }}
                cursor={{ fill: "rgba(148, 163, 184, 0.12)" }}
              />
              <Legend verticalAlign="top" height={32} wrapperStyle={{ color: LEGEND_LABEL }} />
              <Bar dataKey="revenue" name="Revenue" fill={BAR_REVENUE} radius={[6, 6, 0, 0]} barSize={view === "monthly" ? 24 : 48} />
              <Bar dataKey="cost" name="Cost" fill={BAR_COST} radius={[6, 6, 0, 0]} barSize={view === "monthly" ? 24 : 48} />
              <Bar dataKey="profit" name="Profit" fill={BAR_PROFIT} radius={[6, 6, 0, 0]} barSize={view === "monthly" ? 24 : 48} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
