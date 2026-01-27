import { AnalyticsChart } from "@/components/bar-analytics/analytics-chart";

export default function BarAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Bar Analytics</h2>
        <p className="text-muted-foreground">
          Comparative analysis and derived data visualization.
        </p>
      </div>

      <AnalyticsChart />
    </div>
  );
}
