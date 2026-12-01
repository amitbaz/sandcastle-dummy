/**
 * Build a friendly farewell message.
 *
 * @param name - Who to say goodbye to. Defaults to "world".
 * @param punctuation - What ends the message. Defaults to "!".
 * @returns A farewell string, e.g. "Goodbye, world!".
 */
export function farewell(name = "world", punctuation = "!"): string {
  return `Goodbye, ${name}${punctuation}`;
}
