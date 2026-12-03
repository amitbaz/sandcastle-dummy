import { greet } from "./greet.ts";
import {
  type Theme,
  readStoredTheme,
  resolveInitialTheme,
  toggleTheme,
  writeStoredTheme,
} from "./theme.ts";

/** `window.localStorage`, or undefined if the browser blocks access to it. */
function getLocalStorage(): Storage | undefined {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

function applyTheme(theme: Theme, button: HTMLButtonElement): void {
  document.documentElement.dataset.theme = theme;
  button.textContent = `Switch to ${toggleTheme(theme)} theme`;
}

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.innerHTML = `<h1>${greet("Vite")}</h1>`;

  const storage = getLocalStorage();
  const prefersDark =
    window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  let theme = resolveInitialTheme(readStoredTheme(storage), prefersDark);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "theme-toggle";
  button.addEventListener("click", () => {
    theme = toggleTheme(theme);
    applyTheme(theme, button);
    writeStoredTheme(storage, theme);
  });

  applyTheme(theme, button);
  app.append(button);
}
