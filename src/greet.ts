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
 * Build a quiet greeting message: the greeting from `greet`, in lower case.
 *
 * @param name - Who to greet. Defaults to "world".
 * @returns A lower-case greeting string, e.g. "hello, world!".
 */
export function whisper(name = "world"): string {
  return greet(name).toLowerCase();
}
