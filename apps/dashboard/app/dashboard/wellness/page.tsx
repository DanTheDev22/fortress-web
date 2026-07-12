import { DashboardShell } from "@/app/components/dashboard/dashboard-shell";
import { SectionCard } from "@/app/components/dashboard/section-card";

const classes = [
  { session: "Deep Tissue Massage", guest: "Sofia Chen", instructor: "Maria Santos", duration: "90 min", price: "€220", status: "Confirmed" },
  { session: "Aromatherapy Session", guest: "Marcus Weber", instructor: "Carlos Ruiz", duration: "60 min", price: "€150", status: "Confirmed" },
  { session: "Couples Massage", guest: "James & Elena Hartwell", instructor: "Maria Santos", duration: "120 min", price: "€450", status: "Confirmed" },
  { session: "Facial Treatment", guest: "Sofia Chen", instructor: "Ana Moreno", duration: "75 min", price: "€180", status: "Pending" },
];

export default function WellnessPage() {
  return (
    <DashboardShell title="Wellness" activeNav="wellness">
      <section className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-72 flex-1">
          <input
            type="search"
            placeholder="Search bookings..."
            className="h-10 w-full rounded-lg border border-zinc-900 bg-zinc-950 px-3 text-sm text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-zinc-700"
          />
        </label>
        <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
          Treatment
        </button>
        <button type="button" className="h-10 rounded-lg border border-zinc-900 bg-zinc-950 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-700">
          Therapist
        </button>
        <button type="button" className="h-10 rounded-lg bg-amber-200 px-4 text-sm font-semibold text-zinc-900">
          + New Booking
        </button>
        {/* TODO (Daniel): Connect wellness search, filters, and booking actions. */}
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-xl border border-zinc-900 bg-zinc-950 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Today&apos;s Appointments</p>
          <p className="mt-2 text-4xl font-semibold text-zinc-100">4</p>
        </article>
        <article className="rounded-xl border border-zinc-900 bg-zinc-950 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Available Slots</p>
          <p className="mt-2 text-4xl font-semibold text-zinc-100">8</p>
        </article>
        <article className="rounded-xl border border-zinc-900 bg-zinc-950 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Utilization</p>
          <p className="mt-2 text-4xl font-semibold text-zinc-100">72%</p>
        </article>
        <article className="rounded-xl border border-zinc-900 bg-zinc-950 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Revenue (MTD)</p>
          <p className="mt-2 text-4xl font-semibold text-zinc-100">€12,840</p>
        </article>
      </section>

      <section className="grid gap-6 2xl:grid-cols-[2fr_1fr]">
        <SectionCard title="Today&apos;s Schedule" subtitle="Upcoming appointments">
          <ul className="space-y-3">
            {classes.map((item, index) => (
              <li key={item.session} className="rounded-lg border border-zinc-900 bg-black p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-4">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-md bg-zinc-950 text-center text-xs font-semibold text-amber-200">
                      {(index + 9).toString().padStart(2, "0")}
                      <br />
                      00
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-zinc-100">{item.session}</p>
                      <p className="text-base text-zinc-400">{item.guest}</p>
                      <p className="mt-1 text-sm text-zinc-500">
                        {item.instructor} · {item.duration} · <span className="font-semibold text-zinc-200">{item.price}</span>
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-400 ring-1 ring-inset ring-emerald-500/30">
                      {item.status}
                    </span>
                    <button type="button" className="mt-4 block text-sm font-semibold text-zinc-300 hover:text-zinc-100">
                      Details
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Therapists" subtitle="Staff availability">
          <ul className="space-y-3">
            <li className="flex items-center justify-between rounded-lg border border-zinc-900 bg-black p-3">
              <p className="font-semibold text-zinc-100">Maria Santos</p>
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </li>
            <li className="flex items-center justify-between rounded-lg border border-zinc-900 bg-black p-3">
              <p className="font-semibold text-zinc-100">Carlos Ruiz</p>
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </li>
            <li className="flex items-center justify-between rounded-lg border border-zinc-900 bg-black p-3">
              <p className="font-semibold text-zinc-100">Ana Moreno</p>
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-zinc-500" />
            </li>
          </ul>
        </SectionCard>
      </section>
    </DashboardShell>
  );
}
