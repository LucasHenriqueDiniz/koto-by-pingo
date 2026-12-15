import { useMemo, useState, type ReactNode } from 'react';
import { Link, useParams } from 'wouter';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { JlptDataCredit } from '../components/vocabulary/JlptDataCredit';
import { usePageSEO } from '../hooks/usePageSEO';
import { useJlptList } from '../hooks/useJlptList';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { usePlatform } from '../contexts/PlatformContext';
import { useRegisterActiveSession } from '../contexts/ActiveSessionContext';
import { JLPT_LISTS, isJlptListLevel } from '../data/jlptLists';
import { meaningIn, type Locale } from '../strings/locale';
import { shuffle } from '../utils/scoring';
import { answerCard, dateKey, deckStats, dueCards, newCard, unseenCards, type ReviewCard } from '../services/review/leitner';
import { getReviewCards, kanjiCardId, saveReviewCards, wordCardId } from '../services/review/review.local';
import { saveSession } from '../services/progress/progress.local';
import type { JlptListData } from '../types/jlpt';

type Deck = 'words' | 'kanji';

/** One card of a deck, already in the reader's language. */
interface StudyItem {
  id: string;
  /** What the question shows: the word as written, or the kanji. */
  front: string;
  /** Shown after the answer: the kana of a word, or the on and kun readings of a kanji. */
  reading: string;
  romaji?: string;
  meaning: string;
  /** What the speaker reads aloud. */
  speak: string;
}

type Phase =
  | { kind: 'overview' }
  | { kind: 'show'; items: StudyItem[] }
  | { kind: 'quiz'; items: StudyItem[]; startedAt: string; learning: boolean }
  | { kind: 'done'; right: number; total: number; learning: boolean };

function itemsFor(data: JlptListData, deck: Deck, locale: Locale): StudyItem[] {
  if (deck === 'words') {
    return data.words.map(word => ({
      id: wordCardId(data.level, word.id),
      front: word.written,
      reading: word.written === word.kana ? '' : word.kana,
      romaji: word.romaji,
      meaning: meaningIn(word, locale),
      speak: word.kana,
    }));
  }
  return data.kanji.map(item => ({
    id: kanjiCardId(item.character),
    front: item.character,
    reading: [item.onyomi.join('、'), item.kunyomi.join('、')].filter(Boolean).join(' · '),
    meaning: meaningIn(item, locale),
    speak: item.kunyomi[0]?.replace(/[（）().-]/g, '') ?? item.onyomi[0] ?? item.character,
  }));
}

/** The right meaning and three others from the same deck, in random order. */
function optionsFor(item: StudyItem, pool: StudyItem[]): string[] {
  const others = new Set<string>();
  for (const candidate of shuffle(pool)) {
    if (candidate.meaning !== item.meaning) others.add(candidate.meaning);
    if (others.size === 3) break;
  }
  return shuffle([item.meaning, ...others]);
}

function SpeakButton({ text, label }: { text: string; label: string }) {
  const { speech } = usePlatform();
  return (
    <button
      type="button"
      onClick={() => speech.speak(text, 0.85)}
      className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-[--color-text-secondary] hover:border-primary hover:text-primary transition-colors"
      aria-label={label}
    >
      <MaterialIcon name="volume_up" size={20} />
    </button>
  );
}

function CardFace({ item }: { item: StudyItem }) {
  const t = useStrings().jlpt.study;
  return (
    <div className="text-center space-y-2">
      <p lang="ja" className="font-japanese text-5xl font-bold text-foreground">{item.front}</p>
      {item.reading && <p lang="ja" className="font-japanese text-lg text-[--color-text-secondary]">{item.reading}</p>}
      {item.romaji && <p className="text-sm font-mono text-[--color-text-secondary]">{item.romaji}</p>}
      <p className="text-base font-semibold text-foreground">{item.meaning}</p>
      <div className="flex justify-center pt-1">
        <SpeakButton text={item.speak} label={t.listen(item.front)} />
      </div>
    </div>
  );
}

/** "Learn new": the cards one at a time, before the quiz. */
function ShowCards({ items, onDone }: { items: StudyItem[]; onDone: () => void }) {
  const t = useStrings().jlpt.study;
  const [index, setIndex] = useState(0);
  const last = index + 1 === items.length;
  return (
    <section className="bg-card border border-card-border rounded-2xl p-6 space-y-6" data-testid="study-show">
      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.12em] text-[--color-text-secondary]">
        <span>{t.showTitle}</span>
        <span>{t.count(index + 1, items.length)}</span>
      </div>
      <CardFace item={items[index]} />
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => (last ? onDone() : setIndex(index + 1))}
          className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity"
          data-testid="study-show-next"
        >
          {last ? t.showStart : t.showNext}
        </button>
      </div>
    </section>
  );
}

/**
 * One round of meaning questions. Only the first answer to a card schedules it; a card answered wrong
 * comes back at the end of the round until it is answered right.
 */
