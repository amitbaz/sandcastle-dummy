import { describe, it, expect } from "vitest";
import { SIGN_OFF_PHRASE, signOff } from "./signoff.ts";

describe("signOff", () => {
  it("follows the approved phrase with the given name", () => {
    expect(signOff("Vite")).toBe(`${SIGN_OFF_PHRASE}, Vite`);
  });
});
