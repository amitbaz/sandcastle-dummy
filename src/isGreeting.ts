const PREFIX = "Hello, ";
const SUFFIX = "!";

/**
 * Check whether a text is a greeting, as built by greet().
 *
 * @param text - The text to check.
 * @returns True when text is "Hello, <name>!" with a non-blank name, e.g. "Hello, Ada!".
 */
export function isGreeting(text: string): boolean {
  if (text.length < PREFIX.length + SUFFIX.length) return false;
  if (!text.startsWith(PREFIX) || !text.endsWith(SUFFIX)) return false;
  const name = text.slice(PREFIX.length, text.length - SUFFIX.length);
  return name.trim() !== "";
}
