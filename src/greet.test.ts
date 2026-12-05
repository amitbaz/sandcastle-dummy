import { describe, it, expect } from "vitest";
import { greet, greetAll } from "./greet.ts";

describe("greet", () => {
  it("greets a given name", () => {
    expect(greet("Vite")).toBe("Hello, Vite!");
  });

  it("falls back to a default greeting", () => {
    expect(greet()).toBe("Hello, world!");
  });
});

describe("greetAll", () => {
  it("greets each name, joined with a single space", () => {
    expect(greetAll(["Ann", "Bo"])).toBe("Hello, Ann! Hello, Bo!");
  });

  it("trims each name", () => {
    expect(greetAll(["  Ann "])).toBe("Hello, Ann!");
  });

  it("skips blank and whitespace-only names", () => {
    expect(greetAll(["Ann", "  ", "", "Bo"])).toBe("Hello, Ann! Hello, Bo!");
  });

  it("greets a duplicate once, at its first position, ignoring case", () => {
    expect(greetAll(["Ann", "Bo", "ann"])).toBe("Hello, Ann! Hello, Bo!");
  });

  it("keeps the first spelling of a duplicate", () => {
    expect(greetAll(["ann", "Ann"])).toBe("Hello, ann!");
  });

  it("detects duplicates after trimming", () => {
    expect(greetAll(["Ann", " ann "])).toBe("Hello, Ann!");
  });

  it("returns the default greeting for an empty list", () => {
    expect(greetAll([])).toBe("Hello, world!");
  });

  it("returns the default greeting when every name is blank", () => {
    expect(greetAll(["", "   "])).toBe("Hello, world!");
  });
});
