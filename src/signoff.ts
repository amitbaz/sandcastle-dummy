/**
 * The sign-off phrase approved by the brand team.
 *
 * PLACEHOLDER: the approved phrase is not recorded in the repository.
 * Replace this value once the brand team confirms it.
 */
export const SIGN_OFF_PHRASE = "TODO: approved sign-off phrase";

/**
 * Build a sign-off message.
 *
 * @param name - Who to sign off to.
 * @returns The approved sign-off phrase followed by the name, e.g. "<phrase>, Vite".
 */
export function signOff(name: string): string {
  return `${SIGN_OFF_PHRASE}, ${name}`;
}
