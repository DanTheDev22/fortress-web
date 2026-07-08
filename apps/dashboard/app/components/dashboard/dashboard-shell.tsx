import type { ReactNode } from "react";

import { Sidebar } from "@/app/components/dashboard/sidebar";
import { TopBar } from "@/app/components/dashboard/topbar";
import { sidebarNavItems, type NavKey } from "@/app/lib/dashboard-data";

type DashboardShellProps = {
  title: string;
  subtitle?: string;
  activeNav: NavKey;
  children: ReactNode;
};

export function DashboardShell({
  title,
  subtitle = "Wednesday, July 8, 2026",
  activeNav,
  children,
}: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-black text-zinc-100">
      <div className="flex min-h-screen">
        <Sidebar navItems={sidebarNavItems} activeKey={activeNav} />

        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar title={title} subtitle={subtitle} />
          <main className="mx-auto w-full max-w-[1600px] space-y-6 px-4 py-5 sm:px-6 lg:px-8 xl:space-y-7 xl:py-7">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
