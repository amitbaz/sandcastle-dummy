/**
 * Build initials from a name.
 *
 * @param name - The name, with words separated by one or more spaces.
 * @returns The first letter of each word in upper case, e.g. "AL" for "ada lovelace". A blank name gives "".
 */
export function initials(name: string): string {
  return name
    .split(" ")
    .filter((word) => word.length > 0)
    .map((word) => word[0].toUpperCase())
    .join("");
}
