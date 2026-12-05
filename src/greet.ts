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
 * Say whether two names are the same name as a person would read them.
 *
 * Surrounding whitespace, letter case (in any script, including ß against SS)
 * and Unicode encoding (precomposed against combining accents) do not matter.
 * Accents do: "Emile" and "Émile" are different names.
 *
 * @returns true when both names fold to the same key.
 */
export function sameName(a: string, b: string): boolean {
  return nameKey(a) === nameKey(b);
}

function nameKey(name: string): string {
  // Upper-case before lower-casing so that ß and SS fold to the same letters.
  return name.trim().normalize("NFD").toUpperCase().toLowerCase().normalize("NFC");
}
