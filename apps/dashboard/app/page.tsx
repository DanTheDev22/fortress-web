import { AlertsPanel } from "@/app/components/dashboard/alerts-panel";
import { OccupancyChart } from "@/app/components/dashboard/charts/occupancy-chart";
import { RevenueChart } from "@/app/components/dashboard/charts/revenue-chart";
import { DashboardShell } from "@/app/components/dashboard/dashboard-shell";
import { RecentActivity } from "@/app/components/dashboard/recent-activity";
import { StatCard } from "@/app/components/dashboard/stat-card";
import { alerts, recentActivity, stats } from "@/app/lib/dashboard-data";

export default function DashboardPage() {
  return (
    <DashboardShell title="Overview" activeNav="overview">
      <section aria-label="Key metrics" className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
        {stats.map((item) => (
          <StatCard key={item.title} item={item} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <OccupancyChart />
        <RevenueChart />
      </section>

      <section className="grid gap-6 2xl:grid-cols-[2fr_1fr]">
        <RecentActivity items={recentActivity} />
        <AlertsPanel items={alerts} />
      </section>
    </DashboardShell>
  );
}
