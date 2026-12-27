var e=`/** \`cards\` with one card in column \`to\` at \`index\`, counted among that column's cards without the moved one. The same array when nothing changes. */
export function moveCard<T extends { id: string; column: string }>(cards: readonly T[], { id, to, index }: { id: string; to: string; index: number }): readonly T[] {
  const card = cards.find((c) => c.id === id);
  if (!card) return cards;
  const rest = cards.filter((c) => c !== card);
  const target = rest.filter((c) => c.column === to);
  const at = Math.max(0, Math.min(index, target.length));
  if (card.column === to && cards.filter((c) => c.column === to).indexOf(card) === at) return cards;
  const before = at < target.length ? rest.indexOf(target[at]) : target.length ? rest.indexOf(target[at - 1]) + 1 : rest.length;
  return [...rest.slice(0, before), card.column === to ? card : { ...card, column: to }, ...rest.slice(before)];
}
`;export{e as default};