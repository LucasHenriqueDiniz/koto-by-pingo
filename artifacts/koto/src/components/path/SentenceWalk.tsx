import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { Sticker } from '../practice/Sticker';
import { useSpeak } from '../../hooks/useSpeak';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { usePlatform } from '../../contexts/PlatformContext';
import type { PathExample, WalkStop } from '../../types/path';
import { speakable } from './speakable';

const STEP_MS = 1100;

/** The gate where a sentence arrives: its predicate. */
function Gate() {
  return (
    <svg viewBox="0 0 100 44" aria-hidden="true">
      <path d="M3 5Q50 13 97 5L95 15Q50 21 5 15Z" />
      <path d="M14 25h72v7H14zM20 16h9v28h-9zM71 16h9v28h-9z" />
    </svg>
  );
}

/** "わたしは" with its は marked: the piece the sign talks about. */
function Words({ words, sign }: { words: string; sign?: string }) {
  if (!sign || !words.endsWith(sign)) return words;
  return <>{words.slice(0, -sign.length)}<b>{sign}</b></>;
}

/**
 * A sentence as a walk (docs/claude/lesson-style.md): each word is a stop, its particle the sign over it, the predicate the
 * gate at the end. A tap takes Pingo to a stop and says what the word does; the button walks the whole sentence aloud.
 */
export function SentenceWalk({ sentence, stops }: { sentence: PathExample; stops: WalkStop[] }) {
  const t = useStrings().path.lesson;
  const { locale } = useLocale();
  const { speech } = usePlatform();
  const speak = useSpeak();
  const [at, setAt] = useState<number | null>(null);
  const [left, setLeft] = useState<number | null>(null);
  const road = useRef<HTMLOListElement>(null);
  const timers = useRef<number[]>([]);

  // How many letters stand side by side, a sign taking the room of 4.5: on a phone their size comes from it (lesson.css).
  const letters = stops.reduce((total, { words }) => total + Math.max(4.5, ...words.split(' ').map(word => word.length)), 0);

  const stop = () => timers.current.forEach(window.clearTimeout);
  useEffect(() => stop, []);

  useLayoutEffect(() => {
    if (at === null) return;
    const place = () => {
      const here = road.current?.children[at] as HTMLElement | undefined;
      if (here) setLeft(here.offsetLeft + here.offsetWidth / 2);
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [at]);

  const walk = () => {
    stop();
    timers.current = stops.map((_, i) => window.setTimeout(() => setAt(i), i * STEP_MS));
    speak(speakable(sentence), 0.85);
  };

  return (
    <div className="pl-walk" data-testid="sentence-walk">
      <div className="pl-walk-scene">
        <ol ref={road} style={{ '--letters': letters } as CSSProperties}>
          {stops.map((step, i) => (
            <li key={i} data-role={step.role}>
              <button type="button" aria-pressed={at === i} onClick={() => { stop(); speech.stop(); setAt(i); }}>
                <span className="pl-walk-sign">
                  {step.role === 'arrival' && <Gate />}
                  {step.role === 'shortcut' && <b aria-hidden="true">→</b>}
                  {step.sign && <b lang="ja">{step.sign}</b>}
                  <small>{step.label ?? (step.role === 'arrival' ? t.arrival : t.hidden)}</small>
                </span>
                <span lang="ja" className="pl-walk-words"><Words words={step.words} sign={step.sign} /></span>
                <span className="pl-walk-gloss">{step.gloss}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="pl-walk-road" aria-hidden="true">
          <span key={at} className="pl-walk-pingo" style={left === null ? undefined : { left }}><Sticker pose="happy" /></span>
        </div>
      </div>
      <p className="font-bold">{sentence.translation[locale]}</p>
      <p role="status" className="pl-walk-text">{at === null ? t.walkHint : stops[at].text}</p>
      <button type="button" className="pg-btn pg-btn-primary justify-self-start" onClick={walk}>
        <MaterialIcon name="volume_up" size={22} />
        {t.walk}
      </button>
    </div>
  );
}
