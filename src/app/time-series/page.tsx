import { RealTimeChart } from "@/components/time-series/real-time-chart";

export default function TimeSeriesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Time Series Analytics</h2>
        <p className="text-muted-foreground">
          Real-time data streaming and incremental rendering demonstration.
        </p>
      </div>

      <RealTimeChart />
    </div>
  );
}
