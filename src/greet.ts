/**
 * Build a friendly greeting message.
 *
 * @param name - Who to greet. Defaults to "world".
 * @returns A greeting string, e.g. "Hello, world! 👋".
 */
export function greet(name = "world"): string {
  return `Hello, ${name}! 👋`;
}
