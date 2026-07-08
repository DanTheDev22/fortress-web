import { DashboardShell } from "@/app/components/dashboard/dashboard-shell";
import { guestsRows } from "@/app/lib/dashboard-data";

export default function GuestsPage() {
  return (
    <DashboardShell title="Guests" activeNav="guests">
      <section className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-72 flex-1">
          <input
            type="search"
            placeholder="Search guests..."
            className="h-10 w-full rounded-lg border border-zinc-900 bg-zinc-950 px-3 text-sm text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-zinc-700"
          />
        </label>
        <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
          Tier
        </button>
        <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
          Country
        </button>
        <button type="button" className="h-10 rounded-lg bg-amber-200 px-4 text-sm font-semibold text-zinc-900">
          + Add Guest
        </button>
        {/* TODO (Daniel): Connect guests search, filters, and add flow. */}
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {guestsRows.map((guest) => {
          const initials = guest.values.name
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

          return (
            <article key={guest.id} className="rounded-xl border border-zinc-900 bg-zinc-950 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black text-sm font-semibold text-zinc-200">
                    {initials}
                  </span>
                  <div>
                    <h2 className="text-xl font-semibold text-zinc-100">{guest.values.name}</h2>
                    <p className="text-sm text-zinc-500">{guest.values.notes}</p>
                  </div>
                </div>
                <span className="inline-flex rounded-md border border-zinc-700 px-2 py-1 text-xs font-semibold text-zinc-300">
                  {guest.values.segment}
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-zinc-500">Total Stays</dt>
                  <dd className="text-lg font-semibold text-zinc-100">{guest.values.stays}</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Last Visit</dt>
                  <dd className="text-lg font-semibold text-zinc-100">{guest.values.lastVisit}</dd>
                </div>
              </dl>
            </article>
          );
        })}
      </section>
    </DashboardShell>
  );
}
