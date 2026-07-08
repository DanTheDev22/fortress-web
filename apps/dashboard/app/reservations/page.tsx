import { DashboardShell } from "@/app/components/dashboard/dashboard-shell";
import { SectionCard } from "@/app/components/dashboard/section-card";
import { SimpleTable } from "@/app/components/dashboard/simple-table";
import { reservationsColumns, reservationsRows } from "@/app/lib/dashboard-data";

export default function ReservationsPage() {
  return (
    <DashboardShell title="Reservations" activeNav="reservations">
      <section className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-72 flex-1">
          <input
            type="search"
            placeholder="Search reservations..."
            className="h-10 w-full rounded-lg border border-zinc-900 bg-zinc-950 px-3 text-sm text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-zinc-700"
          />
        </label>
        <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
          Status
        </button>
        <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
          Payment
        </button>
        <button type="button" className="h-10 rounded-lg bg-amber-200 px-4 text-sm font-semibold text-zinc-900">
          + New Reservation
        </button>
        {/* TODO (Daniel): Connect reservations search, filter, and create actions. */}
      </section>

      <SectionCard
        title="Reservations List"
        subtitle="Current booking status"
      >
        <SimpleTable columns={reservationsColumns} rows={reservationsRows} />
        {/* TODO (Daniel): Implement export handling and reservation data integration. */}
      </SectionCard>
    </DashboardShell>
  );
}
