/** A piece of a sentence: up to a space or a comma, which go with it. */
const PIECE = /[^\s、。]+[\s、。]*|[\s、。]+/g;

/**
 * A sentence in Japanese whose lines end between words. The lessons write a space between them, and a piece as short as
 * a line of a phone stays whole; a longer one, as in the texts of the exams, breaks where the browser finds a phrase.
 */
export function Japanese({ text }: { text: string }) {
  return (text.match(PIECE) ?? []).map((piece, i) => (piece.trim().length > 10 ? <span key={i} className="nb-phrases">{piece}</span> : piece));
}
