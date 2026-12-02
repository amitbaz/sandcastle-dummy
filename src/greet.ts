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
 * Greet several people at once.
 *
 * @param names - Who to greet, in order.
 * @returns One greeting per name, joined by newlines. Empty string for no names.
 */
export function greetAll(names: string[]): string {
  return names.map((name) => greet(name)).join("\n");
}
