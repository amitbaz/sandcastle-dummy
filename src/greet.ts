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
 * Build a greeting message in upper case.
 *
 * @param name - Who to shout at. Defaults to "world".
 * @returns The greeting from `greet`, upper-cased, e.g. "HELLO, WORLD!".
 */
export function shout(name = "world"): string {
  return greet(name).toUpperCase();
}
