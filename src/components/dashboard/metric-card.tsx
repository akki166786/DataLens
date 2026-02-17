import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MetricCardProps {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "neutral";
  icon?: ReactNode;
}

const trendStyle = {
  up: "text-emerald-400",
  down: "text-rose-400",
  neutral: "text-slate-400",
};

export function MetricCard({ label, value, delta, trend, icon }: MetricCardProps) {
  return (
    <Card className="border-border/60 transition-all hover:border-muted-foreground/25 hover:shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold tracking-tight">{value}</p>
        <p className={`mt-1 text-xs ${trendStyle[trend]}`}>{delta}</p>
      </CardContent>
    </Card>
  );
}
