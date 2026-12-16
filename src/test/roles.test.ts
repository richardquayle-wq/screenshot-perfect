import { describe, expect, it } from "vitest";
import { canOpenPortal, portalsForRoles } from "@/lib/roles";

const keys = (roles: Parameters<typeof portalsForRoles>[0]) => portalsForRoles(roles).map((p) => p.key);

describe("portal access by role", () => {
  it("gives a student only the student portal", () => {
    expect(keys(["student"])).toEqual(["student"]);
  });

  it("gives scanning staff only ceremony operations", () => {
    expect(keys(["scanner"])).toEqual(["operations"]);
    expect(canOpenPortal("admin", ["scanner"])).toBe(false);
  });

  it("gives a supplier only the supplier portal", () => {
    expect(keys(["supplier"])).toEqual(["supplier"]);
  });

  it("lets a graduation administrator open administration and ceremony operations, not system administration", () => {
    expect(keys(["graduation_admin"])).toEqual(["admin", "operations"]);
    expect(canOpenPortal("system", ["graduation_admin"])).toBe(false);
  });

  it("gives a system administrator only system administration", () => {
    expect(keys(["system_admin"])).toEqual(["system"]);
  });

  it("gives someone with no role no portal", () => {
    expect(keys([])).toEqual([]);
  });
});
