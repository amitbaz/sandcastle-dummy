import { describe, it, expect } from "vitest";
import { initials } from "./initials.ts";

describe("initials", () => {
  it("takes the first letter of each word, upper case", () => {
    expect(initials("ada lovelace")).toBe("AL");
  });

  it("ignores leading, trailing and repeated spaces", () => {
    expect(initials("  ada   lovelace  ")).toBe("AL");
  });

  it("returns an empty string for a blank name", () => {
    expect(initials("")).toBe("");
    expect(initials("   ")).toBe("");
  });

  it("returns one letter for a single word", () => {
    expect(initials("ada")).toBe("A");
  });

  it("handles a name that is already upper case", () => {
    expect(initials("ADA LOVELACE")).toBe("AL");
  });
});
