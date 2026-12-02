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

/**
 * Build one friendly greeting for several people.
 *
 * @param names - Who to greet. Each name is title-cased. An empty list greets "world".
 * @returns A greeting string, e.g. "Hello, Ann, Bob and Cy!".
 */
export function greetAll(names: string[]): string {
  if (names.length === 0) return greet();
  const formatted = names.map(titleCase);
  const last = formatted.pop()!;
  return greet(formatted.length > 0 ? `${formatted.join(", ")} and ${last}` : last);
}
