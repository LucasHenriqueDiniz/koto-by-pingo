import { useMemo, useState, type ReactNode } from 'react';
import { Link, useParams } from 'wouter';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { JlptDataCredit } from '../components/vocabulary/JlptDataCredit';
import { SessionBar } from '../components/practice/SessionBar';
import { PracticeHead, PracticeLayout, PingoTip, SessionCard } from '../components/practice/PracticeLayout';
import { ChoiceList } from '../components/practice/ChoiceList';
import { AnswerBar, NextButton, useFeedbackTitle } from '../components/practice/AnswerBar';
import { Sticker } from '../components/practice/Sticker';
import { usePageSEO } from '../hooks/usePageSEO';
import { useJlptList } from '../hooks/useJlptList';
import type { Tone } from '../constants/tones';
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
      className="w-11 h-11 rounded-full border-2 border-pg-sky-line bg-pg-sky-wash flex items-center justify-center text-pg-sky-ink hover:brightness-95 transition"
      aria-label={label}
    >
      <MaterialIcon name="volume_up" size={22} />
    </button>
  );
}

function CardFace({ item }: { item: StudyItem }) {
  const t = useStrings().jlpt.study;
  return (
    <div className="grid justify-items-center gap-1.5 text-center">
      <p lang="ja" className="font-japanese text-6xl leading-tight text-foreground">{item.front}</p>
      {item.reading && <p lang="ja" className="font-japanese text-lg font-bold text-(--color-text-secondary)">{item.reading}</p>}
      {item.romaji && <p className="text-sm font-bold font-mono text-(--color-text-secondary)">{item.romaji}</p>}
      <p className="text-xl font-black text-pg-sky-ink">{item.meaning}</p>
      <div className="pt-1">
        <SpeakButton text={item.speak} label={t.listen(item.front)} />
      </div>
    </div>
  );
}

/**
 * A study round as a question page of the family: the phone's session bar, the question in a column
 * and, from 1024px, the rail with the round's progress and the way out.
 */
function StudyFrame({
  title,
  topic,
  progress,
  onQuit,
  children,
}: {
  title: string;
  topic: string;
  progress: { current: number; total: number };
  onQuit: () => void;
  children: ReactNode;
}) {
  const strings = useStrings();
  const t = strings.jlpt.study;
  const practice = strings.practice;

  useRegisterActiveSession(true, { focus: true });

  return (
    <div>
      <SessionBar exit={{ onClick: onQuit }} progress={progress} />
      <PracticeLayout
        aside={
          <>
            <SessionCard heading={title} label={t.count(progress.current, progress.total)} progress={progress}>
              <button type="button" onClick={onQuit} className="pg-btn pg-btn-ghost" data-testid="study-quit">
                <MaterialIcon name="close" size={18} />
                {t.quit}
              </button>
            </SessionCard>
            <PingoTip>{practice.tips.review}</PingoTip>
          </>
        }
      >
        <PracticeHead title={title} topic={topic} />
        {children}
      </PracticeLayout>
    </div>
  );
}

/** "Learn new": the cards one at a time, before the quiz. */
function ShowCards({ title, items, onDone, onQuit }: { title: string; items: StudyItem[]; onDone: () => void; onQuit: () => void }) {
  const t = useStrings().jlpt.study;
  const [index, setIndex] = useState(0);
  const last = index + 1 === items.length;
  return (
    <StudyFrame title={title} topic={t.showTitle} progress={{ current: index + 1, total: items.length }} onQuit={onQuit}>
      <div className="grid gap-[18px]" data-testid="study-show">
        <div key={items[index].id} className="pg-statement py-8 animate-in fade-in duration-200">
          <CardFace item={items[index]} />
        </div>
        <AnswerBar outcome={null} hint={t.count(index + 1, items.length)}>
          <button
            type="button"
            onClick={() => (last ? onDone() : setIndex(index + 1))}
            autoFocus
            className="pg-btn pg-btn-primary"
            data-testid="study-show-next"
          >
            {last ? t.showStart : t.showNext}
            <MaterialIcon name="arrow_forward" size={20} />
          </button>
        </AnswerBar>
      </div>
    </StudyFrame>
  );
}

