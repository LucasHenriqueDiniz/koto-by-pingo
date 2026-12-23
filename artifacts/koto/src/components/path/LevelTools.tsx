import { Link } from 'wouter';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import type { PathLevel } from '../../types/path';

/** The tools of a level: the kana chart, the kanji trainer, the level's mock exam. */
export function LevelTools({ level }: { level: PathLevel }) {
  const t = useStrings().path.page;
  const { locale } = useLocale();
  if (level.tools.length === 0) return null;
  return (
    <div>
      <p className="text-(--color-text-secondary)">{t.toolsHeading}</p>
      <ul className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-7">
        {level.tools.map(tool => (
          <li key={tool.href}><Link href={tool.href} className="pg-link">{tool.label[locale]}</Link></li>
        ))}
      </ul>
    </div>
  );
}
