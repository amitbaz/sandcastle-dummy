import { describe, it, expect } from "vitest";
import { cheer } from "./cheer.ts";

describe("cheer", () => {
  it("cheers a given name", () => {
    expect(cheer("Vite")).toBe("Go, Vite, go!");
  });

  it("falls back to a default cheer", () => {
    expect(cheer()).toBe("Go, world, go!");
  });
});
