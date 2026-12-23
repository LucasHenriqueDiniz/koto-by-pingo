import { Link, useLocation } from 'wouter';
import { Head, LivePingo, ModeNotes, Postcard, Seal, SewnBook, Sheet, Strip, Surface } from '@/components/kit';
import { KanaSquare } from '@/components/notebook/KanaTable';
import { PLACES } from '@/components/path/places';
import { Art } from '@/components/scene/Art';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { useLocale, useStrings } from '@/contexts/LocaleContext';
import { allKana } from '@/data/kana';
import { PATH_OUTLINE } from '@/data/path/outline';
import type { KanaState } from '@/hooks/useKanaMarks';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useSpeak } from '@/hooks/useSpeak';
import type { Strings } from '@/strings';
import type { KanaTrainingMode } from '@/types/kana';

/** The seven places of the journey, a postcard for each level, on a string across the wall. */
export function LevelsSection() {
  const t = useStrings().landing.levels;
  const { locale } = useLocale();
  return (
    <Surface on="wall" labelledBy="landing-levels">
      <Head id="landing-levels" title={t.title}>
        {t.text}{' '}
        <Link href="/trilha/nivelamento" className="font-bold underline decoration-2 underline-offset-4">{t.placement}</Link>.
      </Head>
      <ol className="k-string bk-places">
        {PATH_OUTLINE.map(level => (
          <li key={level.id}>
            <Postcard href={`/trilha/${level.id}`} place={PLACES[level.id].art} badge={level.badge} title={level.title[locale]} text={t.steps(level.steps.length)} />
          </li>
        ))}
      </ol>
    </Surface>
  );
}

const WORDS: { word: string; kana: string; art: string; romaji: keyof Strings['landing']['vocabPreview'] }[] = [
  { word: '犬', kana: 'いぬ', art: 'word-dog', romaji: 'inu' },
  { word: '猫', kana: 'ねこ', art: 'word-cat', romaji: 'neko' },
  { word: '本', kana: 'ほん', art: 'word-book', romaji: 'hon' },
];

