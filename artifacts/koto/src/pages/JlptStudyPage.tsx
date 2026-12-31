import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, useParams } from 'wouter';
import { NumberNotes, PageTop, Sheet, Surface } from '../components/kit';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { JlptDataCredit } from '../components/vocabulary/JlptDataCredit';
import { VoiceButton } from '../components/voice/VoiceButton';
import { SessionBar } from '../components/practice/SessionBar';
import { PracticeHead, PracticeLayout, PingoTip, SessionCard } from '../components/practice/PracticeLayout';
import { Ask, AskSheet, Squares } from '../components/practice/Ask';
import { ChoiceList } from '../components/practice/ChoiceList';
import { AnswerBar, NextButton, useFeedbackTitle } from '../components/practice/AnswerBar';
import { Sticker } from '../components/practice/Sticker';
import { usePageSEO } from '../hooks/usePageSEO';
import { useJlptList } from '../hooks/useJlptList';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { usePlatform } from '../contexts/PlatformContext';
import { useSpeak } from '../hooks/useSpeak';
import { useTopOf } from '../hooks/useTopOf';
import { useRegisterActiveSession } from '../contexts/ActiveSessionContext';
import { JLPT_LISTS, isJlptListLevel } from '../data/jlptLists';
import { meaningIn, type Locale } from '../strings/locale';
import { kanjiSpoken } from '../utils/jlpt';
import { shuffle } from '../utils/scoring';
import { INTERVAL_DAYS, answerCard, boxCounts, dateKey, deckStats, dueCards, newCard, unseenCards, type ReviewCard } from '../services/review/leitner';
import { getReviewCards, kanjiCardId, saveReviewCards, wordCardId } from '../services/review/review.local';
import { saveSession } from '../services/progress/progress.local';
import type { Spoken } from '../services/voice/voiceFile';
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
  speak: Spoken;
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
      speak: { say: word.kana, written: word.written },
    }));
  }
  return data.kanji.map(item => ({
    id: kanjiCardId(item.character),
    front: item.character,
    reading: [item.onyomi.join('、'), item.kunyomi.join('、')].filter(Boolean).join(' · '),
    meaning: meaningIn(item, locale),
    speak: kanjiSpoken(item),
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

function SpeakButton({ line, label }: { line: Spoken; label: string }) {
  const speak = useSpeak();
  return (
    <button
      type="button"
      onClick={() => speak(line, 0.85)}
      className="pg-key"
      aria-label={label}
    >
      <MaterialIcon name="volume_up" size={26} />
    </button>
  );
}

function CardFace({ item }: { item: StudyItem }) {
  const t = useStrings().jlpt.study;
  const count = Array.from(item.front).length;
  return (
    <div className="nb-ask" data-card data-long={count > 2 || undefined}>
      <AskSheet count={count} outcome={null} answer={null} note={item.reading ? <span lang="ja">{item.reading}</span> : item.romaji}>
        <Squares text={item.front} />
      </AskSheet>
      <div className="grid gap-1 content-center justify-items-center text-center md:justify-items-start md:text-left">
        {item.reading && <p lang="ja" className="sr-only">{item.reading}</p>}
        <p className="text-[28px] lg:text-[38px] font-black leading-tight text-balance">{item.meaning}</p>
        {item.romaji && <p className="font-hand text-[24px] text-(--color-text-secondary)">{item.romaji}</p>}
        <SpeakButton line={item.speak} label={t.listen(item.front)} />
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
    <div className="k-page k-session">
      <SessionBar exit={{ onClick: onQuit }} progress={progress} />
      <PracticeLayout
        paper
        aside={
          <>
            <SessionCard heading={title} label={t.count(progress.current, progress.total)} progress={progress}>
              <button type="button" onClick={onQuit} className="pg-btn" data-testid="study-quit">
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
  useTopOf(index);
  const last = index + 1 === items.length;
  return (
    <StudyFrame title={title} topic={t.showTitle} progress={{ current: index + 1, total: items.length }} onQuit={onQuit}>
      <div className="grid gap-[18px]" data-testid="study-show">
        <CardFace key={items[index].id} item={items[index]} />
        <VoiceButton className="justify-self-start" />
        <AnswerBar outcome={null} hint={t.count(index + 1, items.length)}>
          <button
            // Another button on the last card: the second half of a double tap does not start the quiz (utils/taps.ts).
            key={last ? 'start' : 'next'}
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
  useTopOf(index);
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
        <Ask
          key={`${item.id}-${index}`}
          text={item.front}
          answer={item.reading ? <span lang="ja">{item.reading}</span> : item.romaji}
          outcome={outcome}
        >
          <div className="grid gap-2">
            <ChoiceList
              legend={deck === 'words' ? t.questionWord : t.questionKanji}
              choices={options.map(option => ({ id: option, label: option, 'data-testid': 'study-option' }))}
              selectedId={selected}
              correctId={item.meaning}
              onPick={choose}
            />
            {selected !== null && (
              <div className="flex items-center gap-2">
                <SpeakButton line={item.speak} label={t.listen(item.front)} />
                {item.reading && <span lang="ja" className="font-japanese text-xl">{item.reading}</span>}
                {item.romaji && <span className="font-hand text-[21px] text-(--color-text-secondary)">{item.romaji}</span>}
              </div>
            )}
            {selected !== null && <VoiceButton className="justify-self-start" />}
          </div>
        </Ask>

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
  const { isAuthenticated } = usePlatform().accounts.useCurrentUser();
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
  useTopOf(phase.kind);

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
      <div className="k-page">
        <Surface on="wood" last>
          <Sheet className="k-lost">
            <h1 className="pg-h2">{strings.list.notFoundTitle}</h1>
            <p className="pg-lead">{strings.list.notFoundBody}</p>
          </Sheet>
        </Surface>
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
      <Sheet className="py-12 text-center grid gap-3 justify-items-center">
        <p className="text-(--color-text-secondary)">{strings.list.loadError}</p>
        <button type="button" onClick={retry} className="pg-btn">
          {strings.list.retry}
        </button>
      </Sheet>
    ) : (
      <Sheet role="status" aria-label={strings.list.loading} className="grid gap-6 lg:grid-cols-2 lg:gap-16">
        <div className="grid gap-5"><span className="pg-skeleton h-9 w-1/2" /><span className="pg-skeleton h-9" /><span className="pg-skeleton h-14 w-3/5" /></div>
        <span className="pg-skeleton h-48" />
      </Sheet>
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
      <Sheet as="section" tape="gold" className="grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-9 items-center" data-testid="study-done">
        <Sticker pose="celebrate" className="w-36 lg:w-48 h-auto max-sm:mx-auto" />
        <div className="grid gap-3 justify-items-start">
          <h2 className="pg-h2">{t.doneTitle}</h2>
          <p className="nb-score" aria-hidden="true">{phase.right}<small>/{phase.total}</small></p>
          <p className="font-bold">{t.doneScore(phase.right, phase.total)}</p>
          <p className="text-(--color-text-secondary)">{phase.learning ? t.doneNextLearn : t.doneNext}</p>
          <button type="button" onClick={() => setPhase({ kind: 'overview' })} className="pg-btn pg-btn-primary mt-1" data-testid="study-again">
            {t.again}
          </button>
        </div>
      </Sheet>
    );
  } else {
    const boxes = boxCounts(cards, ids);
    const fullest = Math.max(1, ...boxes);
    body = (
      <div className="k-pair items-start">
        <Sheet as="section" tape="red" className="grid gap-6" aria-labelledby="study-deck-title">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="study-deck-title" className="pg-section-title">{t.decks[deck]}</h2>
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

          <NumberNotes
            items={[
              { value: stats.learned, label: t.stats.learned },
              { value: stats.started, label: t.stats.started },
              { value: stats.due, label: t.stats.due },
              { value: stats.total - stats.started, label: t.stats.unseen },
            ]}
          />

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              disabled={due.length === 0}
              onClick={() => setPhase({ kind: 'quiz', items: pick(due), startedAt: new Date().toISOString(), learning: false })}
              className={`pg-btn ${due.length > 0 ? 'pg-btn-primary' : ''}`}
              data-testid="study-review"
            >
              {t.review(due.length)}
            </button>
            {fresh.length > 0 ? (
              <button
                type="button"
                onClick={() => setPhase({ kind: 'show', items: pick(fresh) })}
                className={`pg-btn ${due.length > 0 ? '' : 'pg-btn-primary'}`}
                data-testid="study-learn"
              >
                {t.learnNew(fresh.length)}
              </button>
            ) : (
              <p className="text-(--color-text-secondary) self-center">{t.allStarted}</p>
            )}
          </div>
        </Sheet>

        <Sheet as="section" tape="blue" className="grid gap-4" aria-labelledby="study-boxes">
          <h2 id="study-boxes" className="pg-section-title">{t.boxesTitle}</h2>
          <ol className="nb-table" style={{ '--cols': boxes.length } as CSSProperties}>
            {boxes.map((count, i) => (
              <li key={i}>
                <span className="nb-cell" aria-label={t.boxLabel(count, INTERVAL_DAYS[i + 1])} role="img">
                  <span className="nb-square nb-square-plain overflow-hidden">
                    <span className="absolute inset-x-0 bottom-0 bg-pg-red-wash border-t border-pg-red-line transition-[height] duration-500" style={{ height: count > 0 ? `${20 + (count / fullest) * 80}%` : 0 }} hidden={count === 0} />
                    <span className={`relative font-hand text-[clamp(20px,5vw,30px)] leading-none ${count > 0 ? 'text-pg-red-ink' : 'text-(--color-text-secondary)'}`}>{count}</span>
                  </span>
                  <span className="nb-reading">{t.days(INTERVAL_DAYS[i + 1])}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="leading-relaxed">{t.howItWorks}</p>
          <p className="text-(--color-text-secondary)">{isAuthenticated ? t.inAccount : t.localOnly}</p>
        </Sheet>
      </div>
    );
  }

  return (
    <div className="k-page">
      <PageTop
        title={t.title(label)}
        lead={t.description}
        crumbs={[
          { label: allStrings.common.nav.home, href: '/' },
          { label: allStrings.common.nav.vocabulary, href: '/vocabulario' },
          { label: `JLPT ${label}`, href: `/vocabulario/jlpt/${level}` },
          { label: strings.list.studyLink },
        ]}
        pose="happy"
      />
      <Surface on="floor" last>
        {body}
        <Link href={`/vocabulario/jlpt/${level}`} className="pg-btn">{t.backToList(label)}</Link>
        <Sheet className="w-fit!"><JlptDataCredit /></Sheet>
      </Surface>
    </div>
  );
}
