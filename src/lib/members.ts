// Members the group has not confirmed yet are stored as "Integrante A".."Integrante E".
// Returns that letter, or undefined for a real name.
export function placeholderLetter(name: string): string | undefined {
  return name.match(/^Integrante\s+(\p{L})$/iu)?.[1];
}
