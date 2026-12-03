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
  it("lowercases the text and appends an ellipsis", () => {
    expect(whisper("HELLO World")).toBe("hello world...");
  });

  it("returns just the ellipsis for an empty string", () => {
    expect(whisper("")).toBe("...");
  });
});
