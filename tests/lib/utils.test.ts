import { describe, expect, it } from "vitest";

import { cn } from "@/lib/utils";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("px-2", "py-2")).toBe("px-2 py-2");
  });

  it("resolves tailwind conflicts in favour of the last value", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });

  it("drops falsy values", () => {
    expect(cn("px-2", false, undefined, null, "py-2")).toBe("px-2 py-2");
  });

  it("handles conditional object syntax", () => {
    expect(cn({ "px-2": true, "py-2": false })).toBe("px-2");
  });
});
