import { describe, it, expect } from "vitest";
import { greet, farewell } from "./greet.ts";

describe("greet", () => {
  it("greets a given name", () => {
    expect(greet("Vite")).toBe("Hello, Vite!");
  });

  it("falls back to a default greeting", () => {
    expect(greet()).toBe("Hello, world!");
  });
});

describe("farewell", () => {
  it("says goodbye to a title-cased name", () => {
    expect(farewell("ada lovelace")).toBe("Goodbye, Ada Lovelace!");
  });

  it("tidies whitespace and casing in the name", () => {
    expect(farewell("  ada   LOVELACE ")).toBe("Goodbye, Ada Lovelace!");
  });

  it("falls back to a default farewell", () => {
    expect(farewell()).toBe("Goodbye, World!");
  });
});
