import { describe, it, expect } from "vitest";
import { greet } from "./greet.ts";
import { isGreeting } from "./isGreeting.ts";

describe("isGreeting", () => {
  it("accepts what greet returns for a name", () => {
    expect(isGreeting(greet("Ada"))).toBe(true);
  });

  it("accepts the default greeting", () => {
    expect(isGreeting(greet())).toBe(true);
  });

  it("rejects an empty name", () => {
    expect(isGreeting("Hello, !")).toBe(false);
  });

  it("rejects a whitespace-only name", () => {
    expect(isGreeting("Hello,  !")).toBe(false);
  });

  it("accepts a name containing an exclamation mark", () => {
    expect(isGreeting("Hello, Ada!!")).toBe(true);
  });

  it("accepts a name containing a newline", () => {
    expect(isGreeting("Hello, a\nb!")).toBe(true);
  });

  it("accepts a name with inner and surrounding spaces", () => {
    expect(isGreeting(greet(" Ada Lovelace "))).toBe(true);
  });

  it("rejects the wrong case", () => {
    expect(isGreeting("hello, Ada!")).toBe(false);
  });

  it("rejects a missing exclamation mark", () => {
    expect(isGreeting("Hello, Ada")).toBe(false);
  });

  it("rejects a missing comma or space", () => {
    expect(isGreeting("Hello Ada!")).toBe(false);
    expect(isGreeting("Hello,Ada!")).toBe(false);
  });

  it("rejects extra text before or after", () => {
    expect(isGreeting("Oh, Hello, Ada!")).toBe(false);
    expect(isGreeting("Hello, Ada! Bye")).toBe(false);
  });

  it("rejects the empty string", () => {
    expect(isGreeting("")).toBe(false);
  });

  it("rejects a bare prefix", () => {
    expect(isGreeting("Hello,")).toBe(false);
  });
});
