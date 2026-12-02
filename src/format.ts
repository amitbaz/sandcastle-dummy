/**
 * Format a name in title case.
 *
 * Trims the name, collapses runs of spaces to one, and capitalizes the first
 * letter of each space-separated word, lowercasing the rest.
 *
 * @param name - The name to format, e.g. "  ada   LOVELACE ".
 * @returns The formatted name, e.g. "Ada Lovelace".
 */
export function titleCase(name: string): string {
  return name
    .trim()
    .split(" ")
    .filter((word) => word !== "")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}
