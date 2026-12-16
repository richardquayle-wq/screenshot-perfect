import type { AppRole } from "./roles";

// Demonstration only: these accounts hold fictional data and are listed on the sign-in page by the owner's choice.
export const DEMO_PASSWORD = "Graduation-Demo-2026";

export type DemoLink =
  | { kind: "student"; studentNumber: string }
  | { kind: "staff"; staffNumber: string }
  | { kind: "supplier" };

export interface DemoAccount {
  email: string;
  displayName: string;
  group: string;
  note: string;
  roles: readonly AppRole[];
  link?: DemoLink;
}

const at = (name: string) => `${name}@graduation-demo.example`;

// The system administrator must stay last: its existence marks the accounts as fully set up.
export const DEMO_ACCOUNTS: readonly DemoAccount[] = [
  { email: at("student1"), displayName: "Amara Ashworth", group: "Students", note: "Invited, has not replied yet", roles: ["student"], link: { kind: "student", studentNumber: "27000001" } },
  { email: at("student2"), displayName: "Chiara Castellano", group: "Students", note: "Confirmed, tickets issued", roles: ["student"], link: { kind: "student", studentNumber: "27000003" } },
  { email: at("student3"), displayName: "Jakub Jankowski", group: "Students", note: "Declined, tickets cancelled", roles: ["student"], link: { kind: "student", studentNumber: "27000010" } },
  { email: at("student4"), displayName: "Elif Marchetti", group: "Students", note: "Confirmed, tickets not yet issued", roles: ["student"], link: { kind: "student", studentNumber: "27000105" } },
  { email: at("student5"), displayName: "Samir Okafor", group: "Students", note: "Confirmed, extra ticket request pending", roles: ["student"], link: { kind: "student", studentNumber: "27000199" } },
  { email: at("admin1"), displayName: "Helen Brookfield", group: "Graduation administrators", note: "Graduation Team", roles: ["graduation_admin"] },
  { email: at("admin2"), displayName: "Marcus Oyelaran", group: "Graduation administrators", note: "Graduation Team", roles: ["graduation_admin"] },
  { email: at("admin3"), displayName: "Sana Mirza", group: "Graduation administrators", note: "Graduation Team", roles: ["graduation_admin"] },
  { email: at("staff1"), displayName: "Dr Dmitri Marchetti", group: "Academic staff", note: "Confirmed for a ceremony", roles: ["academic_staff"], link: { kind: "staff", staffNumber: "STF0001" } },
  { email: at("staff2"), displayName: "Dr Jakub Whitlock", group: "Academic staff", note: "Invited, has not replied yet", roles: ["academic_staff"], link: { kind: "staff", staffNumber: "STF0003" } },
  { email: at("dress"), displayName: "Northern Robes Ltd", group: "Suppliers", note: "Academic dress", roles: ["supplier"], link: { kind: "supplier" } },
  { email: at("photography"), displayName: "Cap and Scroll Photography", group: "Suppliers", note: "Photography", roles: ["supplier"], link: { kind: "supplier" } },
  { email: at("venue"), displayName: "Oxford Road Venues", group: "Suppliers", note: "Venue", roles: ["supplier"], link: { kind: "supplier" } },
  { email: at("production"), displayName: "Brightstage Productions", group: "Suppliers", note: "Event production", roles: ["supplier"], link: { kind: "supplier" } },
  { email: at("catering"), displayName: "Greenleaf Catering", group: "Suppliers", note: "Catering", roles: ["supplier"], link: { kind: "supplier" } },
  { email: at("scanner"), displayName: "Rowan Pike", group: "Ceremony operations", note: "Scanning staff", roles: ["scanner"] },
  { email: at("supervisor"), displayName: "Leila Ferreira", group: "Ceremony operations", note: "Supervisor", roles: ["supervisor"] },
  { email: at("sysadmin"), displayName: "Owen Tattersall", group: "System administration", note: "System administrator", roles: ["system_admin"] },
];
