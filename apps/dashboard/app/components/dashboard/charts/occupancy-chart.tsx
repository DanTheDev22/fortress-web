import { occupancyDays, occupancyValues } from "@/app/lib/dashboard-data";

export function OccupancyChart() {
  const latestValue = occupancyValues[occupancyValues.length - 1];

  const points = occupancyValues
    .map((value, index) => {
      const x = (index / (occupancyValues.length - 1)) * 100;
      const y = 100 - value;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <section className="rounded-xl border border-zinc-900 bg-zinc-950">
      <header className="flex items-end justify-between border-b border-zinc-900 px-5 py-4">
        <div>
          <h2 className="text-xl font-semibold text-zinc-100">Occupancy Rate</h2>
          <p className="text-sm text-zinc-500">Last 7 days</p>
        </div>
        <p className="text-right text-sm font-medium text-zinc-300">
          {latestValue}%<span className="block text-xs font-normal text-zinc-500">Latest</span>
        </p>
      </header>
      <div className="p-4 md:p-5">
        <div className="rounded-lg border border-zinc-900 bg-black p-4">
          <svg viewBox="0 0 100 100" className="h-56 w-full" role="img" aria-label="Occupancy chart">
            <defs>
              <linearGradient id="occupancyFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#c59f81" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#c59f81" stopOpacity="0" />
              </linearGradient>
            </defs>

            {[0, 25, 50, 75, 100].map((line) => (
              <line key={line} x1="0" y1={100 - line} x2="100" y2={100 - line} className="stroke-zinc-900" strokeWidth="0.4" />
            ))}

            <polyline
              points={`0,100 ${points} 100,100`}
              fill="url(#occupancyFill)"
              className="stroke-none"
            />
            <polyline points={points} fill="none" className="stroke-[#c59f81]" strokeWidth="0.8" />
          </svg>

          <ul className="mt-2 grid grid-cols-7 text-center text-xs text-zinc-500">
            {occupancyDays.map((day) => (
              <li key={day}>{day}</li>
            ))}
          </ul>
        </div>
      </div>
      {/* TODO (Daniel): Replace static occupancy series with real analytics data. */}
    </section>
  );
}
