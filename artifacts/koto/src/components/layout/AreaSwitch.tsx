import { useEffect, useRef } from 'react';
import { aboutOf, colourOf, FAMILY_FRONT, FAMILY_GROUPS, FAMILY_MARK, nameOf, THIS_AREA, type FamilyPlace } from '@/family/family';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { ShellIcon } from './ShellIcon';

/**
 * The area's tag after the logo, which opens the family's menu: every area by group, and the family's front page. The
 * same as on pingoestudos.com (family/shell.css). A `<details>`, so it opens before the script; the script closes it.
 * A link here leaves the site, and in the middle of a session the browser itself asks first (ActiveSessionContext).
 */
export function AreaSwitch() {
  const box = useRef<HTMLDetailsElement>(null);
  const { locale } = useLocale();
  const nav = useStrings().common.nav;

  useEffect(() => {
    const close = (event: Event) => {
      const details = box.current;
      if (!details?.open) return;
      if (event instanceof KeyboardEvent) {
        if (event.key !== 'Escape') return;
        details.querySelector('summary')?.focus();
      } else if (details.contains(event.target as Node)) return;
      details.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
      document.removeEventListener('keydown', close);
    };
  }, []);

  const place = (to: FamilyPlace, name: string) => (
    <a href={to.url} style={colourOf(to)} aria-current={to === THIS_AREA ? 'true' : undefined}>
      <img src={FAMILY_MARK} width={96} height={96} alt="" loading="lazy" />
      <span>
        <strong>{name}</strong>
        <span>{aboutOf(to, locale)}</span>
      </span>
    </a>
  );

  return (
    <details className="pg-switch" ref={box} data-testid="area-switch">
      <summary>
        <span className="pg-switch-name">
          {THIS_AREA.name}
          <ShellIcon name="chevronRight" size={16} />
        </span>
        <span className="sr-only">{nav.switchArea}</span>
      </summary>
      <ul className="pg-switch-menu">
        {FAMILY_GROUPS.flatMap((group, index) => [
          <li key={group.key} className="pg-switch-group" data-first={index > 0 ? '' : undefined} aria-hidden="true">
            {nameOf(group, locale)}
          </li>,
          ...group.areas.map(area => <li key={area.key}>{place(area, `Pingo ${area.name}`)}</li>),
        ])}
        <li data-first="">{place(FAMILY_FRONT, nameOf(FAMILY_FRONT, locale))}</li>
      </ul>
    </details>
  );
}
