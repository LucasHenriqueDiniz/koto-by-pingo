/**
 * Row ids that come out the same every time the same history is sent.
 *
 * A client sends again what it has when an answer got lost, so the ids cannot be random: each record
 * would be stored a second time. A record is the user plus what identifies it, plus its position among
 * the records of the request that share that key, because the word builder records one kana twice in the
 * same millisecond for a word like "ちち".
 */
export function stableIds(userId: string): (...key: string[]) => string {
  const seen = new Map<string, number>();
  return (...key) => {
    const base = [userId, ...key].join(':');
    const position = seen.get(base) ?? 0;
    seen.set(base, position + 1);
    return `${base}:${position}`;
  };
}
