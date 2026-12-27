import { Link } from 'wouter';
import { MaterialIcon } from '../ui/MaterialIcon';
import { useLocale } from '../../contexts/LocaleContext';
import { usePlatform } from '../../contexts/PlatformContext';
import type { HubGuide as HubGuideContent, SaidByPlatform } from '../../types/guides';

/**
 * The guidance block a hub shows below its tool: how to use it, tips for Brazilians, and a FAQ.
 * It is editorial content, so it sits after the exercises and never inside one (CLAUDE.md §4).
 *
 * It is written for Brazilians in Portuguese and has no English version, so the English interface
 * leaves it out rather than mixing languages (ARCHITECTURE.md, "Interface language").
 */
export function HubGuide({ guide }: { guide: HubGuideContent }) {
  const { locale } = useLocale();
  const { isApp } = usePlatform();
  if (locale !== 'pt-BR') return null;
  const say = (text: SaidByPlatform) => (typeof text === 'string' ? text : text[isApp ? 'app' : 'site']);

  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:gap-14" data-testid="hub-guide">
      <div className="grid lg:grid-cols-[260px_minmax(0,1fr)] gap-x-12 gap-y-4 lg:border-t lg:border-pg-line-2 lg:pt-7">
        <h2 className="pg-section-title">{guide.howTo.heading}</h2>
        <ol className="grid gap-3 text-[17px] leading-relaxed max-w-[76ch]">
          {guide.howTo.steps.map((step, i) => (
            <li key={i} className="grid grid-cols-[34px_minmax(0,1fr)]">
              <span aria-hidden="true" className="font-hand text-[24px] leading-[1.15] text-pg-red-ink">{i + 1}</span>
              {say(step)}
            </li>
          ))}
        </ol>
      </div>

      <div className="grid lg:grid-cols-[260px_minmax(0,1fr)] gap-x-12 gap-y-4 lg:border-t lg:border-pg-line-2 lg:pt-7">
        <h2 className="pg-section-title">{guide.tips.heading}</h2>
        <dl className="grid sm:grid-cols-2 gap-x-12 max-lg:border-t border-pg-line-2 lg:gap-y-6">
          {guide.tips.items.map(tip => (
            <div key={tip.term} className="max-lg:border-b border-pg-line-2 max-lg:py-4">
              <dt className="text-[17px] font-bold mb-0.5">{tip.term}</dt>
              <dd className="text-(--color-text-secondary) leading-relaxed">{tip.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="grid lg:grid-cols-[260px_minmax(0,1fr)] gap-x-12 gap-y-4 lg:border-t lg:border-pg-line-2 lg:pt-7">
        <h2 className="pg-section-title">Perguntas frequentes</h2>
        <dl className="grid sm:grid-cols-2 gap-x-12 max-lg:border-t border-pg-line-2 lg:gap-y-6">
          {guide.faq.map(item => (
            <div key={item.question} className="max-lg:border-b border-pg-line-2 max-lg:py-4">
              <dt><h3 className="text-[17px] mb-0.5">{item.question}</h3></dt>
              <dd className="text-(--color-text-secondary) leading-relaxed">{say(item.answer)}</dd>
            </div>
          ))}
        </dl>
      </div>

      {guide.readMore && (
        <Link
          href={guide.readMore.href}
          className="pg-link justify-self-start"
        >
          Leia o guia: {guide.readMore.label}
          <MaterialIcon name="arrow_forward" size={20} />
        </Link>
      )}
    </section>
  );
}
