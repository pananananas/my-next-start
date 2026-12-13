import { describe, expect, test } from "bun:test";

import { cn } from "./utils";

describe("cn", () => {
  test("merges classes and drops falsy values", () => {
    expect(cn("px-2", false, "py-1")).toBe("px-2 py-1");
  });
});
