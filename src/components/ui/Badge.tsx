import { type ReactNode } from "react";

type BadgeVariant =
  | "green"
  | "red"
  | "yellow"
  | "blue"
  | "purple"
  | "gray"
  | "orange"
  | "indigo";

const variantClasses: Record<BadgeVariant, string> = {
  green: "bg-green-100 text-green-700",
  red: "bg-red-100 text-red-700",
  yellow: "bg-yellow-100 text-yellow-700",
  blue: "bg-blue-100 text-blue-700",
  purple: "bg-purple-100 text-purple-700",
  gray: "bg-slate-100 text-slate-600",
  orange: "bg-orange-100 text-orange-700",
  indigo: "bg-indigo-100 text-indigo-700",
};

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export default function Badge({ children, variant = "gray", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

// Helper functions for common status mappings
export function getEmployeeStatusBadge(status: string) {
  const map: Record<string, BadgeVariant> = {
    active: "green",
    inactive: "gray",
    on_leave: "yellow",
    terminated: "red",
  };
  return map[status] ?? "gray";
}

export function getLeaveStatusBadge(status: string) {
  const map: Record<string, BadgeVariant> = {
    pending: "yellow",
    approved: "green",
    rejected: "red",
    cancelled: "gray",
  };
  return map[status] ?? "gray";
}

export function getJobStatusBadge(status: string) {
  const map: Record<string, BadgeVariant> = {
    open: "green",
    closed: "gray",
    on_hold: "yellow",
    filled: "blue",
  };
  return map[status] ?? "gray";
}

export function getApplicationStatusBadge(status: string) {
  const map: Record<string, BadgeVariant> = {
    applied: "blue",
    screening: "indigo",
    interview: "purple",
    offer: "orange",
    hired: "green",
    rejected: "red",
  };
  return map[status] ?? "gray";
}

export function getPayrollStatusBadge(status: string) {
  const map: Record<string, BadgeVariant> = {
    draft: "gray",
    processed: "blue",
    paid: "green",
  };
  return map[status] ?? "gray";
}

export function getAttendanceStatusBadge(status: string) {
  const map: Record<string, BadgeVariant> = {
    present: "green",
    absent: "red",
    late: "yellow",
    half_day: "orange",
    remote: "blue",
  };
  return map[status] ?? "gray";
}
