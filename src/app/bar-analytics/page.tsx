import { AnalyticsChart } from "@/components/bar-analytics/analytics-chart";
import { MetricCard } from "@/components/dashboard/metric-card";
import { SectionHeader } from "@/components/dashboard/section-header";
import { ChartBarStacked, HandCoins, WalletCards } from "lucide-react";

export default function BarAnalyticsPage() {
  return (
    <div className="space-y-5">
      <SectionHeader
        title="Financial Analytics"
        description="Compare revenue, costs, and profitability by period with memoized derived metrics."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard label="Total Revenue" value="$79,300" delta="+13.2% vs previous year" trend="up" icon={<WalletCards className="size-4 text-muted-foreground" />} />
        <MetricCard label="Total Profit" value="$31,700" delta="+11.4% vs previous year" trend="up" icon={<HandCoins className="size-4 text-muted-foreground" />} />
        <MetricCard label="Avg Margin" value="39.9%" delta="Flat over last quarter" trend="neutral" icon={<ChartBarStacked className="size-4 text-muted-foreground" />} />
      </div>

      <AnalyticsChart />
    </div>
  );
}
