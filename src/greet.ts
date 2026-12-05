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
 * Greet several people in one message.
 *
 * @param names - Who to greet. Each name is trimmed; blank names are skipped,
 *   and a name repeated (ignoring case) is greeted once, at its first position.
 * @returns One greeting per name joined with a space, e.g.
 *   "Hello, Ann! Hello, Bo!". Falls back to greet()'s default when no names
 *   are left.
 */
export function greetAll(names: string[]): string {
  const seen = new Set<string>();
  const greetings: string[] = [];
  for (const raw of names) {
    const name = raw.trim();
    const key = name.toLowerCase();
    if (name === "" || seen.has(key)) continue;
    seen.add(key);
    greetings.push(greet(name));
  }
  return greetings.length > 0 ? greetings.join(" ") : greet();
}
