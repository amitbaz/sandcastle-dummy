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
  it("greets each name on its own line", () => {
    expect(greetAll(["Ada", "Grace"])).toBe("Hello, Ada!\nHello, Grace!");
  });

  it("returns an empty string for no names", () => {
    expect(greetAll([])).toBe("");
  });
});
