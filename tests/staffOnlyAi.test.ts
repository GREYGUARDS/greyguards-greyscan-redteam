import { describe, expect, it } from "bun:test";
import { isAccessDenied } from "../src/lib/staffOnlyAi";

describe("staff-only live AI", () => {
  it("treats signed-out and not-authorised refusals as access denied", () => {
    expect(isAccessDenied({ context: { status: 401 } })).toBe(true);
    expect(isAccessDenied({ context: { status: 403 } })).toBe(true);
  });
  it("leaves other failures as ordinary errors", () => {
    expect(isAccessDenied({ context: { status: 500 } })).toBe(false);
    expect(isAccessDenied(new Error("network"))).toBe(false);
    expect(isAccessDenied(null)).toBe(false);
  });
});
