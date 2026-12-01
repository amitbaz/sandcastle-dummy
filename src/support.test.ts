import { describe, it, expect } from "vitest";
import { supportEmail } from "./support.ts";

describe("supportEmail", () => {
  it("returns the support email address", () => {
    expect(supportEmail()).toBe("support@example.com");
  });
});
