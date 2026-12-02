import { describe, it, expect } from "vitest";
import { slogan } from "./slogan.ts";

describe("slogan", () => {
  it("prefixes the name with the approved welcome slogan", () => {
    expect(slogan("Vite")).toBe("Welcome aboard, Vite");
  });
});
