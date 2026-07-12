import { DashboardShell } from "@/app/components/dashboard/dashboard-shell";
import { SectionCard } from "@/app/components/dashboard/section-card";

const suites = [
  { name: "The Lantern Pool Suite", type: "Premium Suite", occupancy: "Occupied", housekeeping: "Ready", rate: "€1,950" },
  { name: "Cliffside Retreat", type: "Luxury Suite", occupancy: "Reserved", housekeeping: "In Progress", rate: "€1,450" },
  { name: "Penthouse A", type: "Presidential Suite", occupancy: "Occupied", housekeeping: "Service Requested", rate: "€2,850" },
  { name: "Garden Residence", type: "Residence", occupancy: "Available", housekeeping: "Ready", rate: "€1,150" },
];

export default function SuitesPage() {
  return (
    <DashboardShell title="Suites" activeNav="suites">
      <section className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-72 flex-1">
          <input
            type="search"
            placeholder="Search suites..."
            className="h-10 w-full rounded-lg border border-zinc-900 bg-zinc-950 px-3 text-sm text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-zinc-700"
          />
        </label>
        <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
          Status
        </button>
        <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
          Type
        </button>
        <button type="button" className="h-10 rounded-lg bg-amber-200 px-4 text-sm font-semibold text-zinc-900">
          + Add Suite
        </button>
        {/* TODO (Daniel): Connect suite search, filters, and create flow. */}
      </section>

      <SectionCard title="Suite Inventory" subtitle="Visual overview of room status">
        <ul className="grid gap-4 xl:grid-cols-3">
          {suites.map((suite) => (
            <li key={suite.name} className="rounded-lg border border-zinc-900 bg-black p-4">
              <div className="mb-4 h-40 rounded-md bg-gradient-to-br from-zinc-800 to-zinc-950" />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-zinc-100">{suite.name}</h3>
                  <p className="text-sm text-zinc-500">{suite.type}</p>
                </div>
                <p className="text-2xl font-semibold text-zinc-100">{suite.rate}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                <span className="inline-flex rounded-md bg-sky-500/10 px-2 py-1 text-sky-400 ring-1 ring-inset ring-sky-500/30">
                  Occupancy: {suite.occupancy}
                </span>
                <span className="inline-flex rounded-md bg-amber-500/10 px-2 py-1 text-amber-400 ring-1 ring-inset ring-amber-500/30">
                  Housekeeping: {suite.housekeeping}
                </span>
              </div>
            </li>
          ))}
        </ul>
        {/* TODO (Daniel): Connect suite cards to live availability and housekeeping workflows. */}
      </SectionCard>
    </DashboardShell>
  );
}
