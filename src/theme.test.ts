import { describe, it, expect } from "vitest";
import {
  THEME_STORAGE_KEY,
  readStoredTheme,
  resolveInitialTheme,
  toggleTheme,
  writeStoredTheme,
} from "./theme.ts";
import indexHtml from "../index.html?raw";

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
    data,
  };
}

const throwingStorage = {
  getItem: (): string | null => {
    throw new Error("storage disabled");
  },
  setItem: (): void => {
    throw new Error("storage disabled");
  },
};

describe("resolveInitialTheme", () => {
  it("uses a stored light theme over the system preference", () => {
    expect(resolveInitialTheme("light", true)).toBe("light");
  });

  it("uses a stored dark theme over the system preference", () => {
    expect(resolveInitialTheme("dark", false)).toBe("dark");
  });

  it("follows the system preference when nothing is stored", () => {
    expect(resolveInitialTheme(null, true)).toBe("dark");
    expect(resolveInitialTheme(null, false)).toBe("light");
  });

  it("ignores an unrecognized stored value", () => {
    expect(resolveInitialTheme("purple", true)).toBe("dark");
    expect(resolveInitialTheme("", false)).toBe("light");
    expect(resolveInitialTheme("DARK", false)).toBe("light");
  });
});

describe("toggleTheme", () => {
  it("switches light to dark and back", () => {
    expect(toggleTheme("light")).toBe("dark");
    expect(toggleTheme("dark")).toBe("light");
  });
});

describe("readStoredTheme", () => {
  it("reads the value under the theme key", () => {
    const storage = memoryStorage({ [THEME_STORAGE_KEY]: "dark" });
    expect(readStoredTheme(storage)).toBe("dark");
  });

  it("returns null when nothing is stored", () => {
    expect(readStoredTheme(memoryStorage())).toBeNull();
  });

  it("returns null when storage is unavailable", () => {
    expect(readStoredTheme(undefined)).toBeNull();
  });

  it("returns null when storage throws", () => {
    expect(readStoredTheme(throwingStorage)).toBeNull();
  });
});

describe("writeStoredTheme", () => {
  it("saves the theme under the theme key", () => {
    const storage = memoryStorage();
    writeStoredTheme(storage, "dark");
    expect(storage.data.get(THEME_STORAGE_KEY)).toBe("dark");
  });

  it("round-trips through readStoredTheme and resolveInitialTheme", () => {
    const storage = memoryStorage();
    writeStoredTheme(storage, "dark");
    expect(resolveInitialTheme(readStoredTheme(storage), false)).toBe("dark");
  });

  it("does not throw when storage is unavailable or throws", () => {
    expect(() => writeStoredTheme(undefined, "dark")).not.toThrow();
    expect(() => writeStoredTheme(throwingStorage, "dark")).not.toThrow();
  });
});

describe("index.html pre-paint script", () => {
  it("reads the same storage key as the theme module", () => {
    expect(indexHtml).toContain(`getItem("${THEME_STORAGE_KEY}")`);
  });
});
