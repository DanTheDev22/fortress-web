import { DashboardShell } from "@/app/components/dashboard/dashboard-shell";
import { SectionCard } from "@/app/components/dashboard/section-card";

const requests = [
  { id: 1, guest: "Yuki Tanaka", request: "Private yacht transfer", priority: "High", time: "2 hours ago" },
  { id: 2, guest: "Sofia Chen", request: "Sunset dinner reservation", priority: "Medium", time: "3 hours ago" },
  { id: 3, guest: "Olivia Reid", request: "City gallery tour", priority: "Low", time: "5 hours ago" },
];

const experiences = [
  { id: 1, title: "Sunset Sailing", type: "Excursion", price: "€350/person", status: "Scheduled" },
  { id: 2, title: "Wine Tasting Tour", type: "Culinary", price: "€180/person", status: "Full" },
  { id: 3, title: "Private Chef Dinner", type: "Culinary", price: "€800/person", status: "Scheduled" },
];

export default function ConciergePage() {
  return (
    <DashboardShell title="Concierge" activeNav="concierge">
      <section className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-72 flex-1">
          <input
            type="search"
            placeholder="Search experiences..."
            className="h-10 w-full rounded-lg border border-zinc-900 bg-zinc-950 px-3 text-sm text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-zinc-700"
          />
        </label>
        <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
          Category
        </button>
        <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
          Status
        </button>
        <button type="button" className="h-10 rounded-lg bg-amber-200 px-4 text-sm font-semibold text-zinc-900">
          + New Experience
        </button>
        {/* TODO (Daniel): Connect concierge search, filters, and create action. */}
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-xl border border-zinc-900 bg-zinc-950 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Today&apos;s Experiences</p>
          <p className="mt-2 text-4xl font-semibold text-zinc-100">3</p>
        </article>
        <article className="rounded-xl border border-zinc-900 bg-zinc-950 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">This Week</p>
          <p className="mt-2 text-4xl font-semibold text-zinc-100">12</p>
        </article>
        <article className="rounded-xl border border-zinc-900 bg-zinc-950 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Total Bookings</p>
          <p className="mt-2 text-4xl font-semibold text-zinc-100">23</p>
        </article>
        <article className="rounded-xl border border-zinc-900 bg-zinc-950 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Revenue (MTD)</p>
          <p className="mt-2 text-4xl font-semibold text-zinc-100">€8,450</p>
        </article>
      </section>

      <section className="grid gap-6 2xl:grid-cols-2">
        <SectionCard title="Upcoming Experiences" subtitle="3 scheduled">
          <ul className="space-y-3">
            {experiences.map((item) => (
              <li key={item.id} className="rounded-lg border border-zinc-900 bg-black p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xl font-semibold text-zinc-100">{item.title}</p>
                    <p className="text-sm text-zinc-500">{item.type}</p>
                  </div>
                  <span className="inline-flex rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-400 ring-1 ring-inset ring-emerald-500/30">
                    {item.status}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-2xl font-semibold text-zinc-100">{item.price}</p>
                  <button type="button" className="text-sm font-semibold text-zinc-300 hover:text-zinc-100">
                    Manage
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Guest Requests" subtitle="Pending concierge requests">
          <ul className="space-y-3">
            {requests.map((item) => (
              <li key={item.id} className="rounded-lg border border-zinc-900 bg-black p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-2xl font-semibold text-zinc-100">{item.guest}</p>
                    <p className="text-base text-zinc-400">{item.request}</p>
                    <p className="mt-2 text-sm text-zinc-500">{item.time}</p>
                  </div>
                  <span className="inline-flex rounded-md bg-amber-500/10 px-2 py-1 text-xs font-semibold text-amber-400 ring-1 ring-inset ring-amber-500/30">
                    {item.priority}
                  </span>
                </div>
                <div className="mt-4 flex justify-end gap-4">
                  <button type="button" className="text-sm font-semibold text-zinc-300 hover:text-zinc-100">
                    Decline
                  </button>
                  <button type="button" className="rounded-lg bg-amber-200 px-3 py-1.5 text-sm font-semibold text-zinc-900">
                    Complete
                  </button>
                </div>
              </li>
            ))}
          </ul>
          {/* TODO (Daniel): Implement assignment, status transitions, and request timeline. */}
        </SectionCard>
      </section>
    </DashboardShell>
  );
}
