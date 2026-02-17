import { SectionHeader } from "@/components/dashboard/section-header";
import { MarketDashboard } from "@/components/market/market-dashboard";

export default function MarketAnalyticsPage() {
  return (
    <div className="space-y-5">
      <SectionHeader
        title="Market Intelligence"
        description="Public market feed with advanced charting powered by Highcharts."
      />
      <MarketDashboard />
    </div>
  );
}
