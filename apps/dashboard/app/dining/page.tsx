import { DashboardShell } from "@/app/components/dashboard/dashboard-shell";

const services = [
  { venue: "The Coastal Table", period: "Dinner", seats: "32/48 seats", availability: "33%" },
  { venue: "Pool Bar", period: "Lunch", seats: "8/24 seats", availability: "67%" },
  { venue: "The Terrace", period: "Breakfast", seats: "12/20 seats", availability: "40%" },
];

export default function DiningPage() {
  return (
    <DashboardShell title="Dining" activeNav="dining">
      <section className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-72 flex-1">
          <input
            type="search"
            placeholder="Search reservations..."
            className="h-10 w-full rounded-lg border border-zinc-900 bg-zinc-950 px-3 text-sm text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-zinc-700"
          />
        </label>
        <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
          Restaurant
        </button>
        <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
          Service
        </button>
        <button type="button" className="h-10 rounded-lg bg-amber-200 px-4 text-sm font-semibold text-zinc-900">
          + New Reservation
        </button>
        {/* TODO (Daniel): Connect dining search, filters, and reservation flow. */}
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-amber-500/50 bg-zinc-950 p-4">
          <p className="text-2xl font-semibold text-zinc-100">Breakfast</p>
          <p className="text-sm text-zinc-500">07:00 - 10:30</p>
        </article>
        <article className="rounded-xl border border-zinc-900 bg-zinc-950 p-4">
          <p className="text-2xl font-semibold text-zinc-100">Lunch</p>
          <p className="text-sm text-zinc-500">12:00 - 15:00</p>
        </article>
        <article className="rounded-xl border border-zinc-900 bg-zinc-950 p-4">
          <p className="text-2xl font-semibold text-zinc-100">Dinner</p>
          <p className="text-sm text-zinc-500">19:00 - 22:30</p>
        </article>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {services.map((item) => (
          <article key={item.venue} className="rounded-xl border border-zinc-900 bg-zinc-950 p-4">
            <h3 className="text-2xl font-semibold text-zinc-100">{item.venue}</h3>
            <p className="text-sm text-zinc-500">{item.period}</p>
            <div className="mt-4 flex items-center justify-between text-sm">
              <p className="text-zinc-500">Availability</p>
              <p className="font-semibold text-zinc-200">{item.availability}</p>
            </div>
            <div className="mt-2 h-2 rounded-full bg-black">
              <div className="h-2 rounded-full bg-amber-200" style={{ width: item.availability }} />
            </div>
            <div className="mt-4 flex items-center justify-between text-sm">
              <p className="text-zinc-400">{item.seats}</p>
              <button type="button" className="font-semibold text-zinc-300 hover:text-zinc-100">
                View
              </button>
            </div>
          </article>
        ))}
      </section>
      {/* TODO (Daniel): Implement live table availability and reservation queue logic. */}
    </DashboardShell>
  );
}
