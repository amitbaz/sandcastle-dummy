import { describe, it, expect } from "vitest";
import { greet } from "./greet.ts";

describe("greet", () => {
  it("greets a given name", () => {
    expect(greet("Vite")).toBe("Hello, Vite!");
  });

  it("returns an empty string when no name is given", () => {
    expect(greet()).toBe("");
  });

  it("returns an empty string when the name is undefined", () => {
    expect(greet(undefined)).toBe("");
  });
});
