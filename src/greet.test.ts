import { describe, it, expect } from "vitest";
import { farewell, greet } from "./greet.ts";

describe("greet", () => {
  it("greets a given name", () => {
    expect(greet("Vite")).toBe("Hello, Vite!");
  });

  it("falls back to a default greeting", () => {
    expect(greet()).toBe("Hello, world!");
  });
});

describe("farewell", () => {
  it("says goodbye to a given name", () => {
    expect(farewell("Vite")).toBe("Goodbye, Vite!");
  });

  it("falls back to a default farewell", () => {
    expect(farewell()).toBe("Goodbye, world!");
  });
});
