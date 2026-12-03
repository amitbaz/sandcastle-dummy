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
  it("uppercases the text and adds an exclamation mark", () => {
    expect(shout("hello")).toBe("HELLO!");
  });

  it("returns just an exclamation mark for an empty string", () => {
    expect(shout("")).toBe("!");
  });

  it("does not trim the input", () => {
    expect(shout(" hi ")).toBe(" HI !");
  });
});
