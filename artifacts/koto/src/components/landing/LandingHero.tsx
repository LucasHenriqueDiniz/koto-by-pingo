import { Link } from 'wouter';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { LANDING_ASSETS } from '@/constants/landingAssets';
import { useStrings } from '@/contexts/LocaleContext';
import type { Strings } from '@/strings';

type StripId = keyof Strings['landing']['hero']['strip'];
type Tone = 'sky' | 'grape' | 'green' | 'beak' | 'red';

/** What the app trains, under the hero: a glyph in its tone and a link to the area. */
const STRIP: { id: StripId; glyph: string; tone: Tone; href: string }[] = [
  { id: 'hiragana', glyph: 'あ', tone: 'sky', href: '/kana' },
  { id: 'katakana', glyph: 'ア', tone: 'grape', href: '/kana' },
  { id: 'kanji', glyph: '字', tone: 'green', href: '/kanji' },
  { id: 'vocabulary', glyph: '語', tone: 'beak', href: '/vocabulario' },
  { id: 'exams', glyph: 'N5', tone: 'red', href: '/simulados' },
];

/** A kana on a chunky tile, floating around Pingo. Decoration only. */
function FloatingTile({ glyph, tone, className }: { glyph: string; tone: Tone; className: string }) {
  return (
    <span
      aria-hidden="true"
      data-tone={tone}
      className={`absolute grid place-items-center rounded-[22px] border-2 border-[var(--tone-edge)] bg-[var(--tone)] font-japanese font-bold text-white shadow-[0_6px_0_var(--tone-edge)] ${className}`}
    >
      {glyph}
    </span>
  );
}

/**
 * The front door, as the family's home (pingoestudos.com): Pingo in a circle of ice with kana
 * around him, the promise and two chunky buttons; then the strip of what the app trains.
 */
export function LandingHero() {
  const hero = useStrings().landing.hero;

  return (
    <>
      <section className="max-w-6xl mx-auto px-5 lg:px-10 pt-8 pb-12 lg:pt-14 lg:pb-20 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Art */}
        <div className="relative mx-auto aspect-square w-full max-w-[260px] sm:max-w-[400px] lg:max-w-[480px]">
          <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-pg-ice" />
          <img
            src={LANDING_ASSETS.celebrate}
            alt={hero.imageAlt}
            width={640}
            height={640}
            className="relative w-full h-auto select-none"
            fetchPriority="high"
          />
          <FloatingTile glyph="あ" tone="sky" className="left-[2%] top-[6%] size-16 sm:size-20 text-3xl sm:text-4xl -rotate-12" />
          <FloatingTile glyph="カ" tone="grape" className="right-[4%] top-[2%] size-14 sm:size-[72px] text-2xl sm:text-3xl rotate-6" />
          <FloatingTile glyph="日" tone="green" className="left-[0%] bottom-[16%] size-14 sm:size-[72px] text-2xl sm:text-3xl rotate-6" />
          <span
            aria-hidden="true"
            className="absolute right-[2%] bottom-[14%] grid place-items-center size-14 sm:size-[72px] rounded-full border-2 border-pg-green-edge bg-pg-green text-white shadow-[0_6px_0_var(--pg-green-edge)]"
          >
            <MaterialIcon name="check" size={40} weight={700} />
          </span>
        </div>

        {/* Copy */}
        <div className="grid justify-items-center gap-5 text-center">
          <ul className="flex flex-wrap justify-center gap-2">
            <li className="pg-chip" data-tone="green">
              <MaterialIcon name="check" size={16} weight={700} />
              {hero.badges.free}
            </li>
            <li className="pg-chip" data-tone="sky">
              <MaterialIcon name="check" size={16} weight={700} />
              {hero.badges.noSignUp}
            </li>
            <li className="pg-chip" data-tone="beak">
              <MaterialIcon name="public" size={16} />
              {hero.badges.webApp}
            </li>
          </ul>
          <h1 className="pg-h1 max-w-[14ch] text-foreground">{hero.title}</h1>
          <p className="pg-lead max-w-[46ch]">{hero.subtitle}</p>
          <div className="grid w-full max-w-[340px] gap-3 pt-2">
            <Link href="/trilha" className="pg-btn pg-btn-primary pg-btn-block pg-btn-xl" data-testid="landing-start">
              {hero.start}
            </Link>
            <a
              href="#how-works"
              className="pg-btn pg-btn-block pg-btn-xl"
              onClick={e => {
                e.preventDefault();
                document.getElementById('how-works')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {hero.seeHowItWorks}
            </a>
          </div>
        </div>
      </section>

      {/* The strip of what the app trains, between two lines, like the family's product strip. */}
      <nav aria-label={hero.stripLabel} className="border-y-2 border-pg-line">
        <ul className="max-w-6xl mx-auto px-3 lg:px-10 py-3 flex gap-1 overflow-x-auto lg:justify-center lg:gap-6 [scrollbar-width:none]">
          {STRIP.map(item => (
            <li key={item.id} className="flex-shrink-0">
              <Link
                href={item.href}
                className="flex items-center gap-3 rounded-2xl px-3 py-2 text-[15px] font-black uppercase tracking-[0.06em] text-[hsl(var(--text-secondary))] hover:bg-pg-ice hover:text-foreground transition-colors"
              >
                <span
                  data-tone={item.tone}
                  aria-hidden="true"
                  className="grid place-items-center size-11 rounded-[14px] border-2 border-[var(--tone-line)] bg-[var(--tone-wash)] font-japanese text-xl font-bold text-[var(--tone-ink)]"
                >
                  {item.glyph}
                </span>
                {hero.strip[item.id]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
