import type { TableColumn, TableRow } from "@/app/lib/dashboard-data";

type SimpleTableProps = {
  columns: TableColumn[];
  rows: TableRow[];
};

function getBadgeClass(value: string) {
  const normalized = value.toLowerCase();

  if (normalized.includes("confirmed") || normalized.includes("checked in") || normalized.includes("ready")) {
    return "bg-emerald-500/10 text-emerald-400 ring-1 ring-inset ring-emerald-500/30";
  }

  if (normalized.includes("pending") || normalized.includes("progress")) {
    return "bg-amber-500/10 text-amber-400 ring-1 ring-inset ring-amber-500/30";
  }

  if (normalized.includes("cancelled") || normalized.includes("requested")) {
    return "bg-rose-500/10 text-rose-400 ring-1 ring-inset ring-rose-500/30";
  }

  if (normalized.includes("vip")) {
    return "bg-sky-500/10 text-sky-400 ring-1 ring-inset ring-sky-500/30";
  }

  return "";
}

export function SimpleTable({ columns, rows }: SimpleTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-zinc-900 bg-black">
      <table className="min-w-full divide-y divide-zinc-900 text-left text-sm">
        <thead className="bg-zinc-950 text-zinc-400">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em]">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-900 text-zinc-200">
          {rows.map((row) => (
            <tr key={row.id} className="transition hover:bg-zinc-950/80">
              {columns.map((column) => {
                const cellValue = row.values[column.key];
                const badgeClass = getBadgeClass(cellValue);

                return (
                  <td key={`${row.id}-${column.key}`} className="whitespace-nowrap px-4 py-3.5">
                    {badgeClass ? (
                      <span className={`inline-flex rounded-md px-2 py-1 text-xs font-semibold ${badgeClass}`}>
                        {cellValue}
                      </span>
                    ) : (
                      cellValue
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {/* TODO (Daniel): Add table sorting, filtering, pagination, and row actions. */}
    </div>
  );
}
