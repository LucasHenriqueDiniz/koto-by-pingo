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
    <section className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-8" data-testid="hub-guide">
      <div>
        <h2 className="font-heading text-xl font-bold text-foreground mb-3">{guide.howTo.heading}</h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground leading-relaxed marker:text-primary marker:font-bold">
          {guide.howTo.steps.map(step => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <div>
        <h2 className="font-heading text-xl font-bold text-foreground mb-3">{guide.tips.heading}</h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          {guide.tips.items.map(tip => (
            <div key={tip.term} className="bg-background border border-border rounded-xl p-4">
              <dt className="font-heading text-sm font-bold text-foreground mb-1">{tip.term}</dt>
              <dd className="text-sm text-[--color-text-secondary] leading-relaxed">{tip.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <h2 className="font-heading text-xl font-bold text-foreground mb-3">Perguntas frequentes</h2>
        <div className="divide-y divide-border">
          {guide.faq.map(item => (
            <div key={item.question} className="py-3 first:pt-0 last:pb-0">
              <h3 className="text-sm font-bold text-foreground mb-1">{item.question}</h3>
              <p className="text-sm text-[--color-text-secondary] leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {guide.readMore && (
        <Link
          href={guide.readMore.href}
          className="flex items-center justify-between gap-3 bg-accent/40 border border-primary/20 rounded-xl px-4 py-3 hover:border-primary transition-colors"
        >
          <span className="text-sm text-foreground">
            <span className="font-bold">Leia o guia:</span> {guide.readMore.label}
          </span>
          <MaterialIcon name="arrow_forward" size={18} className="text-primary flex-shrink-0" />
        </Link>
      )}
    </section>
  );
}
