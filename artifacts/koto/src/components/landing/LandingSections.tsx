import { Link, useLocation } from 'wouter';
import { KanaSquare } from '@/components/notebook/KanaTable';
import { PLACES } from '@/components/path/places';
import { Art } from '@/components/scene/Art';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { LANDING_ASSETS } from '@/constants/landingAssets';
import { useLocale, useStrings } from '@/contexts/LocaleContext';
import { allKana } from '@/data/kana';
import { PATH_OUTLINE } from '@/data/path/outline';
import type { KanaState } from '@/hooks/useKanaMarks';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useSpeak } from '@/hooks/useSpeak';
import type { Strings } from '@/strings';
import type { KanaTrainingMode } from '@/types/kana';

/** The seven places of the journey, a postcard for each level. */
export function LevelsSection() {
  const t = useStrings().landing.levels;
  const { locale } = useLocale();
  return (
    <section aria-labelledby="landing-levels" className="bk" data-tone="sky">
      <div className="bk-in">
        <div className="bk-head">
          <h2 id="landing-levels" className="pn">{t.title}</h2>
          <p>
            {t.text}{' '}
            <Link href="/trilha/nivelamento" className="font-bold underline decoration-2 underline-offset-4">{t.placement}</Link>.
          </p>
        </div>
        <ol className="bk-places">
          {PATH_OUTLINE.map(level => (
            <li key={level.id}>
              <Link href={`/trilha#path-level-${level.id}`} className="sk bk-place">
                <Art name={`place-${PLACES[level.id].art}`} className="bk-place-view" />
                <span className="bk-place-name">
                  <b className="pn" data-place={PLACES[level.id].art}>{level.badge}</b>
                  <span>
                    <strong>{level.title[locale]}</strong>
                    <span>{t.steps(level.steps.length)}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const WORDS: { word: string; kana: string; art: string; romaji: keyof Strings['landing']['vocabPreview'] }[] = [
  { word: '犬', kana: 'いぬ', art: 'word-dog', romaji: 'inu' },
  { word: '猫', kana: 'ねこ', art: 'word-cat', romaji: 'neko' },
  { word: '本', kana: 'ほん', art: 'word-book', romaji: 'hon' },
];

/** Three first words as cards: the picture, the kanji, the reading. A tap says it. */
export function WordsSection() {
  const landing = useStrings().landing;
  const listen = useStrings().path.step.listen;
  const t = landing.words;
  const speak = useSpeak();
  return (
    <section aria-labelledby="landing-words" className="bk" data-tone="sun">
      <div className="bk-in">
        <div className="bk-head">
          <h2 id="landing-words" className="pn">{t.title}</h2>
          <p>{t.text}</p>
        </div>
        <ul className="bk-words">
          {WORDS.map(({ word, kana, art, romaji }) => (
            <li key={word}>
              <button type="button" onClick={() => speak(word, 0.85)} aria-label={`${listen(word)}, ${landing.vocabPreview[romaji]}`} className="sk sc-paper bk-word">
                <Art name={art} className="bk-word-art" />
                <span lang="ja" className="bk-word-ja"><b>{word}</b> <span>{kana}</span></span>
                <span className="bk-word-pt"><strong>{landing.vocabPreview[romaji]}</strong> {romaji}</span>
                <span className="bk-word-play"><MaterialIcon name="volume_up" size={22} /></span>
              </button>
            </li>
          ))}
        </ul>
        <Link href="/vocabulario" className="pg-btn sk-btn">
          {t.open}
          <MaterialIcon name="arrow_forward" size={20} />
        </Link>
      </div>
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

/** What can be trained: an area to a colour, and the ways to practise the kana, one tap away. */
export function TrainingSection() {
  const [, navigate] = useLocation();
  const [, setKanaMode] = useLocalStorage<KanaTrainingMode>('kana_train_mode', 'typing');
  const copy = useStrings().landing;
  const start = (mode: KanaTrainingMode) => {
    setKanaMode(mode);
    navigate('/kana/treinar');
  };
  const areas = [
    { href: '/kana', tone: 'kana', glyphs: ['あ', 'ア'], title: copy.learningPath.kana.title, text: copy.learningPath.kana.description },
    { href: '/vocabulario', tone: 'words', glyphs: ['本'], title: copy.learningPath.vocabulary.title, text: copy.learningPath.vocabulary.description },
    { href: '/kanji', tone: 'kanji', glyphs: ['字'], title: copy.hero.strip.kanji, text: '' },
    { href: '/simulados', tone: 'exams', glyphs: ['問'], title: copy.hero.strip.exams, text: '' },
  ];
  return (
    <section aria-labelledby="landing-training" className="bk">
      <div className="bk-in">
        <div className="bk-head">
          <h2 id="landing-training" className="pn">{copy.hero.stripLabel}</h2>
          <p>{copy.hero.subtitle}</p>
        </div>
        <ul className="bk-areas">
          {areas.map(area => (
            <li key={area.href} data-wide={area.glyphs.length > 1 || undefined}>
              <Link href={area.href} className="sk bk-area" data-tone={area.tone}>
                <span>
                  <strong className="pn">{area.title}</strong>
                  {area.text && <span>{area.text}</span>}
                </span>
                <span className="bk-area-cards" aria-hidden="true" lang="ja">{area.glyphs.map(glyph => <b key={glyph}>{glyph}</b>)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="bk-modes">
          <div>
            <h3 className="pn">{copy.learningPath.studyModes.title}</h3>
            <p>{copy.learningPath.studyModes.description}</p>
          </div>
          <ul>
            {DEMO_MODES.map(({ id, mode, icon }) => (
              <li key={id}>
                <button type="button" onClick={() => start(mode)} className="sk bk-mode">
                  <MaterialIcon name={icon} size={30} />
                  <span>
                    <strong>{copy.lessonDemo.modes[id].title}</strong>
                    <span>{copy.lessonDemo.modes[id].description}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <ul className="bk-more">
            {MORE_MODES.map(({ id, mode }) => (
              <li key={id}><button type="button" className="pg-btn sk-btn pg-btn-small" onClick={() => start(mode)}>{copy.studyModes[id]}</button></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { id: 'choosePath', art: 'step-village-on' },
  { id: 'practice', art: 'desk-stamp' },
  { id: 'comeBack', art: 'desk-tea' },
] as const;
const STATES: KanaState[] = ['new', 'learning', 'weak', 'mastered'];
const VOWELS = allKana.slice(0, STATES.length);

/** How it works in three steps, and how the notebook shows it: a kana from pencil to stamp. */
export function HowSection() {
  const copy = useStrings().landing;
  const states = useStrings().notebook.table.states;
  return (
    <section id="how-works" aria-labelledby="landing-how" className="bk scroll-mt-16" data-tone="leaf">
      <div className="bk-in">
        <div className="bk-head">
          <h2 id="landing-how" className="pn">{copy.howItWorks.title}</h2>
          <p>{copy.howItWorks.subtitle}</p>
        </div>
        <ol className="bk-how">
          {STEPS.map(({ id, art }, i) => (
            <li key={id} className="sk sc-paper">
              <span className="bk-how-number pn" aria-hidden="true">{i + 1}</span>
              <Art name={art} className="bk-how-art" />
              <h3 className="pn">{copy.howItWorks.steps[id].title}</h3>
              <p>{copy.howItWorks.steps[id].description}</p>
            </li>
          ))}
        </ol>
        <div className="sk sc-paper bk-states">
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
        </div>
      </div>
    </section>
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

export function FeaturesSection() {
  const copy = useStrings().landing.features;
  return (
    <section aria-labelledby="landing-features" className="bk">
      <div className="bk-in">
        <div className="bk-head"><h2 id="landing-features" className="pn">{copy.title}</h2></div>
        <dl className="bk-features">
          {FEATURES.map(({ id, icon }) => (
            <div key={id}>
              <dt><span><MaterialIcon name={icon} size={26} /></span>{copy.items[id].title}</dt>
              <dd>{copy.items[id].description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const QUESTIONS = ['cost', 'internet', 'whereToStart', 'dailyTime', 'savedProgress', 'level'] as const;

export function FaqSection() {
  const copy = useStrings().landing.faq;
  return (
    <section aria-labelledby="landing-faq" className="bk" data-tone="blossom">
      <div className="bk-in">
        <div className="bk-head"><h2 id="landing-faq" className="pn">{copy.title}</h2></div>
        <div className="bk-faq">
          {QUESTIONS.map(id => (
            <details key={id} className="sk">
              <summary>
                {copy.items[id].question}
                <MaterialIcon name="expand_more" size={26} />
              </summary>
              <p>{copy.items[id].answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The road goes on: the mountain at dusk, with Pingo pointing at the first step. */
export function LastCallSection() {
  const copy = useStrings().landing.cta;
  return (
    <section aria-labelledby="landing-cta" className="bk-last">
      <Art name="home-mountain" className="bk-last-mountain" />
      <Art name="home-hills" className="bk-last-hills" />
      <div className="bk-in">
        <div>
          <h2 id="landing-cta" className="pn">{copy.title}</h2>
          <p>{copy.subtitle}</p>
          <Link href="/trilha" className="pg-btn pg-btn-primary pg-btn-xl sk-btn">
            {copy.start}
            <MaterialIcon name="arrow_forward" size={22} />
          </Link>
          <p className="text-[15px]">{copy.reassurance}</p>
        </div>
        <div className="bk-last-pingo">
          <img src={LANDING_ASSETS.showing} alt={copy.imageAlt} width={640} height={640} loading="lazy" />
          {/* The first step, on his board. */}
          <span lang="ja" aria-hidden="true">あ</span>
        </div>
      </div>
      <Art name="home-bank" className="bk-last-bank" />
    </section>
  );
}
