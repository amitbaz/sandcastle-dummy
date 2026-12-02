import { describe, it, expect } from "vitest";
import { greet } from "./greet.ts";

describe("greet", () => {
  it("greets a given name", () => {
    expect(greet("Vite")).toBe("Hello, Vite! 👋");
  });

  it("greets a person by name", () => {
    expect(greet("Amit")).toBe("Hello, Amit! 👋");
  });

  it("falls back to a default greeting", () => {
    expect(greet()).toBe("Hello, world! 👋");
  });
});
