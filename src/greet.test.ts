import { describe, it, expect } from "vitest";
import { greet, shout } from "./greet.ts";

describe("greet", () => {
  it("greets a given name", () => {
    expect(greet("Vite")).toBe("Hello, Vite!");
  });

  it("falls back to a default greeting", () => {
    expect(greet()).toBe("Hello, world!");
  });
});

describe("shout", () => {
  it("shouts the greeting for a given name", () => {
    expect(shout("Amit")).toBe("HELLO, AMIT!");
  });

  it("falls back to shouting the default greeting", () => {
    expect(shout()).toBe("HELLO, WORLD!");
  });
});
