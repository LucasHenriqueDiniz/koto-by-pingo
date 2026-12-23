import { Link, useLocation } from 'wouter';
import { KanaSquare } from '@/components/notebook/KanaTable';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { LANDING_ASSETS } from '@/constants/landingAssets';
import { useLocale, useStrings } from '@/contexts/LocaleContext';
import { allKana } from '@/data/kana';
import { stepGlyph } from '@/data/path/glyph';
import { PATH_OUTLINE } from '@/data/path/outline';
import type { KanaState } from '@/hooks/useKanaMarks';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useSpeak } from '@/hooks/useSpeak';
import type { Strings } from '@/strings';
import type { KanaTrainingMode } from '@/types/kana';

/** The whole path in one list: a line per level, with its number of steps. */
export function LevelsSection() {
  const t = useStrings().landing.levels;
  const { locale } = useLocale();
  return (
    <section aria-labelledby="landing-levels" className="grid gap-5">
      <div className="grid gap-1.5">
        <h2 id="landing-levels" className="pg-h2">{t.title}</h2>
        <p className="text-(--color-text-secondary)">
          {t.text}{' '}
          <Link href="/trilha/nivelamento" className="font-bold text-foreground underline decoration-pg-red decoration-2 underline-offset-4">{t.placement}</Link>.
        </p>
      </div>
      <ol className="lg:grid lg:grid-cols-2 lg:gap-x-16 border-t border-pg-line-2 lg:[&>li:nth-child(2)]:border-t lg:[&>li:nth-child(2)]:-mt-px [&>li]:border-pg-line-2">
        {PATH_OUTLINE.map(level => (
          <li key={level.id} className="border-b">
            <Link href={`/trilha#path-level-${level.id}`} className="grid grid-cols-[54px_minmax(0,1fr)_auto] items-baseline gap-x-2 py-3 hover:bg-pg-ice">
              <span className="font-hand text-[27px] leading-none text-pg-red-ink">{level.badge}</span>
              <strong className="font-hand text-[19px] leading-snug">{level.title[locale]}</strong>
              <span className="text-[15px] text-(--color-text-secondary) whitespace-nowrap">{t.steps(level.steps.length)}</span>
              {/* What the level teaches, in its own words. */}
              <span lang="ja" aria-hidden="true" className="col-start-2 col-span-2 h-[1.5em] overflow-hidden text-[17px] text-(--color-text-secondary) flex flex-wrap gap-x-4">
                {[...new Set(level.steps.map(stepGlyph))].slice(0, 9).map(glyph => <span key={glyph}>{glyph}</span>)}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

const WORDS: { word: string; kana: string; romaji: keyof Strings['landing']['vocabPreview'] }[] = [
  { word: '犬', kana: 'いぬ', romaji: 'inu' },
  { word: '猫', kana: 'ねこ', romaji: 'neko' },
  { word: '本', kana: 'ほん', romaji: 'hon' },
];

/** Three first words as a school notebook has them: the kanji in its square and the kana down the margin. */
export function WordsSection() {
  const landing = useStrings().landing;
  const listen = useStrings().path.step.listen;
  const t = landing.words;
  const speak = useSpeak();
  return (
    <section aria-labelledby="landing-words" className="grid gap-5">
      <div className="grid gap-1.5">
        <h2 id="landing-words" className="pg-h2">{t.title}</h2>
        <p className="max-w-[58ch] text-(--color-text-secondary)">{t.text}</p>
      </div>
      <ul className="grid grid-cols-3">
        {WORDS.map(({ word, kana, romaji }) => (
          <li key={word} className="min-w-0">
            <button type="button" onClick={() => speak(word, 0.85)} aria-label={`${listen(word)}, ${landing.vocabPreview[romaji]}`} className="group block w-full text-left cursor-pointer">
              <span lang="ja" className="nb-word -mr-px group-hover:bg-pg-ice">
                <span className="nb-square text-[clamp(56px,17vw,190px)]">{word}</span>
                <span className="text-[17px] lg:text-[34px]">{kana}</span>
              </span>
              <span className="flex items-start justify-between gap-1 pt-2.5 pl-0.5 pr-2 lg:pr-5 text-[15.5px] lg:text-[17px] leading-snug text-(--color-text-secondary)">
                <span>
                  <strong className="block text-[17px] lg:text-xl text-foreground">{landing.vocabPreview[romaji]}</strong>
                  {romaji}
                </span>
                <MaterialIcon name="volume_up" size={22} className="text-pg-red-ink mt-0.5" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Link href="/vocabulario" className="pg-link justify-self-start">
        {t.open}
        <MaterialIcon name="arrow_forward" size={19} />
      </Link>
    </section>
  );
}

const DEMO_MODES: { id: keyof Strings['landing']['lessonDemo']['modes']; mode: KanaTrainingMode; icon: MaterialIconName }[] = [
  { id: 'quiz', mode: 'multiple_choice', icon: 'quiz' },
  { id: 'typing', mode: 'typing', icon: 'keyboard' },
  { id: 'listening', mode: 'listening', icon: 'hearing' },
];

const MORE_MODES: { id: keyof Strings['landing']['studyModes']; mode: KanaTrainingMode }[] = [
  { id: 'flashcards', mode: 'flashcards' },
  { id: 'matching', mode: 'matching_pairs' },
  { id: 'wordBuilder', mode: 'word_builder' },
  { id: 'tracing', mode: 'tracing' },
];

/** What can be trained: each area, and the ways to practise the kana, one tap away. */
export function TrainingSection() {
  const [, navigate] = useLocation();
  const [, setKanaMode] = useLocalStorage<KanaTrainingMode>('kana_train_mode', 'typing');
  const copy = useStrings().landing;
  const start = (mode: KanaTrainingMode) => {
    setKanaMode(mode);
    navigate('/kana/treinar');
  };
  const areas = [
    { href: '/kana', glyph: 'あ', title: copy.learningPath.kana.title, text: copy.learningPath.kana.description },
    { href: '/vocabulario', glyph: '本', title: copy.learningPath.vocabulary.title, text: copy.learningPath.vocabulary.description },
    { href: '/kanji', glyph: '字', title: copy.hero.strip.kanji, text: '' },
    { href: '/simulados', glyph: '問', title: copy.hero.strip.exams, text: '' },
  ];
  return (
    <section aria-labelledby="landing-training" className="grid gap-5">
      <h2 id="landing-training" className="pg-h2">{copy.hero.stripLabel}</h2>
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6 lg:gap-x-8">
        {areas.map(area => (
          <li key={area.href}>
            <Link href={area.href} className="group grid gap-2.5 content-start h-full">
              <span className="block w-24 lg:w-32 border border-pg-line-2 group-hover:bg-pg-ice transition-colors">
                <span lang="ja" className="nb-square font-japanese text-[56px] lg:text-[76px] leading-none">{area.glyph}</span>
              </span>
              <span>
                <strong className="block text-lg leading-snug group-hover:underline underline-offset-4">{area.title}</strong>
                {area.text && <span className="block text-[15.5px] leading-snug text-(--color-text-secondary)">{area.text}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="grid gap-x-16 lg:grid-cols-2 pt-4">
        <div className="grid content-start gap-1.5">
          <h3 className="pg-section-title">{copy.learningPath.studyModes.title}</h3>
          <p className="text-(--color-text-secondary)">{copy.learningPath.studyModes.description}</p>
          <ul className="flex flex-wrap gap-2 pt-2.5">
            {MORE_MODES.map(({ id, mode }) => (
              <li key={id}><button type="button" className="pg-chip min-h-11 px-3.5 cursor-pointer hover:bg-pg-ice" onClick={() => start(mode)}>{copy.studyModes[id]}</button></li>
            ))}
          </ul>
        </div>
        <ul className="pg-ruled max-lg:mt-4">
          {DEMO_MODES.map(({ id, mode, icon }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => start(mode)}
                className="grid grid-cols-[32px_minmax(0,1fr)_auto] items-center gap-x-3 w-full min-h-[66px] text-left cursor-pointer hover:bg-pg-ice"
              >
                <MaterialIcon name={icon} size={25} />
                <span>
                  <strong className="block leading-snug">{copy.lessonDemo.modes[id].title}</strong>
                  <span className="block text-[15.5px] leading-snug text-(--color-text-secondary)">{copy.lessonDemo.modes[id].description}</span>
                </span>
                <MaterialIcon name="arrow_forward" size={20} className="text-pg-red-ink" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STEPS = ['choosePath', 'practice', 'comeBack'] as const;
const STATES: KanaState[] = ['new', 'learning', 'weak', 'mastered'];
const VOWELS = allKana.slice(0, STATES.length);

/** How it works in three steps, and how the notebook shows it: a kana from pencil to stamp. */
export function HowSection() {
  const copy = useStrings().landing;
  const states = useStrings().notebook.table.states;
  return (
    <section id="how-works" aria-labelledby="landing-how" className="grid gap-7 scroll-mt-20">
      <div className="grid gap-1.5">
        <h2 id="landing-how" className="pg-h2">{copy.howItWorks.title}</h2>
        <p className="text-(--color-text-secondary)">{copy.howItWorks.subtitle}</p>
      </div>
      <ol className="grid gap-6 lg:grid-cols-3 lg:gap-12">
        {STEPS.map((id, i) => (
          <li key={id} className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-2">
            <span className="font-hand text-[38px] leading-[0.95] text-pg-red-ink">{i + 1}</span>
            <div>
              <h3 className="text-xl leading-snug">{copy.howItWorks.steps[id].title}</h3>
              <p className="mt-1 text-(--color-text-secondary) leading-relaxed">{copy.howItWorks.steps[id].description}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-16 lg:items-center pt-3">
        <div className="grid gap-1.5">
          <h3 className="pg-section-title">{copy.gamification.title}</h3>
          <p className="text-(--color-text-secondary)">{copy.gamification.reviewTitle}</p>
        </div>
        <ul className="grid grid-cols-4 pr-px">
          {STATES.map((state, i) => (
            <li key={state} className="text-center">
              <span className="nb-cell" data-state={state} aria-hidden="true">
                <KanaSquare kana={VOWELS[i]} mark={{ state, attempts: 0, correct: 0 }} />
              </span>
              <span className="block pt-2.5 text-[15px] leading-tight">{states[state]}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const FEATURES = ['noSignUp', 'language', 'focus', 'accuracy', 'modes', 'charts'] as const;

export function FeaturesSection() {
  const copy = useStrings().landing.features;
  return (
    <section aria-labelledby="landing-features" className="grid gap-5">
      <h2 id="landing-features" className="pg-h2">{copy.title}</h2>
      <dl className="grid lg:grid-cols-2 lg:gap-x-16 border-t border-pg-line-2 lg:[&>div:nth-child(2)]:border-t lg:[&>div:nth-child(2)]:-mt-px [&>div]:border-pg-line-2">
        {FEATURES.map(id => (
          <div key={id} className="border-b py-4">
            <dt className="text-[17px] font-bold">{copy.items[id].title}</dt>
            <dd className="mt-0.5 text-(--color-text-secondary) leading-relaxed">{copy.items[id].description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const QUESTIONS = ['cost', 'internet', 'whereToStart', 'dailyTime', 'savedProgress', 'level'] as const;

export function FaqSection() {
  const copy = useStrings().landing.faq;
  return (
    <section aria-labelledby="landing-faq" className="grid gap-3">
      <h2 id="landing-faq" className="pg-h2">{copy.title}</h2>
      <div className="grid lg:grid-cols-2 lg:gap-x-16 items-start">
        {QUESTIONS.map(id => (
          <details key={id} className="pg-fold">
            <summary>
              {copy.items[id].question}
              <MaterialIcon name="expand_more" size={24} />
            </summary>
            <p className="max-w-[60ch] pb-5 text-(--color-text-secondary) leading-relaxed">{copy.items[id].answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function LastCallSection() {
  const copy = useStrings().landing.cta;
  return (
    <section aria-labelledby="landing-cta" className="grid grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_240px] items-center gap-x-4 lg:gap-x-16">
      <div className="grid gap-3 justify-items-start">
        <h2 id="landing-cta" className="pg-h2">{copy.title}</h2>
        <p className="pg-lead">{copy.subtitle}</p>
      </div>
      <div className="relative [container-type:inline-size] w-28 sm:w-40 lg:w-60 lg:row-span-2">
        <img src={LANDING_ASSETS.showing} alt={copy.imageAlt} width={640} height={640} loading="lazy" className="w-full h-auto" />
        {/* The first step, on his board. */}
        <span lang="ja" aria-hidden="true" className="absolute left-[55.6%] top-[33%] w-[28.8%] h-[25.6%] grid place-items-center font-japanese font-semibold text-[21cqw] leading-none text-[#17171b]">あ</span>
      </div>
      <div className="max-lg:col-span-2 max-lg:mt-5 grid gap-3 justify-items-start">
        <Link href="/trilha" className="pg-btn pg-btn-primary pg-btn-xl max-sm:w-full">
          {copy.start}
          <MaterialIcon name="arrow_forward" size={22} />
        </Link>
        <p className="text-[15px] text-(--color-text-secondary)">{copy.reassurance}</p>
      </div>
    </section>
  );
}
