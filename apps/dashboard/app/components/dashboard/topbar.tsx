import {
  BellIcon,
  ChevronDownIcon,
  GlobeIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "@/app/components/dashboard/icons";

type TopBarProps = {
  title: string;
};

const currentDay = new Date();
const currentDate = currentDay.toLocaleDateString("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});
const currentTime = currentDay.toLocaleTimeString("en-US", {
  hour: "numeric",
  minute: "numeric",
  hour12: true,
});


export function TopBar({ title }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-900/90 bg-black/90 px-4 py-3 backdrop-blur md:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-900 bg-zinc-950 text-zinc-300 xl:hidden"
            aria-label="Open navigation"
          >
            <MenuIcon />
          </button>
          {/* TODO (Daniel): Add mobile sidebar drawer toggle behavior. */}

          <div className="min-w-0 sm:flex sm:items-center sm:gap-4">
            <h1 className="truncate text-2xl font-semibold text-zinc-100">{title}</h1>
            <p className="mt-0.5 hidden text-sm text-zinc-500 sm:block">{`${currentDate} ${currentTime}`}</p>
          </div>
        </div>

        <div className="flex w-full items-center justify-between gap-3 md:w-auto md:justify-end">
          <label className="relative hidden w-full max-w-sm md:block">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              placeholder="Search guests, suites, reservations..."
              className="h-10 w-full rounded-lg border border-zinc-900 bg-zinc-950 pl-10 pr-3 text-sm text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-zinc-700 focus:ring-2 focus:ring-amber-200/20"
            />
            {/* TODO (Daniel): Connect search input to filtering/query state. */}
          </label>

          <button
            type="button"
            className="hidden items-center gap-2 rounded-lg border border-zinc-900 bg-zinc-950 px-3 py-2 text-sm font-medium text-zinc-200 hover:border-zinc-700 lg:inline-flex"
          >
            Mallorca Fortress
            <ChevronDownIcon className="text-zinc-500" />
          </button>
          {/* TODO (Daniel): Implement property switcher dropdown behavior. */}

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-900 bg-zinc-950 text-zinc-300 hover:border-zinc-700"
            aria-label="Language settings"
          >
            <GlobeIcon />
          </button>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-900 bg-zinc-950 text-zinc-300 hover:border-zinc-700"
            aria-label="Notifications"
          >
            <BellIcon />
          </button>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-900 bg-zinc-950 text-zinc-300 hover:border-zinc-700"
            aria-label="Profile"
          >
            <UserIcon />
          </button>
          {/* TODO (Daniel): Wire top-right controls to actual app actions. */}
        </div>
      </div>

      <div className="mx-auto mt-3 block w-full max-w-[1600px] md:hidden">
        <label className="relative block">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="search"
            placeholder="Search..."
            className="h-10 w-full rounded-lg border border-zinc-900 bg-zinc-950 pl-10 pr-3 text-sm text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-zinc-700 focus:ring-2 focus:ring-amber-200/20"
          />
          {/* TODO (Daniel): Connect mobile search input to filtering/query state. */}
        </label>
      </div>
    </header>
  );
}
