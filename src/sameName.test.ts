import { describe, it, expect } from "vitest";
import { sameName } from "./greet.ts";

describe("sameName", () => {
  it("ignores case for accented Latin letters", () => {
    expect(sameName("ÉMILE", "émile")).toBe(true);
  });

  it("folds ß against SS", () => {
    expect(sameName("STRASSE", "straße")).toBe(true);
  });

  it("treats precomposed and combining accents as the same", () => {
    expect(sameName("émile", "émile")).toBe(true);
  });

  it("keeps accents significant", () => {
    expect(sameName("Emile", "Émile")).toBe(false);
  });

  it("ignores surrounding spaces", () => {
    expect(sameName("  Émile ", "Émile")).toBe(true);
  });

  it("ignores case in Greek, including final sigma", () => {
    expect(sameName("ΟΔΥΣΣΕΥΣ", "οδυσσευς")).toBe(true);
  });

  it("ignores case in Cyrillic", () => {
    expect(sameName("ИВАН", "иван")).toBe(true);
  });

  it("tells different names apart", () => {
    expect(sameName("Ivan", "Iván")).toBe(false);
    expect(sameName("Anna", "Hanna")).toBe(false);
  });

  it("treats two blank strings as the same", () => {
    expect(sameName("", "   ")).toBe(true);
  });
});
