import { ArrowRightIcon } from "@/app/components/dashboard/icons";
import type { ActivityItem } from "@/app/lib/dashboard-data";

type RecentActivityProps = {
  items: ActivityItem[];
};

const statusClassMap = {
  success: "border-emerald-500/40 bg-emerald-500/10 text-emerald-400",
  warning: "border-amber-500/40 bg-amber-500/10 text-amber-400",
  pending: "border-sky-500/40 bg-sky-500/10 text-sky-400",
} as const;

export function RecentActivity({ items }: RecentActivityProps) {
  return (
    <section className="rounded-xl border border-zinc-900 bg-zinc-950">
      <header className="flex items-center justify-between border-b border-zinc-900 px-5 py-4">
        <h2 className="text-xl font-semibold text-zinc-100">Recent Activity</h2>
        <button type="button" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-zinc-100">
          View All
          <ArrowRightIcon className="text-zinc-500" />
        </button>
        {/* TODO (Daniel): Connect "View All" to full activity route. */}
      </header>

      <ul className="divide-y divide-zinc-900 px-5">
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-4 py-4">
            <span className={`mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs ${statusClassMap[item.status]}`}>
              •
            </span>
            <div>
              <p className="text-base font-medium leading-6 text-zinc-100">{item.title}</p>
              <p className="mt-1 text-sm text-zinc-500">{item.timestamp}</p>
            </div>
          </li>
        ))}
      </ul>
      {/* TODO (Daniel): Add pagination, filtering, and real-time updates for activity feed. */}
    </section>
  );
}
