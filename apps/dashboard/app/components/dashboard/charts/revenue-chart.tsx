import { revenueMonths, revenueValues } from "@/app/lib/dashboard-data";

export function RevenueChart() {
  const peak = Math.max(...revenueValues);
  const latestValue = revenueValues[revenueValues.length - 1];

  return (
    <section className="rounded-xl border border-zinc-900 bg-zinc-950">
      <header className="flex items-end justify-between border-b border-zinc-900 px-5 py-4">
        <div>
          <h2 className="text-xl font-semibold text-zinc-100">Revenue</h2>
          <p className="text-sm text-zinc-500">Last 6 months</p>
        </div>
        <p className="text-right text-sm font-medium text-zinc-300">
          €{latestValue}K<span className="block text-xs font-normal text-zinc-500">Latest month</span>
        </p>
      </header>

      <div className="p-4 md:p-5">
        <div className="rounded-lg border border-zinc-900 bg-black p-4">
          <div className="grid h-56 grid-cols-6 items-end gap-3">
            {revenueValues.map((value, index) => (
              <div key={`${revenueMonths[index]}-${value}`} className="flex h-full flex-col justify-end gap-2">
                <div className="rounded-t-md bg-[#c59f81]/85" style={{ height: `${Math.max(20, (value / peak) * 100)}%` }} />
                <p className="text-center text-xs text-zinc-500">{revenueMonths[index]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* TODO (Daniel): Replace static monthly revenue with real chart dataset and interactions. */}
    </section>
  );
}
