var e=`/** \`tags\` with the words of \`text\` after them: split at commas and new lines, trimmed, without repeats (case aside), up to \`max\`. */
export function addTags(tags: readonly string[], text: string, max = Infinity): string[] {
  const out = [...tags];
  const seen = new Set(tags.map((t) => t.toLowerCase()));
  for (const tag of text.split(/[,\\n]/).map((t) => t.trim())) {
    if (!tag || seen.has(tag.toLowerCase()) || out.length >= max) continue;
    seen.add(tag.toLowerCase());
    out.push(tag);
  }
  return out;
}
`;export{e as default};