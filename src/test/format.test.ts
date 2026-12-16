import { describe, expect, it } from "vitest";
import { formatCeremonyDateTime } from "@/lib/format";

describe("ceremony times", () => {
  it("shows a Manchester summer ceremony in British Summer Time", () => {
    const text = formatCeremonyDateTime("2027-07-13T09:00:00Z", "Europe/London");
    expect(text).toContain("13 July 2027");
    expect(text).toContain("10:00");
  });

  it("shows the same moment in the local time of an overseas ceremony", () => {
    expect(formatCeremonyDateTime("2027-07-13T09:00:00Z", "Asia/Dubai")).toContain("13:00");
  });
});
