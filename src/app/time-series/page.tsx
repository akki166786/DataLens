import { RealTimeChart } from "@/components/time-series/real-time-chart";
import { SectionHeader } from "@/components/dashboard/section-header";

export default function TimeSeriesPage() {
  return (
    <div className="space-y-5">
      <SectionHeader
        title="Real-Time Stream"
        description="Live and simulated telemetry with resilient fallback and controlled updates."
      />
      <RealTimeChart />
    </div>
  );
}
