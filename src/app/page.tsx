import { KPICard } from "@/components/dashboard/kpi-card";
import { MiniTrend } from "@/components/dashboard/mini-trend";
import { CategoricalSummary } from "@/components/dashboard/categorical-summary";
import { DollarSign, Users } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Dashboard Overview</h2>
        <p className="text-muted-foreground">
          A high-level view of your platform performance.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Revenue"
          value="$128,430"
          description="+20.1% from last month"
          icon={<DollarSign className="size-4 text-muted-foreground" />}
        />
        <KPICard
          title="Active Users"
          value="2,350"
          description="+180 since yesterday"
          icon={<Users className="size-4 text-muted-foreground" />}
        />
        <MiniTrend />
        <CategoricalSummary />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Placeholder for more detailed view if needed, but the requirements asked for 4 widgets */}
      </div>
    </div>
  );
}
