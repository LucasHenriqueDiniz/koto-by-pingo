import { stepGlyph } from '../../data/path/glyph';
import type { PathOutlineStep } from '../../types/path';

/** Small kana that never start a line. */
const LEANS = /[ゃゅょっァィゥェォャュョッー]/;

/** Four characters or more go in two lines of the square, as a child would write them. */
function linesOf(glyph: string): string[] {
  const characters = [...glyph];
  if (characters.length < 4) return [glyph];
  let half = Math.ceil(characters.length / 2);
  if (LEANS.test(characters[half])) half += 1;
  return [characters.slice(0, half).join(''), characters.slice(half).join('')];
}

/** The Japanese a step is about, as big as its square takes. */
export function StepGlyph({ step }: { step: PathOutlineStep }) {
  const lines = linesOf(stepGlyph(step));
  const longest = Math.max(...lines.map(line => [...line].length));
  const size = lines.length > 1 ? Math.min(33, 84 / longest) : Math.min(58, 88 / longest);
  return (
    <span lang="ja" className="nb-glyph" aria-hidden="true" style={{ fontSize: `${size}cqw`, lineHeight: 1.12 }}>
      {lines.map(line => <span key={line} className="block">{line}</span>)}
    </span>
  );
}
