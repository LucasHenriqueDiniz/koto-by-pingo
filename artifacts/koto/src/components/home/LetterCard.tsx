import { Link } from 'wouter';
import { Sheet } from '@/components/kit';
import { Art } from '@/components/scene/Art';
import { useStrings } from '../../contexts/LocaleContext';

/** Pingo's letter on the home: how many questions wait, the way in, and "not today". */
export function LetterCard({ questions, onSkip }: { questions: number; onSkip: () => void }) {
  const t = useStrings().app.home.letter;
  return (
    <Sheet as="section" tape="red" aria-labelledby="home-letter" className="hm-letter" data-testid="home-letter">
      <Art name="desk-letter" />
      <div>
        <h2 id="home-letter" className="pn">{t.title}</h2>
        <p>{t.text(questions)}</p>
      </div>
      <div className="hm-letter-ways">
        <Link href="/trilha/cartinha" className="pg-btn" data-testid="home-letter-open">{t.open}</Link>
        <button type="button" onClick={onSkip} className="pg-link cursor-pointer" data-testid="home-letter-skip">{t.skip}</button>
      </div>
    </Sheet>
  );
}
