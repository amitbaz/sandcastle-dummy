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
  it("greets three or more names with commas and a final 'and'", () => {
    expect(greetAll(["ann", "bob", "cy"])).toBe("Hello, Ann, Bob and Cy!");
  });

  it("joins two names with 'and'", () => {
    expect(greetAll(["ann", "bob"])).toBe("Hello, Ann and Bob!");
  });

  it("greets a single name like greet", () => {
    expect(greetAll(["ann"])).toBe(greet("Ann"));
  });

  it("greets the world for an empty list", () => {
    expect(greetAll([])).toBe("Hello, world!");
  });

  it("normalizes names with titleCase", () => {
    expect(greetAll(["  ADA   lovelace "])).toBe("Hello, Ada Lovelace!");
  });
});
