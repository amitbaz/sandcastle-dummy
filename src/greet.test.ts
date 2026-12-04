import { describe, it, expect } from "vitest";
import { greet, whisper } from "./greet.ts";

describe("greet", () => {
  it("greets a given name", () => {
    expect(greet("Vite")).toBe("Hello, Vite!");
  });

  it("falls back to a default greeting", () => {
    expect(greet()).toBe("Hello, world!");
  });
});

describe("whisper", () => {
  it("whispers a given name in lower case", () => {
    expect(whisper("Amit")).toBe("hello, amit!");
  });

  it("falls back to a default whisper", () => {
    expect(whisper()).toBe("hello, world!");
  });
});
