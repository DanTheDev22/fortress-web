import type { AlertItem } from "@/app/lib/dashboard-data";

type AlertsPanelProps = {
  items: AlertItem[];
};

const badgeClassMap = {
  high: "bg-rose-500/15 text-rose-400 ring-1 ring-inset ring-rose-500/40",
  medium: "bg-amber-500/15 text-amber-400 ring-1 ring-inset ring-amber-500/40",
  low: "bg-sky-500/15 text-sky-400 ring-1 ring-inset ring-sky-500/40",
} as const;

export function AlertsPanel({ items }: AlertsPanelProps) {
  return (
    <section className="rounded-xl border border-zinc-900 bg-zinc-950">
      <header className="flex items-center justify-between border-b border-zinc-900 px-5 py-4">
        <h2 className="text-xl font-semibold text-zinc-100">Alerts & Tasks</h2>
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-rose-500 px-1.5 text-xs font-semibold text-white">
          {items.length}
        </span>
      </header>

      <ul className="space-y-3 p-4">
        {items.map((item) => (
          <li key={item.id} className="rounded-lg border border-zinc-900 bg-black p-4">
            <p className="text-base font-medium leading-6 text-zinc-100">{item.title}</p>
            <span className={`mt-3 inline-flex rounded-md px-2 py-1 text-xs font-semibold uppercase tracking-wide ${badgeClassMap[item.severity]}`}>
              {item.severity}
            </span>
          </li>
        ))}
      </ul>
      {/* TODO (Daniel): Add dismissal, assignment, and severity filtering for alerts. */}
    </section>
  );
}
