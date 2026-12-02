/**
 * Build an excited greeting message.
 *
 * @param name - Who to greet. Defaults to "world".
 * @returns An excited greeting string, e.g. "Hi, world!!!".
 */
export function excited(name = "world"): string {
  return `Hi, ${name}!!!`;
}
