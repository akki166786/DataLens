import { Activity, DollarSign, TrendingUp, Users } from "lucide-react";
import { CategoricalSummary } from "@/components/dashboard/categorical-summary";
import { KPIAnalysis } from "@/components/dashboard/kpi-analysis";
import { MetricCard } from "@/components/dashboard/metric-card";
import { MiniTrend } from "@/components/dashboard/mini-trend";
import { SectionHeader } from "@/components/dashboard/section-header";

export default function DashboardPage() {
  return (
    <div className="space-y-5">
      <SectionHeader
        title="Executive Overview"
        description="Monitor top-line performance, growth velocity, and regional contribution in one place."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total Revenue"
          value="$128,430"
          delta="+20.1% month over month"
          trend="up"
          icon={<DollarSign className="size-4 text-muted-foreground" />}
        />
        <MetricCard
          label="Active Users"
          value="2,350"
          delta="+180 in the past 24 hours"
          trend="up"
          icon={<Users className="size-4 text-muted-foreground" />}
        />
        <MetricCard
          label="Conversion"
          value="4.82%"
          delta="+0.34% from baseline"
          trend="up"
          icon={<TrendingUp className="size-4 text-muted-foreground" />}
        />
        <MetricCard
          label="System Health"
          value="99.94%"
          delta="Stable across all regions"
          trend="neutral"
          icon={<Activity className="size-4 text-muted-foreground" />}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <KPIAnalysis />
        </div>
        <MiniTrend />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <CategoricalSummary />
        </div>
      </div>
    </div>
  );
}
