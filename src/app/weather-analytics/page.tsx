import { SectionHeader } from "@/components/dashboard/section-header";
import { WeatherDashboard } from "@/components/weather/weather-dashboard";

export default function WeatherAnalyticsPage() {
  return (
    <div className="space-y-5">
      <SectionHeader
        title="Weather Operations"
        description="Real-time weather telemetry from Open-Meteo for climate-sensitive decision making."
      />
      <WeatherDashboard />
    </div>
  );
}
