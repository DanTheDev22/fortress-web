import type { StatCardData } from "@/app/lib/dashboard-data";

type StatCardProps = {
  item: StatCardData;
};

const trendClassMap = {
  up: "bg-emerald-500/10 text-emerald-400 ring-1 ring-inset ring-emerald-500/30",
  down: "bg-rose-500/10 text-rose-400 ring-1 ring-inset ring-rose-500/30",
  neutral: "bg-zinc-800 text-zinc-300 ring-1 ring-inset ring-zinc-700",
} as const;

const trendPrefixMap = {
  up: "+",
  down: "",
  neutral: "",
} as const;

export function StatCard({ item }: StatCardProps) {
  return (
    <article className="rounded-xl border border-zinc-900 bg-zinc-950 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.01)]">
      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">{item.title}</h3>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="text-3xl font-semibold tracking-tight text-zinc-100">{item.value}</p>
        <p className={`inline-flex rounded-md px-2 py-1 text-xs font-semibold ${trendClassMap[item.trend]}`}>
          {trendPrefixMap[item.trend]}
          {item.trendValue}
        </p>
      </div>
      <p className="mt-2 text-xs text-zinc-500">Compared to previous period</p>
    </article>
  );
}
