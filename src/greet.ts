import { titleCase } from "./format.ts";

/**
 * Build a friendly greeting message.
 *
 * @param name - Who to greet. Defaults to "world".
 * @returns A greeting string, e.g. "Hello, world!".
 */
export function greet(name = "world"): string {
  return `Hello, ${name}!`;
}

/**
 * Build a friendly farewell message.
 *
 * @param name - Who to say goodbye to, formatted with `titleCase`. Defaults to "world" (shown as "World").
 * @returns A farewell string, e.g. "Goodbye, Ada Lovelace!".
 */
export function farewell(name = "world"): string {
  return `Goodbye, ${titleCase(name)}!`;
}
