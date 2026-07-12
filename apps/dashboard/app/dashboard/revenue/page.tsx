import { DashboardShell } from "@/app/components/dashboard/dashboard-shell";
import { RevenueChart } from "@/app/components/dashboard/charts/revenue-chart";
import { SectionCard } from "@/app/components/dashboard/section-card";
import { SimpleTable } from "@/app/components/dashboard/simple-table";
import {
  revenueBreakdownColumns,
  revenueBreakdownRows,
  stats,
} from "@/app/lib/dashboard-data";

const trendClassMap = {
  up: "bg-emerald-500/10 text-emerald-400 ring-1 ring-inset ring-emerald-500/30",
  down: "bg-rose-500/10 text-rose-400 ring-1 ring-inset ring-rose-500/30",
  neutral: "bg-zinc-800 text-zinc-300 ring-1 ring-inset ring-zinc-700",
} as const;

export default function RevenuePage() {
  return (
    <DashboardShell title="Revenue" activeNav="revenue">
      <section className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-3xl font-semibold text-zinc-100">Financial Overview</h2>
          <p className="text-sm text-zinc-500">January 2024 performance metrics</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
            This Month
          </button>
          <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
            Export
          </button>
          {/* TODO (Daniel): Implement date range selection and export handling. */}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
        {stats.slice(0, 4).map((item) => (
          <article key={item.title} className="rounded-xl border border-zinc-900 bg-zinc-950 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">{item.title}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100">{item.value}</p>
            <p className={`mt-2 inline-flex rounded-md px-2 py-1 text-xs font-semibold ${trendClassMap[item.trend]}`}>
              {item.trend === "up" ? "+" : ""}
              {item.trendValue}
            </p>
          </article>
        ))}
      </section>

      <RevenueChart />

      <SectionCard title="Revenue Breakdown" subtitle="Static stream distribution for UI preview">
        <SimpleTable columns={revenueBreakdownColumns} rows={revenueBreakdownRows} />
        {/* TODO (Daniel): Integrate revenue KPIs, forecasting, and drill-down interactions. */}
      </SectionCard>
    </DashboardShell>
  );
}
