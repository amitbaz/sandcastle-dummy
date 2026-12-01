/**
 * Build a friendly farewell message.
 *
 * @param name - Who to say goodbye to. Defaults to "world".
 * @returns A farewell string, e.g. "Goodbye, world!".
 */
export function farewell(name = "world"): string {
  return `Goodbye, ${name}!`;
}
