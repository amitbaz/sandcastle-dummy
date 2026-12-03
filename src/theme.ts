/** A colour theme for the page. */
export type Theme = "light" | "dark";

/** The `localStorage` key the user's chosen theme is saved under. */
export const THEME_STORAGE_KEY = "theme";

/** The parts of `Storage` the theme helpers use, so tests can pass a fake. */
export type ThemeStorage = Pick<Storage, "getItem" | "setItem">;

/** Whether a value is a recognized theme. */
function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

/**
 * Pick the theme to show on load.
 *
 * @param stored - The raw saved value, if any. Unrecognized values are ignored.
 * @param prefersDark - Whether the OS asks for a dark colour scheme.
 * @returns The saved theme if valid, else the OS preference, else light.
 */
export function resolveInitialTheme(
  stored: string | null | undefined,
  prefersDark: boolean,
): Theme {
  if (isTheme(stored)) return stored;
  return prefersDark ? "dark" : "light";
}

/** The other theme: light becomes dark and dark becomes light. */
export function toggleTheme(current: Theme): Theme {
  return current === "dark" ? "light" : "dark";
}

/** Read the saved theme value. Returns null if storage is missing or throws. */
export function readStoredTheme(
  storage: ThemeStorage | undefined,
): string | null {
  try {
    return storage?.getItem(THEME_STORAGE_KEY) ?? null;
  } catch {
    return null;
  }
}

/** Save the theme. Does nothing if storage is missing or throws. */
export function writeStoredTheme(
  storage: ThemeStorage | undefined,
  theme: Theme,
): void {
  try {
    storage?.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage is full or disabled; the theme still applies for this session.
  }
}
