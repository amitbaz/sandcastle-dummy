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
 * @param name - Who to say goodbye to. Defaults to "world".
 * @returns A farewell string, e.g. "Goodbye, world!".
 */
export function farewell(name = "world"): string {
  return `Goodbye, ${name}!`;
}
