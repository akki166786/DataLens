"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";

// Raw data - separate from derived state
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

  // Derived data - memoized
  const processedData = useMemo(() => {
    if (view === "monthly") {
      return RAW_MONTHLY_DATA.map(item => ({
        ...item,
        profit: item.revenue - item.cost,
        margin: (((item.revenue - item.cost) / item.revenue) * 100).toFixed(1)
      }));
    }

    // Aggregate into quarters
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

    return quarters.map(q => ({
      ...q,
      profit: q.revenue - q.cost,
      margin: (((q.revenue - q.cost) / q.revenue) * 100).toFixed(1)
    }));
  }, [view]);

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-col items-start justify-between space-y-4 md:flex-row md:items-center md:space-y-0">
        <div>
          <CardTitle>Financial Performance</CardTitle>
          <CardDescription>
            Comparing revenue and profit across different time periods.
          </CardDescription>
        </div>
        <Tabs value={view} onValueChange={(v) => setView(v as "monthly" | "quarterly")}>
          <TabsList>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="quarterly">Quarterly</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent>
        <div className="h-[450px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={processedData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted-foreground)/0.1)" />
              <XAxis 
                dataKey={view === "monthly" ? "month" : "name"} 
                fontSize={12}
                tickLine={false}
                axisLine={false}
                stroke="hsl(var(--muted-foreground))"
              />
              <YAxis 
                fontSize={12}
                tickLine={false}
                axisLine={false}
                stroke="hsl(var(--muted-foreground))"
                tickFormatter={(value) => `$${value.toLocaleString()}`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: "hsl(var(--background))", borderColor: "hsl(var(--border))" }}
                itemStyle={{ color: "hsl(var(--foreground))" }}
                cursor={{ fill: "hsl(var(--muted)/0.2)" }}
              />
              <Legend verticalAlign="top" height={36}/>
              <Bar 
                dataKey="revenue" 
                name="Revenue" 
                fill="hsl(var(--primary))" 
                radius={[4, 4, 0, 0]} 
                barSize={view === "monthly" ? 30 : 60}
              />
              <Bar 
                dataKey="profit" 
                name="Profit" 
                fill="hsl(var(--chart-2, #2eb88a))" 
                radius={[4, 4, 0, 0]} 
                barSize={view === "monthly" ? 30 : 60}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
