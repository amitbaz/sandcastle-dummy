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
 * Uppercase text and add a trailing exclamation mark.
 *
 * @param text - The text to shout. Used as given, without trimming.
 * @returns The text uppercased with a trailing "!", e.g. "HI!".
 */
export function shout(text: string): string {
  return `${text.toUpperCase()}!`;
}

/**
 * Turn text into a quiet whisper.
 *
 * @param text - The text to whisper.
 * @returns The text lowercased with "..." appended, e.g. "hello...".
 */
export function whisper(text: string): string {
  return `${text.toLowerCase()}...`;
}
