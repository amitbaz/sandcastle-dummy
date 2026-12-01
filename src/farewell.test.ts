import { describe, it, expect } from "vitest";
import { farewell } from "./farewell.ts";

describe("farewell", () => {
  it("says goodbye to a given name", () => {
    expect(farewell("Vite")).toBe("Goodbye, Vite!");
  });

  it("falls back to a default farewell", () => {
    expect(farewell()).toBe("Goodbye, world!");
  });

  it("uses the given punctuation", () => {
    expect(farewell("Vite", "?")).toBe("Goodbye, Vite?");
  });
});