function QuizRound({
  items,
  pool,
  deck,
  onFirstAnswer,
  onFinish,
  onQuit,
}: {
  items: StudyItem[];
  pool: StudyItem[];
  deck: Deck;
  onFirstAnswer: (id: string, correct: boolean) => void;
  onFinish: (right: number) => void;
  onQuit: () => void;
}) {
  const t = useStrings().jlpt.study;
  const [queue, setQueue] = useState<StudyItem[]>(() => shuffle(items));
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answered, setAnswered] = useState<ReadonlySet<string>>(() => new Set());
  const [right, setRight] = useState(0);

  useRegisterActiveSession(true);

  const item = queue[index];
  // `index` is a dependency so a card that comes back gets a fresh set of options.
  const options = useMemo(() => optionsFor(item, pool), [item, index, pool]);
  const isRight = selected !== null && selected === item.meaning;

  const choose = (option: string) => {
    if (selected !== null) return;
    setSelected(option);
    const correct = option === item.meaning;
    if (!answered.has(item.id)) {
      setAnswered(prev => new Set(prev).add(item.id));
      if (correct) setRight(r => r + 1);
      onFirstAnswer(item.id, correct);
    }
    if (!correct) setQueue(prev => [...prev, item]);
  };

  const advance = () => {
    if (index + 1 < queue.length) {
      setIndex(index + 1);
      setSelected(null);
      return;
    }
    onFinish(right);
  };

  return (
    <section className="bg-card border border-card-border rounded-2xl p-6 space-y-5" data-testid="study-quiz">
      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.12em] text-[--color-text-secondary]">
        <span>{deck === 'words' ? t.questionWord : t.questionKanji}</span>
        <span>{t.count(Math.min(answered.size + (selected === null ? 1 : 0), items.length), items.length)}</span>
      </div>

      {selected === null ? (
        <p lang="ja" className="font-japanese text-5xl font-bold text-foreground text-center py-4">{item.front}</p>
      ) : (
        <CardFace item={item} />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {options.map(option => {
          let cls = 'border-border bg-background hover:bg-muted';
          if (selected !== null) {
            if (option === item.meaning) cls = 'border-[#2F9E44] bg-[#DCFCE7] text-[#166534]';
            else if (option === selected) cls = 'border-[#E5484D] bg-[#FFE5E7] text-[#B4232A]';
            else cls = 'border-border bg-background opacity-50';
          }
          return (
            <button
              key={option}
              type="button"
              onClick={() => choose(option)}
              disabled={selected !== null}
              className={`border-2 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all ${cls}`}
              data-testid="study-option"
            >
              {option}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="space-y-3 text-center">
          <p className={`text-sm font-bold flex items-center justify-center gap-1.5 ${isRight ? 'text-[#00846d]' : 'text-[#ba1a1a]'}`}>
            <MaterialIcon name={isRight ? 'check_circle' : 'error'} filled size={18} />
            {isRight ? t.correct : t.wrong}
          </p>
          <button
            type="button"
            onClick={advance}
            autoFocus
            className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity"
            data-testid="study-next"
          >
            {index + 1 < queue.length ? t.next : t.finish}
          </button>
        </div>
      )}

      <div className="text-center">
        <button type="button" onClick={onQuit} className="text-xs font-semibold text-[--color-text-secondary] hover:text-foreground underline">
          {t.quit}
        </button>
      </div>
    </section>
  );
}

/** /vocabulario/jlpt/:level/estudar — learn a level's words and kanji ten at a time, then review them on a Leitner schedule. */
export function JlptStudyPage() {
  const params = useParams<{ level: string }>();
  const strings = useStrings().jlpt;
  const t = strings.study;
  const { locale } = useLocale();
  const level = isJlptListLevel(params.level) ? params.level : undefined;
  const summary = JLPT_LISTS.find(item => item.level === level);
  const label = level?.toUpperCase() ?? '';
  const { data, failed, retry } = useJlptList(level);
  const [deck, setDeck] = useState<Deck>('words');
  const [cards, setCards] = useState<Record<string, ReviewCard>>(() => getReviewCards());
  const [phase, setPhase] = useState<Phase>({ kind: 'overview' });

  usePageSEO(summary ? t.seoTitle(label) : strings.list.notFoundTitle, summary ? t.seoDescription(label) : undefined, {
    notFound: !summary,
  });

  const items = useMemo(() => (data ? itemsFor(data, deck, locale) : []), [data, deck, locale]);
  const ids = useMemo(() => items.map(item => item.id), [items]);
  const byId = useMemo(() => new Map(items.map(item => [item.id, item])), [items]);
  const today = dateKey(new Date());
  const stats = deckStats(cards, ids, today);
  const due = dueCards(cards, ids, today);
  const fresh = unseenCards(cards, ids);

  if (!level || !summary) {
    return (
      <div className="max-w-6xl mx-auto px-5 lg:px-10 py-16 text-center space-y-3">
        <h1 className="font-heading text-2xl font-bold text-foreground">{strings.list.notFoundTitle}</h1>
        <p className="text-sm text-[--color-text-secondary]">{strings.list.notFoundBody}</p>
      </div>
    );
  }

  const recordAnswer = (id: string, correct: boolean) => {
    const day = dateKey(new Date());
    const next = answerCard(cards[id] ?? newCard(day), correct, day);
    saveReviewCards({ [id]: next });
    setCards(prev => ({ ...prev, [id]: next }));
  };

  const finish = (right: number, total: number, startedAt: string, learning: boolean) => {
    saveSession({
      module: deck === 'words' ? 'vocabulary' : 'kanji',
      startedAt,
      endedAt: new Date().toISOString(),
      itemsCount: total,
      correctCount: right,
    });
    setPhase({ kind: 'done', right, total, learning });
  };

  const pick = (list: string[]) => list.map(id => byId.get(id)).filter((item): item is StudyItem => item !== undefined);

  let body: ReactNode;
  if (!data) {
    body = failed ? (
      <div className="py-12 text-center space-y-3">
        <p className="text-sm text-[--color-text-secondary]">{strings.list.loadError}</p>
        <button type="button" onClick={retry} className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-bold">
          {strings.list.retry}
        </button>
      </div>
    ) : (
      <p className="py-12 text-center text-sm text-[--color-text-secondary]" role="status">{strings.list.loading}</p>
    );
  } else if (phase.kind === 'show') {
    body = <ShowCards items={phase.items} onDone={() => setPhase({ kind: 'quiz', items: phase.items, startedAt: new Date().toISOString(), learning: true })} />;
  } else if (phase.kind === 'quiz') {
    body = (
      <QuizRound
        items={phase.items}
        pool={items}
        deck={deck}
        onFirstAnswer={recordAnswer}
        onFinish={right => finish(right, phase.items.length, phase.startedAt, phase.learning)}
        onQuit={() => setPhase({ kind: 'overview' })}
      />
    );
  } else if (phase.kind === 'done') {
    body = (
      <section className="bg-card border border-card-border rounded-2xl p-6 space-y-3 text-center" data-testid="study-done">
        <MaterialIcon name="check_circle" filled size={40} className="text-[#00846d]" />
        <h2 className="font-heading text-xl font-bold text-foreground">{t.doneTitle}</h2>
        <p className="text-sm text-foreground">{t.doneScore(phase.right, phase.total)}</p>
        <p className="text-sm text-[--color-text-secondary]">{phase.learning ? t.doneNextLearn : t.doneNext}</p>
        <button
          type="button"
          onClick={() => setPhase({ kind: 'overview' })}
          className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity"
          data-testid="study-again"
        >
          {t.again}
        </button>
      </section>
    );
  } else {
    const statItems: [string, number][] = [
      [t.stats.learned, stats.learned],
      [t.stats.started, stats.started],
      [t.stats.due, stats.due],
      [t.stats.unseen, stats.total - stats.started],
    ];
    body = (
      <div className="space-y-6">
        <div role="tablist" className="inline-flex bg-card border border-border rounded-full p-1 gap-0.5">
          {(['words', 'kanji'] as const).map(id => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={deck === id}
              onClick={() => setDeck(id)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                deck === id ? 'bg-primary text-primary-foreground font-extrabold' : 'text-[--color-text-secondary] font-semibold hover:text-foreground'
              }`}
              data-testid={`study-deck-${id}`}
            >
              {t.decks[id]}
            </button>
          ))}
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {statItems.map(([name, value]) => (
            <div key={name} className="bg-card border border-card-border rounded-2xl px-4 py-3">
              <dt className="text-xs font-semibold text-[--color-text-secondary]">{name}</dt>
              <dd className="font-heading text-2xl font-bold text-foreground">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            disabled={due.length === 0}
            onClick={() => setPhase({ kind: 'quiz', items: pick(due), startedAt: new Date().toISOString(), learning: false })}
            className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
            data-testid="study-review"
          >
            {t.review(due.length)}
          </button>
          {fresh.length > 0 ? (
            <button
              type="button"
              onClick={() => setPhase({ kind: 'show', items: pick(fresh) })}
              className="px-6 py-3 rounded-full border border-border bg-background font-bold text-sm text-foreground hover:border-primary hover:text-primary transition-colors"
              data-testid="study-learn"
            >
              {t.learnNew(fresh.length)}
            </button>
          ) : (
            <p className="text-sm text-[--color-text-secondary] self-center">{t.allStarted}</p>
          )}
        </div>

        <div className="max-w-3xl space-y-2 text-sm text-[--color-text-secondary] leading-relaxed">
          <p>{t.howItWorks}</p>
          <p>{t.localOnly}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title={t.title(label)} description={t.description} />
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {body}
        <Link href={`/vocabulario/jlpt/${level}`} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
          <MaterialIcon name="list_alt" size={16} />
          {t.backToList(label)}
        </Link>
        <JlptDataCredit />
      </div>
    </div>
  );
}
