export type NavKey =
  | "overview"
  | "reservations"
  | "suites"
  | "guests"
  | "concierge"
  | "wellness"
  | "dining"
  | "revenue"
  | "settings";

export type NavItem = {
  key: NavKey;
  label: string;
  href: string;
  icon: "overview" | "calendar" | "bed" | "users" | "compass" | "spark" | "fork" | "trend";
};

export type StatTrend = "up" | "down" | "neutral";

export type StatCardData = {
  title: string;
  value: string;
  trendValue: string;
  trend: StatTrend;
};

export type ActivityStatus = "success" | "warning" | "pending";

export type ActivityItem = {
  id: number;
  title: string;
  timestamp: string;
  status: ActivityStatus;
};

export type AlertSeverity = "high" | "medium" | "low";

export type AlertItem = {
  id: number;
  title: string;
  severity: AlertSeverity;
};

export type TableColumn = {
  key: string;
  label: string;
};

export type TableRow = {
  id: number;
  values: Record<string, string>;
};

export const sidebarNavItems: NavItem[] = [
  { key: "overview", label: "Overview", href: "/", icon: "overview" },
  { key: "reservations", label: "Reservations", href: "/reservations", icon: "calendar" },
  { key: "suites", label: "Suites", href: "/suites", icon: "bed" },
  { key: "guests", label: "Guests", href: "/guests", icon: "users" },
  { key: "concierge", label: "Concierge", href: "/concierge", icon: "compass" },
  { key: "wellness", label: "Wellness", href: "/wellness", icon: "spark" },
  { key: "dining", label: "Dining", href: "/dining", icon: "fork" },
  { key: "revenue", label: "Revenue", href: "/revenue", icon: "trend" },
];

export const stats: StatCardData[] = [
  { title: "Occupancy", value: "78%", trendValue: "+5.2%", trend: "up" },
  { title: "Revenue (MTD)", value: "€284,500", trendValue: "+12.3%", trend: "up" },
  { title: "Avg. Room Rate", value: "€892", trendValue: "-2.1%", trend: "down" },
  { title: "Satisfaction", value: "4.8/5", trendValue: "+0.2%", trend: "up" },
  { title: "Arrivals Today", value: "12", trendValue: "0%", trend: "neutral" },
  { title: "Active Reservations", value: "34", trendValue: "+3%", trend: "up" },
];

export const occupancyDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const occupancyValues = [72, 78, 86, 83, 92, 96, 79];

export const revenueMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export const revenueValues = [280, 310, 295, 345, 375, 420];

export const recentActivity: ActivityItem[] = [
  {
    id: 1,
    title: "Sofia Chen checked into The Lantern Pool Suite",
    timestamp: "2 hours ago",
    status: "success",
  },
  {
    id: 2,
    title: "New reservation: Yuki Tanaka - Cliffside Retreat",
    timestamp: "3 hours ago",
    status: "pending",
  },
  {
    id: 3,
    title: "Room service request from Suite 401",
    timestamp: "5 hours ago",
    status: "warning",
  },
  {
    id: 4,
    title: "Late checkout approved for Penthouse A",
    timestamp: "6 hours ago",
    status: "success",
  },
];

export const alerts: AlertItem[] = [
  { id: 1, title: "VIP arrival: Yuki Tanaka - Jan 28", severity: "high" },
  { id: 2, title: "Cliffside Retreat - AC maintenance scheduled", severity: "medium" },
  { id: 3, title: "Suite 204 minibar inventory pending", severity: "low" },
];

export const reservationsColumns: TableColumn[] = [
  { key: "guest", label: "Guest" },
  { key: "suite", label: "Suite" },
  { key: "dates", label: "Dates" },
  { key: "status", label: "Status" },
  { key: "source", label: "Source" },
];

export const reservationsRows: TableRow[] = [
  {
    id: 1,
    values: {
      guest: "Yuki Tanaka",
      suite: "Cliffside Retreat",
      dates: "Jul 08 - Jul 12",
      status: "Confirmed",
      source: "Direct",
    },
  },
  {
    id: 2,
    values: {
      guest: "Marco Bellini",
      suite: "The Lantern Pool Suite",
      dates: "Jul 09 - Jul 11",
      status: "Pending",
      source: "Agent",
    },
  },
  {
    id: 3,
    values: {
      guest: "Lina Novak",
      suite: "Penthouse A",
      dates: "Jul 10 - Jul 14",
      status: "Checked In",
      source: "Web",
    },
  },
];

export const guestsColumns: TableColumn[] = [
  { key: "name", label: "Guest" },
  { key: "segment", label: "Segment" },
  { key: "stays", label: "Past Stays" },
  { key: "lastVisit", label: "Last Visit" },
  { key: "notes", label: "Notes" },
];

export const guestsRows: TableRow[] = [
  {
    id: 1,
    values: {
      name: "Sofia Chen",
      segment: "VIP",
      stays: "12",
      lastVisit: "May 2026",
      notes: "Prefers ocean-view suites",
    },
  },
  {
    id: 2,
    values: {
      name: "Klaus Werner",
      segment: "Corporate",
      stays: "4",
      lastVisit: "Jun 2026",
      notes: "Early check-in requests",
    },
  },
  {
    id: 3,
    values: {
      name: "Olivia Reid",
      segment: "Leisure",
      stays: "7",
      lastVisit: "Apr 2026",
      notes: "Wellness package interest",
    },
  },
];

export const revenueBreakdownColumns: TableColumn[] = [
  { key: "stream", label: "Revenue Stream" },
  { key: "mtd", label: "MTD" },
  { key: "variance", label: "Variance" },
  { key: "share", label: "Share" },
];

export const revenueBreakdownRows: TableRow[] = [
  {
    id: 1,
    values: {
      stream: "Room Revenue",
      mtd: "€192,400",
      variance: "+8.4%",
      share: "67%",
    },
  },
  {
    id: 2,
    values: {
      stream: "Dining",
      mtd: "€46,900",
      variance: "+5.1%",
      share: "16%",
    },
  },
  {
    id: 3,
    values: {
      stream: "Spa & Wellness",
      mtd: "€31,200",
      variance: "+11.7%",
      share: "11%",
    },
  },
  {
    id: 4,
    values: {
      stream: "Other Services",
      mtd: "€14,000",
      variance: "-1.8%",
      share: "6%",
    },
  },
];
