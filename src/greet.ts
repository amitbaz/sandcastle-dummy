/**
 * Build a friendly greeting message.
 *
 * @param name - Who to greet. When omitted, there is no one to greet.
 * @returns A greeting string, e.g. "Hello, Vite!", or "" when no name is given.
 */
export function greet(name?: string): string {
  if (name === undefined) return "";
  return `Hello, ${name}!`;
}
