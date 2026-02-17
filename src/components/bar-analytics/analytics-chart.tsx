"use client";

import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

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
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted-foreground)/0.1)" />
              <XAxis dataKey={view === "monthly" ? "month" : "name"} fontSize={12} tickLine={false} axisLine={false} />
              <YAxis
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value.toLocaleString()}`}
              />
              <Tooltip
                contentStyle={{ backgroundColor: "hsl(var(--background))", borderColor: "hsl(var(--border))" }}
                itemStyle={{ color: "hsl(var(--foreground))" }}
                cursor={{ fill: "hsl(var(--muted)/0.2)" }}
              />
              <Legend verticalAlign="top" height={32} />
              <Bar dataKey="revenue" name="Revenue" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} barSize={view === "monthly" ? 24 : 48} />
              <Bar dataKey="cost" name="Cost" fill="hsl(var(--chart-4))" radius={[6, 6, 0, 0]} barSize={view === "monthly" ? 24 : 48} />
              <Bar dataKey="profit" name="Profit" fill="hsl(var(--chart-2))" radius={[6, 6, 0, 0]} barSize={view === "monthly" ? 24 : 48} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
