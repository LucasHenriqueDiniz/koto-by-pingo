const JAPANESE = '[\\u3040-\\u30ff\\u4e00-\\u9fff〜…]';
/** "e をさかいに:": an expression, with the little word that leads to it and the mark that closes it. */
const EXPRESSION = new RegExp(`((?:\\b(?:e|a|and|to) )?${JAPANESE}+[,:.?!]?)`);

/** The name of a step, where a line never ends in the middle of a Japanese expression or on the "e" before it. */
export function StepTitle({ text }: { text: string }) {
  return text.split(EXPRESSION).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));
}