/** Three first words as study cards on the tatami: the picture, the kanji, the reading. A tap says it. */
export function WordsSection() {
  const landing = useStrings().landing;
  const listen = useStrings().path.step.listen;
  const t = landing.words;
  const speak = useSpeak();
  return (
    <Surface on="floor" labelledBy="landing-words" className="bk-floor">
      <Sheet className="bk-words-head" tape="blue"><Head id="landing-words" title={t.title}>{t.text}</Head></Sheet>
      <ul className="bk-words">
        {WORDS.map(({ word, kana, art, romaji }) => (
          <li key={word}>
            <button type="button" onClick={() => speak(word, 0.85)} aria-label={`${listen(word)}, ${landing.vocabPreview[romaji]}`} className="k-card k-press sc-paper bk-word">
              <Art name={art} className="bk-word-art" />
              <span lang="ja" className="bk-word-ja"><b>{word}</b> <span>{kana}</span></span>
              <span className="bk-word-pt"><strong>{landing.vocabPreview[romaji]}</strong> {romaji}</span>
              <span className="bk-word-play"><MaterialIcon name="volume_up" size={22} /></span>
            </button>
          </li>
        ))}
      </ul>
      <Link href="/vocabulario" className="pg-btn">
        {t.open}
        <MaterialIcon name="arrow_forward" size={20} />
      </Link>
    </Surface>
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

/** What can be trained, on the same desk as the first screen: a sewn book for each area, a note for each way to practise. */
export function TrainingSection() {
  const [, navigate] = useLocation();
  const [, setKanaMode] = useLocalStorage<KanaTrainingMode>('kana_train_mode', 'typing');
  const copy = useStrings().landing;
  const start = (mode: KanaTrainingMode) => {
    setKanaMode(mode);
    navigate('/kana/treinar');
  };
  const areas = [
    { href: '/kana', cover: 'blue', slip: ['あ', 'ア'], title: copy.learningPath.kana.title, text: copy.learningPath.kana.description },
    { href: '/vocabulario', cover: 'gold', slip: ['本'], title: copy.learningPath.vocabulary.title, text: copy.learningPath.vocabulary.description },
    { href: '/kanji', cover: 'green', slip: ['字'], title: copy.hero.strip.kanji },
    { href: '/simulados', cover: 'red', slip: ['問'], title: copy.hero.strip.exams },
  ] as const;
  return (
    <Surface on="wood" labelledBy="landing-training" flush>
      <Head id="landing-training" title={copy.hero.stripLabel}>{copy.hero.subtitle}</Head>
      <ul className="bk-areas">
        {areas.map(({ slip, ...area }) => <li key={area.href}><SewnBook {...area} slip={[...slip]} /></li>)}
      </ul>
      <div className="bk-modes">
        <div className="k-head">
          <h3 className="pn">{copy.learningPath.studyModes.title}</h3>
          <p>{copy.learningPath.studyModes.description}</p>
        </div>
        <ModeNotes modes={DEMO_MODES.map(({ id, mode, icon }) => ({ id: mode, icon, ...copy.lessonDemo.modes[id] }))} onStart={start} testIdPrefix="landing-mode" />
        <ul className="bk-more">
          {MORE_MODES.map(({ id, mode }) => (
            <li key={id}><button type="button" className="pg-btn pg-btn-small" onClick={() => start(mode)}>{copy.studyModes[id]}</button></li>
          ))}
        </ul>
      </div>
    </Surface>
  );
}

const STEPS = [
  { id: 'choosePath', art: 'step-village-on', tape: 'red' },
  { id: 'practice', art: 'desk-stamp', tape: 'gold' },
  { id: 'comeBack', art: 'desk-tea', tape: 'blue' },
] as const;
const STATES: KanaState[] = ['new', 'learning', 'weak', 'mastered'];
const VOWELS = allKana.slice(0, STATES.length);

/** How it works in three sheets, and how the notebook shows it: a kana from pencil to stamp. */
export function HowSection() {
  const copy = useStrings().landing;
  const states = useStrings().notebook.table.states;
  return (
    <Surface on="cloth" id="how-works" labelledBy="landing-how" className="scroll-mt-16">
      <Head id="landing-how" title={copy.howItWorks.title}>{copy.howItWorks.subtitle}</Head>
      <ol className="bk-how">
        {STEPS.map(({ id, art, tape }, i) => (
          <Sheet as="li" key={id} tape={tape}>
            <Seal>{i + 1}</Seal>
            <Art name={art} className="bk-how-art" />
            <h3 className="pn">{copy.howItWorks.steps[id].title}</h3>
            <p>{copy.howItWorks.steps[id].description}</p>
          </Sheet>
        ))}
      </ol>
      <Sheet className="bk-states">
        <div>
          <h3 className="pn">{copy.gamification.title}</h3>
          <p>{copy.gamification.reviewTitle}</p>
        </div>
        <ul>
          {STATES.map((state, i) => (
            <li key={state}>
              <span className="nb-cell" data-state={state} aria-hidden="true">
                <KanaSquare kana={VOWELS[i]} mark={{ state, attempts: 0, correct: 0 }} />
              </span>
              <span>{states[state]}</span>
            </li>
          ))}
        </ul>
      </Sheet>
    </Surface>
  );
}

const FEATURES: { id: keyof Strings['landing']['features']['items']; icon: MaterialIconName }[] = [
  { id: 'noSignUp', icon: 'check_circle' },
  { id: 'language', icon: 'translate' },
  { id: 'focus', icon: 'target' },
  { id: 'accuracy', icon: 'trending_up' },
  { id: 'modes', icon: 'style' },
  { id: 'charts', icon: 'bar_chart' },
];

/** The reasons, written on one page of the notebook left open on the desk. */
export function FeaturesSection() {
  const copy = useStrings().landing.features;
  return (
    <Surface on="wood" labelledBy="landing-features">
      <Sheet ruled className="bk-features-page">
        <Head id="landing-features" title={copy.title} />
        <dl className="bk-features">
          {FEATURES.map(({ id, icon }) => (
            <div key={id}>
              <dt><span><MaterialIcon name={icon} size={26} /></span>{copy.items[id].title}</dt>
              <dd>{copy.items[id].description}</dd>
            </div>
          ))}
        </dl>
        <Art name="desk-pencil" className="bk-features-pencil" />
      </Sheet>
    </Surface>
  );
}

const QUESTIONS = ['cost', 'internet', 'whereToStart', 'dailyTime', 'savedProgress', 'level'] as const;

export function FaqSection() {
  const copy = useStrings().landing.faq;
  return (
    <Surface on="print" labelledBy="landing-faq">
      <Head id="landing-faq" title={copy.title} />
      <div className="bk-faq">
        {QUESTIONS.map(id => <Strip key={id} title={copy.items[id].question}>{copy.items[id].answer}</Strip>)}
      </div>
    </Surface>
  );
}

/** Back at the desk: Pingo waiting under the window for the first kana. */
export function LastCallSection() {
  const copy = useStrings().landing.cta;
  return (
    <Surface on="wall" labelledBy="landing-cta" className="bk-last">
      <div className="k-head">
        <h2 id="landing-cta" className="pn">{copy.title}</h2>
        <p>{copy.subtitle}</p>
        <Link href="/trilha" className="pg-btn pg-btn-primary pg-btn-xl">
          {copy.start}
          <MaterialIcon name="arrow_forward" size={22} />
        </Link>
        <p className="bk-last-note">{copy.reassurance}</p>
      </div>
      <div className="bk-last-desk">
        <Art name="kit-window" className="bk-last-window" />
        <LivePingo alt={copy.imageAlt} sizes="(min-width: 1024px) 300px, 210px" />
        <Art name="desk-tea" className="bk-last-tea" />
      </div>
    </Surface>
  );
}
