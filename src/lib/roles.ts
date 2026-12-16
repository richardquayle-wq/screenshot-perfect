import type { Database } from "@/integrations/supabase/types";

export type AppRole = Database["public"]["Enums"]["app_role"];
export type PortalKey = "student" | "admin" | "staff" | "supplier" | "operations" | "system";
export type PortalPath = "/student" | "/admin" | "/staff" | "/supplier" | "/operations" | "/system";

/** The development phase that has been completed; nav items from later phases are shown as "coming". */
export const BUILT_PHASE = 1;

export interface PortalNavItem {
  label: string;
  phase: number;
}

export interface Portal {
  key: PortalKey;
  path: PortalPath;
  name: string;
  description: string;
  roles: readonly AppRole[];
  nav: readonly PortalNavItem[];
}

export const PORTALS: readonly Portal[] = [
  {
    key: "student",
    path: "/student",
    name: "Student portal",
    description: "Your ceremony, registration and guest tickets.",
    roles: ["student"],
    nav: [
      { label: "Dashboard", phase: 1 },
      { label: "Registration", phase: 2 },
      { label: "Accessibility", phase: 2 },
      { label: "Guest tickets", phase: 3 },
      { label: "Additional tickets", phase: 3 },
      { label: "Academic dress", phase: 6 },
      { label: "Documents", phase: 6 },
    ],
  },
  {
    key: "admin",
    path: "/admin",
    name: "Graduation administration",
    description: "Events, registrations, tickets, suppliers and ceremony operations.",
    roles: ["graduation_admin"],
    nav: [
      { label: "Overview", phase: 1 },
      { label: "Registrations", phase: 2 },
      { label: "Ticketing", phase: 3 },
      { label: "Seating", phase: 5 },
      { label: "Events and ceremonies", phase: 6 },
      { label: "Academic staff", phase: 6 },
      { label: "Suppliers", phase: 6 },
      { label: "Reports", phase: 6 },
      { label: "Honorary graduates", phase: 7 },
      { label: "Tasks", phase: 7 },
    ],
  },
  {
    key: "staff",
    path: "/staff",
    name: "Academic staff portal",
    description: "Your ceremony invitations and arrangements.",
    roles: ["academic_staff"],
    nav: [
      { label: "Invitations", phase: 1 },
      { label: "Schedule", phase: 6 },
      { label: "Academic dress", phase: 6 },
      { label: "Briefings", phase: 6 },
    ],
  },
  {
    key: "supplier",
    path: "/supplier",
    name: "Supplier portal",
    description: "The ceremonies and information assigned to your service.",
    roles: ["supplier"],
    nav: [
      { label: "Dashboard", phase: 1 },
      { label: "Schedules", phase: 6 },
      { label: "Service information", phase: 6 },
      { label: "Exports", phase: 6 },
    ],
  },
  {
    key: "operations",
    path: "/operations",
    name: "Ceremony operations",
    description: "Check-in, ticket scanning and attendance on the day.",
    roles: ["scanner", "supervisor", "graduation_admin"],
    nav: [
      { label: "Ceremonies", phase: 1 },
      { label: "Scan tickets", phase: 4 },
      { label: "Exceptions", phase: 4 },
      { label: "Graduand check-in", phase: 5 },
      { label: "Live dashboard", phase: 5 },
    ],
  },
  {
    key: "system",
    path: "/system",
    name: "System administration",
    description: "People, roles, settings and audit records.",
    roles: ["system_admin"],
    nav: [
      { label: "Users and roles", phase: 1 },
      { label: "Configuration", phase: 6 },
      { label: "Scanner devices", phase: 4 },
      { label: "Audit log", phase: 3 },
    ],
  },
];

export const ROLE_LABELS: Record<AppRole, string> = {
  student: "Student",
  graduation_admin: "Graduation administrator",
  academic_staff: "Academic staff",
  supplier: "Supplier",
  scanner: "Scanning staff",
  supervisor: "Supervisor",
  system_admin: "System administrator",
};

/** The portals a person may open, given every role they hold. */
export function portalsForRoles(roles: readonly AppRole[]): Portal[] {
  return PORTALS.filter((portal) => portal.roles.some((role) => roles.includes(role)));
}

export function canOpenPortal(key: PortalKey, roles: readonly AppRole[]): boolean {
  return portalsForRoles(roles).some((portal) => portal.key === key);
}

export function getPortal(key: PortalKey): Portal {
  const portal = PORTALS.find((p) => p.key === key);
  if (!portal) throw new Error(`Unknown portal: ${key}`);
  return portal;
}
