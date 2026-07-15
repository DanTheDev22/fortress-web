import Link from "next/link";

import { NavIcon } from "@/app/components/dashboard/icons";
import type { NavItem, NavKey } from "@/app/lib/dashboard-data";

type SidebarProps = {
  navItems: NavItem[];
  activeKey: NavKey;
};

export function Sidebar({ navItems, activeKey }: SidebarProps) {
  return (
    <aside className="hidden h-screen w-64 shrink-0 border-r border-zinc-900/90 bg-black text-zinc-300 xl:sticky xl:top-0 xl:flex xl:flex-col">
      <div className="border-b border-zinc-900/90 px-5 py-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-amber-200 text-sm font-bold text-zinc-900">
            MF
          </span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500">Operations</p>
            <p className="text-base font-semibold text-zinc-100">Mallorca Fortress</p>
          </div>
        </div>
      </div>

      <nav aria-label="Primary" className="flex-1 px-3 py-4">
        <ul className="space-y-1.5">
          {navItems.map((item) => {
            const isActive = item.key === activeKey;
            return (
              <li key={item.label}>
                <Link
                  href={"/dashboard/" + item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "border-zinc-800 bg-zinc-950 text-amber-200"
                      : "border-transparent text-zinc-400 hover:border-zinc-900 hover:bg-zinc-950 hover:text-zinc-100"
                  }`}
                >
                  <NavIcon name={item.icon} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-zinc-900/90 p-3">
        <Link
          href="dashboard/settings"
          className={`mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
            activeKey === "settings"
              ? "bg-zinc-950 text-amber-200"
              : "text-zinc-400 hover:bg-zinc-950 hover:text-zinc-100"
          }`}
        >
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-current text-xs">
            ⚙
          </span>
          Settings
        </Link>
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-zinc-400 hover:bg-zinc-950 hover:text-zinc-100"
        >
          <span className="text-base leading-none">‹</span>
          Collapse
        </button>
        {/* TODO (Daniel): Implement sidebar settings and collapse behavior. */}
      </div>
    </aside>
  );
}
