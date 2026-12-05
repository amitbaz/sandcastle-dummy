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
 * Build the greeting message in upper case.
 *
 * @param name - Who to shout at. Defaults to "world", as in `greet`.
 * @returns The greeting in upper case, e.g. "HELLO, WORLD!".
 */
export function shout(name?: string): string {
  return greet(name).toUpperCase();
}
