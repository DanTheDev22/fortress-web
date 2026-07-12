import { DashboardShell } from "@/app/components/dashboard/dashboard-shell";
import { SectionCard } from "@/app/components/dashboard/section-card";

const settingsSections = [
  { title: "Property Information", description: "Name, address, contact details" },
  { title: "Branding", description: "Logo, colors, theme settings" },
  { title: "Amenities", description: "Property amenities and features" },
];

export default function SettingsPage() {
  return (
    <DashboardShell title="Settings" activeNav="settings">
      <section className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <aside className="rounded-xl border border-zinc-900 bg-zinc-950 p-3">
          <ul className="space-y-1.5">
            <li>
              <button
                type="button"
                className="flex w-full items-center rounded-lg bg-amber-500/10 px-3 py-2.5 text-left text-sm font-semibold text-amber-200 ring-1 ring-inset ring-amber-500/30"
              >
                Property
              </button>
            </li>
            <li>
              <button type="button" className="flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm font-medium text-zinc-400 hover:bg-black hover:text-zinc-100">
                Users & Permissions
              </button>
            </li>
            <li>
              <button type="button" className="flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm font-medium text-zinc-400 hover:bg-black hover:text-zinc-100">
                Notifications
              </button>
            </li>
            <li>
              <button type="button" className="flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm font-medium text-zinc-400 hover:bg-black hover:text-zinc-100">
                Integrations
              </button>
            </li>
            <li>
              <button type="button" className="flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm font-medium text-zinc-400 hover:bg-black hover:text-zinc-100">
                Billing
              </button>
            </li>
            <li>
              <button type="button" className="flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm font-medium text-zinc-400 hover:bg-black hover:text-zinc-100">
                Security
              </button>
            </li>
          </ul>
          {/* TODO (Daniel): Implement settings section switching. */}
        </aside>

        <div className="space-y-5">
          <header>
            <h2 className="text-2xl font-semibold text-zinc-100">Property</h2>
            <p className="text-sm text-zinc-500">Manage property details and branding</p>
          </header>

          <div className="space-y-3">
            {settingsSections.map((item) => (
              <button
                key={item.title}
                type="button"
                className="flex w-full items-center justify-between rounded-xl border border-zinc-900 bg-zinc-950 px-4 py-4 text-left hover:border-zinc-800"
              >
                <span>
                  <span className="block text-lg font-semibold text-zinc-100">{item.title}</span>
                  <span className="text-sm text-zinc-500">{item.description}</span>
                </span>
                <span className="text-zinc-500">›</span>
              </button>
            ))}
          </div>

          <SectionCard title="Property Details">
            <form className="grid gap-4 md:grid-cols-2">
              <label className="text-sm">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-500">Property Name</span>
                <input className="h-10 w-full rounded-lg border border-zinc-900 bg-black px-3 text-zinc-100 outline-none focus:border-zinc-700" defaultValue="Mallorca Fortress" />
              </label>
              <label className="text-sm">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-500">Property Type</span>
                <input className="h-10 w-full rounded-lg border border-zinc-900 bg-black px-3 text-zinc-100 outline-none focus:border-zinc-700" defaultValue="Luxury Resort" />
              </label>
              <label className="text-sm">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-500">Email</span>
                <input className="h-10 w-full rounded-lg border border-zinc-900 bg-black px-3 text-zinc-100 outline-none focus:border-zinc-700" defaultValue="reservations@mallorcafortress.com" />
              </label>
              <label className="text-sm">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-500">Phone</span>
                <input className="h-10 w-full rounded-lg border border-zinc-900 bg-black px-3 text-zinc-100 outline-none focus:border-zinc-700" defaultValue="+34 971 000 000" />
              </label>
              <label className="text-sm md:col-span-2">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-500">Address</span>
                <textarea className="min-h-24 w-full rounded-lg border border-zinc-900 bg-black px-3 py-2 text-zinc-100 outline-none focus:border-zinc-700" defaultValue="Carrer de la Fortalesa, 107001 Palma de Mallorca, Spain" />
              </label>
            </form>
            {/* TODO (Daniel): Connect settings form fields to save and validation flows. */}
          </SectionCard>
        </div>
      </section>
    </DashboardShell>
  );
}