/**
 * One round of meaning questions. Only the first answer to a card schedules it; a card answered wrong
 * comes back at the end of the round until it is answered right.
 */
function QuizRound({
  title,
  items,
  pool,
  deck,
  onFirstAnswer,
  onFinish,
  onQuit,
}: {
  title: string;
  items: StudyItem[];
  pool: StudyItem[];
  deck: Deck;
  onFirstAnswer: (id: string, correct: boolean) => void;
  onFinish: (right: number) => void;
  onQuit: () => void;
}) {
  const strings = useStrings();
  const t = strings.jlpt.study;
  const p = strings.practice;
  const [queue, setQueue] = useState<StudyItem[]>(() => shuffle(items));
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answered, setAnswered] = useState<ReadonlySet<string>>(() => new Set());
  const [right, setRight] = useState(0);

  const item = queue[index];
  // `index` is a dependency so a card that comes back gets a fresh set of options.
  const options = useMemo(() => optionsFor(item, pool), [item, index, pool]);
  const outcome = selected === null ? null : selected === item.meaning ? 'correct' : 'wrong';
  const feedbackTitle = useFeedbackTitle(outcome, index);
  const done = Math.min(answered.size + (selected === null ? 1 : 0), items.length);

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
    <StudyFrame title={title} topic={t.decks[deck]} progress={{ current: done, total: items.length }} onQuit={onQuit}>
      <div className="grid gap-[18px]" data-testid="study-quiz">
        <div className="pg-statement py-6 lg:py-8">
          {selected === null ? (
            <p key={`${item.id}-${index}`} lang="ja" className="font-japanese text-6xl leading-tight text-foreground text-center animate-in fade-in zoom-in-95 duration-200">
              {item.front}
            </p>
          ) : (
            <CardFace item={item} />
          )}
        </div>

        <ChoiceList
          key={`${item.id}-${index}`}
          legend={deck === 'words' ? t.questionWord : t.questionKanji}
          choices={options.map(option => ({ id: option, label: option, 'data-testid': 'study-option' }))}
          selectedId={selected}
          correctId={item.meaning}
          onPick={choose}
        />

        <AnswerBar
          outcome={outcome}
          hint={p.pickHint}
          title={feedbackTitle}
          message={outcome === 'wrong' ? `${p.answerWas(item.meaning)} ${t.comesBack}` : p.correctMessage}
        >
          {outcome && (
            <NextButton
              outcome={outcome}
              onClick={advance}
              label={index + 1 < queue.length ? t.next : t.finish}
              data-testid="study-next"
            />
          )}
        </AnswerBar>
      </div>
    </StudyFrame>
  );
}

