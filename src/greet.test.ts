import { describe, it, expect } from "vitest";
import { greet } from "./greet.ts";

describe("greet", () => {
  it("greets a given name", () => {
    expect(greet("Vite")).toBe("Hello, Vite! Welcome aboard.");
  });

  it("falls back to a default greeting", () => {
    expect(greet()).toBe("Hello, world! Welcome aboard.");
  });
});
