/** Read a single-quoted pattern literal, including doubled apostrophes. */
export function readQuotedLiteral(pattern: string, start: number): [string, number] {
  let index = start + 1;
  if (pattern[index] === "'") return ["'", index + 1];

  let literal = "";
  while (index < pattern.length) {
    const character = pattern[index++];
    if (character === "'") {
      if (pattern[index] !== "'") break;
      index++;
    }
    literal += character;
  }
  return [literal, index];
}