/** /vocabulario/jlpt/:level/estudar — learn a level's words and kanji ten at a time, then review them on a Leitner schedule. */
export function JlptStudyPage() {
  const params = useParams<{ level: string }>();
  const allStrings = useStrings();
  const strings = allStrings.jlpt;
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
      <div className="max-w-6xl mx-auto px-5 lg:px-10 py-16 text-center grid gap-3 justify-items-center">
        <h1 className="pg-h2">{strings.list.notFoundTitle}</h1>
        <p className="pg-lead">{strings.list.notFoundBody}</p>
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
      <div className="py-12 text-center grid gap-3 justify-items-center">
        <p className="text-[15px] font-semibold text-(--color-text-secondary)">{strings.list.loadError}</p>
        <button type="button" onClick={retry} className="pg-btn pg-btn-sky pg-btn-small">
          {strings.list.retry}
        </button>
      </div>
    ) : (
      <p className="py-12 text-center text-[15px] font-semibold text-(--color-text-secondary)" role="status">{strings.list.loading}</p>
    );
  } else if (phase.kind === 'show') {
    return (
      <ShowCards
        title={t.title(label)}
        items={phase.items}
        onDone={() => setPhase({ kind: 'quiz', items: phase.items, startedAt: new Date().toISOString(), learning: true })}
        onQuit={() => setPhase({ kind: 'overview' })}
      />
    );
  } else if (phase.kind === 'quiz') {
    return (
      <QuizRound
        title={t.title(label)}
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
      <section className="pg-panel justify-items-center text-center" data-testid="study-done">
        <Sticker pose="celebrate" className="w-24 h-auto" />
        <h2 className="pg-panel-title">{t.doneTitle}</h2>
        <p className="text-lg font-black text-pg-green-ink">{t.doneScore(phase.right, phase.total)}</p>
        <p className="text-[15px] font-semibold text-(--color-text-secondary)">{phase.learning ? t.doneNextLearn : t.doneNext}</p>
        <button
          type="button"
          onClick={() => setPhase({ kind: 'overview' })}
          className="pg-btn pg-btn-primary"
          data-testid="study-again"
        >
          {t.again}
        </button>
      </section>
    );
  } else {
    const statItems: [string, number, Tone | undefined][] = [
      [t.stats.learned, stats.learned, 'green'],
      [t.stats.started, stats.started, 'sky'],
      [t.stats.due, stats.due, 'beak'],
      [t.stats.unseen, stats.total - stats.started, undefined],
    ];
    body = (
      <section className="pg-panel" aria-labelledby="study-deck-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="study-deck-title" className="pg-panel-title">
            <MaterialIcon name="style" filled size={26} className="text-pg-grape" />
            {t.decks[deck]}
          </h2>
        <div role="tablist" className="flex gap-2">
          {(['words', 'kanji'] as const).map(id => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={deck === id}
              onClick={() => setDeck(id)}
              className="pg-chip whitespace-nowrap"
              data-testid={`study-deck-${id}`}
            >
              {t.decks[id]}
            </button>
          ))}
        </div>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {statItems.map(([name, value, tone]) => (
            <div key={name} className="pg-tile" data-tone={tone}>
              <dd className="order-1 text-[24px] font-black leading-tight tabular-nums text-(--tone-ink,inherit)">{value}</dd>
              <dt className="order-2 text-[12px] font-extrabold text-(--color-text-secondary)">{name}</dt>
            </div>
          ))}
        </dl>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            disabled={due.length === 0}
            onClick={() => setPhase({ kind: 'quiz', items: pick(due), startedAt: new Date().toISOString(), learning: false })}
            className="pg-btn pg-btn-primary"
            data-testid="study-review"
          >
            {t.review(due.length)}
          </button>
          {fresh.length > 0 ? (
            <button
              type="button"
              onClick={() => setPhase({ kind: 'show', items: pick(fresh) })}
              className="pg-btn pg-btn-sky"
              data-testid="study-learn"
            >
              {t.learnNew(fresh.length)}
            </button>
          ) : (
            <p className="text-[15px] font-semibold text-(--color-text-secondary) self-center">{t.allStarted}</p>
          )}
        </div>

        <div className="grid gap-2 rounded-[18px] border-2 border-pg-line bg-pg-ice p-4 text-[15px] font-medium text-(--color-text-secondary) leading-relaxed">
          <p>{t.howItWorks}</p>
          <p>{t.localOnly}</p>
        </div>
      </section>
    );
  }

  return (
    <div>
      <PageHeader
        title={t.title(label)}
        description={t.description}
        crumbs={[
          { label: allStrings.common.nav.home, href: '/' },
          { label: allStrings.common.nav.vocabulary, href: '/vocabulario' },
          { label: `JLPT ${label}`, href: `/vocabulario/jlpt/${level}` },
          { label: strings.list.studyLink },
        ]}
      />
      <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-page pg-page-narrow">
        {body}
        <Link href={`/vocabulario/jlpt/${level}`} className="pg-chip hover:border-pg-sky-line w-fit">
          <MaterialIcon name="list_alt" size={16} />
          {t.backToList(label)}
        </Link>
        <JlptDataCredit />
      </div>
    </div>
  );
}
