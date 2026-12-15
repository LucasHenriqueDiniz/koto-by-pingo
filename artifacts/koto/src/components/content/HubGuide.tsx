import { Link } from 'wouter';
import { MaterialIcon } from '../ui/MaterialIcon';
import { useLocale } from '../../contexts/LocaleContext';
import type { HubGuide as HubGuideContent } from '../../types/guides';

/**
 * The guidance block a hub shows below its tool: how to use it, tips for Brazilians, and a FAQ.
 * It is editorial content, so it sits after the exercises and never inside one (CLAUDE.md §4).
 *
 * It is written for Brazilians in Portuguese and has no English version, so the English interface
 * leaves it out rather than mixing languages (ARCHITECTURE.md, "Interface language").
 */
export function HubGuide({ guide }: { guide: HubGuideContent }) {
  const { locale } = useLocale();
  if (locale !== 'pt-BR') return null;

  return (
    <section className="pg-panel gap-8" data-testid="hub-guide">
      <div>
        <h2 className="pg-section-title mb-4">{guide.howTo.heading}</h2>
        <ol className="list-decimal pl-6 space-y-2 text-[16px] font-medium text-foreground leading-relaxed marker:text-pg-red marker:font-black">
          {guide.howTo.steps.map(step => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <div>
        <h2 className="pg-section-title mb-4">{guide.tips.heading}</h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          {guide.tips.items.map(tip => (
            <div key={tip.term} className="rounded-[18px] border-2 border-pg-line bg-pg-ice p-4">
              <dt className="text-[16px] font-black text-foreground mb-1">{tip.term}</dt>
              <dd className="text-[15px] font-medium text-(--color-text-secondary) leading-relaxed">{tip.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <h2 className="pg-section-title mb-2">Perguntas frequentes</h2>
        <div className="divide-y-2 divide-pg-line">
          {guide.faq.map(item => (
            <div key={item.question} className="py-4 last:pb-0">
              <h3 className="text-[16px] font-black text-foreground mb-1">{item.question}</h3>
              <p className="text-[15px] font-medium text-(--color-text-secondary) leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {guide.readMore && (
        <Link
          href={guide.readMore.href}
          className="pg-card-link flex items-center justify-between gap-3 px-5 py-4"
        >
          <span className="text-[15px] font-semibold text-foreground">
            <span className="font-black">Leia o guia:</span> {guide.readMore.label}
          </span>
          <MaterialIcon name="arrow_forward" size={20} className="text-pg-sky-ink flex-shrink-0" />
        </Link>
      )}
    </section>
  );
}
