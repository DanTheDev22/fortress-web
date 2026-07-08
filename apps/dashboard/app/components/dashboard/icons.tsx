import type { NavItem } from "@/app/lib/dashboard-data";
import type { ReactElement } from "react";

type IconProps = {
  className?: string;
};

const iconBase = "h-4 w-4 stroke-current";

const iconMap: Record<NavItem["icon"], (className?: string) => ReactElement> = {
  overview: (className) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="7" height="7" rx="1.5" strokeWidth="1.8" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" strokeWidth="1.8" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" strokeWidth="1.8" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" strokeWidth="1.8" />
    </svg>
  ),
  calendar: (className) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="15" rx="2" strokeWidth="1.8" />
      <path d="M7 3.8V7" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M17 3.8V7" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M3.5 10H20.5" strokeWidth="1.8" />
    </svg>
  ),
  bed: (className) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M3 18.5V8.5C3 7.4 3.9 6.5 5 6.5H19C20.1 6.5 21 7.4 21 8.5V18.5" strokeWidth="1.8" />
      <path d="M3 14H21" strokeWidth="1.8" />
      <path d="M7 10.5H10.5" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  users: (className) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="9" cy="8" r="2.7" strokeWidth="1.8" />
      <circle cx="16.5" cy="9" r="2.2" strokeWidth="1.8" />
      <path d="M4.5 18.2C5 15.9 6.8 14.4 9 14.4C11.2 14.4 13 15.9 13.5 18.2" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14.2 17.8C14.6 16.2 15.8 15.1 17.3 15.1" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  compass: (className) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" strokeWidth="1.8" />
      <path d="M14.8 9.2L13.3 13.3L9.2 14.8L10.7 10.7L14.8 9.2Z" strokeWidth="1.8" />
    </svg>
  ),
  spark: (className) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 3.8L13.6 8.4L18.2 10L13.6 11.6L12 16.2L10.4 11.6L5.8 10L10.4 8.4L12 3.8Z" strokeWidth="1.8" />
      <path d="M18.2 15.4L18.9 17.4L20.9 18.1L18.9 18.8L18.2 20.8L17.5 18.8L15.5 18.1L17.5 17.4L18.2 15.4Z" strokeWidth="1.8" />
    </svg>
  ),
  fork: (className) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M8.2 3.8V9.5" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M11 3.8V9.5" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M5.4 3.8V9.5C5.4 11 6.7 12.2 8.2 12.2V20.2" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16.8 3.8V11.4C16.8 12.9 18.1 14.1 19.6 14.1V20.2" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  trend: (className) => (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 16L9.8 10.2L13.4 13.8L20 7.2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 7.2H20V11.7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function NavIcon({ name, className }: IconProps & { name: NavItem["icon"] }) {
  return iconMap[name](`${iconBase} ${className ?? ""}`.trim());
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${iconBase} ${className ?? ""}`.trim()} aria-hidden="true">
      <circle cx="11" cy="11" r="6" strokeWidth="1.8" />
      <path d="M16 16L20 20" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function GlobeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${iconBase} ${className ?? ""}`.trim()} aria-hidden="true">
      <circle cx="12" cy="12" r="8" strokeWidth="1.8" />
      <path d="M4.5 12H19.5" strokeWidth="1.8" />
      <path d="M12 4C9.8 6.2 9 8.9 9 12C9 15.1 9.8 17.8 12 20" strokeWidth="1.8" />
      <path d="M12 4C14.2 6.2 15 8.9 15 12C15 15.1 14.2 17.8 12 20" strokeWidth="1.8" />
    </svg>
  );
}

export function BellIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${iconBase} ${className ?? ""}`.trim()} aria-hidden="true">
      <path d="M7.5 10.2C7.5 7.7 9.5 5.7 12 5.7C14.5 5.7 16.5 7.7 16.5 10.2V13.4L17.8 15.6H6.2L7.5 13.4V10.2Z" strokeWidth="1.8" />
      <path d="M10.3 17.3C10.6 18.2 11.2 18.7 12 18.7C12.8 18.7 13.4 18.2 13.7 17.3" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function UserIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${iconBase} ${className ?? ""}`.trim()} aria-hidden="true">
      <circle cx="12" cy="8" r="3" strokeWidth="1.8" />
      <path d="M6.5 18.1C7.2 15.8 9.2 14.4 12 14.4C14.8 14.4 16.8 15.8 17.5 18.1" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${iconBase} ${className ?? ""}`.trim()} aria-hidden="true">
      <path d="M7 9.5L12 14.5L17 9.5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${iconBase} ${className ?? ""}`.trim()} aria-hidden="true">
      <path d="M5 12H19" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M13.5 6.5L19 12L13.5 17.5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${iconBase} ${className ?? ""}`.trim()} aria-hidden="true">
      <path d="M4 7H20" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 12H20" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 17H20" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
