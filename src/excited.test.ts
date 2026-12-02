import { describe, it, expect } from "vitest";
import { excited } from "./excited.ts";

describe("excited", () => {
  it("excitedly greets a given name", () => {
    expect(excited("Vite")).toBe("Hi, Vite!!!");
  });

  it("falls back to greeting the world", () => {
    expect(excited()).toBe("Hi, world!!!");
  });
});
