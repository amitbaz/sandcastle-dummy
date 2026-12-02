import { describe, it, expect } from "vitest";
import { titleCase } from "./format.ts";

describe("titleCase", () => {
  it("capitalizes a single word", () => {
    expect(titleCase("ada")).toBe("Ada");
  });

  it("capitalizes each word and lowercases the rest", () => {
    expect(titleCase("ada LOVELACE")).toBe("Ada Lovelace");
  });

  it("trims the name and collapses runs of spaces", () => {
    expect(titleCase("  ada   LOVELACE ")).toBe("Ada Lovelace");
  });

  it("returns an empty string for an empty name", () => {
    expect(titleCase("")).toBe("");
  });

  it("trims surrounding whitespace, not just spaces", () => {
    expect(titleCase("\tada lovelace\n")).toBe("Ada Lovelace");
  });
});
