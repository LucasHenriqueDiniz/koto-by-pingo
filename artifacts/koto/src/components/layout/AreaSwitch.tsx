import {
  aboutOf, colourOf, FAMILY_FRONT, FAMILY_GROUPS, FAMILY_MARK, FAMILY_SOON, nameOf, THIS_AREA, type FamilyPlace,
} from '@/family/family';
import { Link } from 'wouter';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { usePlatform } from '../../contexts/PlatformContext';
import { HeaderMenu } from './HeaderMenu';
import { ShellIcon } from './ShellIcon';

/**
 * The area's tag after the logo, which opens the family's menu: every area by group, and the family's front page. The
 * same as on pingoestudos.com (family/shell.css). A link here leaves the site, and in the middle of a session the
 * browser itself asks first (ActiveSessionContext).
 */
export function AreaSwitch({ guardNav }: { /** Asks before leaving a training session (ResponsiveAppShell). */ guardNav: (e: React.MouseEvent) => void }) {
  const { locale } = useLocale();
  const { isApp } = usePlatform();
  const nav = useStrings().common.nav;

  const mark = <img src={FAMILY_MARK} width={96} height={96} alt="" loading="lazy" />;
  const place = (to: FamilyPlace, name: string) => {
    const inside = (
      <>
        {mark}
        <span>
          <strong>{name}</strong>
          <span>{aboutOf(to, locale)}</span>
        </span>
      </>
    );
    // In the app, this area's address would open the site in a browser: its own home is what was asked for.
    if (isApp && to === THIS_AREA) {
      return <Link href="/" style={colourOf(to)} aria-current="true" onClick={guardNav}>{inside}</Link>;
    }
    return <a href={to.url} style={colourOf(to)} aria-current={to === THIS_AREA ? 'true' : undefined}>{inside}</a>;
  };
  const soon = (name: string) => (
    <span className="pg-switch-soon">
      {mark}
      <strong>{name}</strong>
      <span>{nameOf(FAMILY_SOON, locale)}</span>
    </span>
  );

  return (
    <HeaderMenu
      kind="area"
      testId="area-switch"
      summary={
        <>
          <span className="pg-switch-name">
            {THIS_AREA.name}
            <ShellIcon name="chevronRight" size={16} />
          </span>
          <span className="sr-only">{nav.switchArea}</span>
        </>
      }
    >
      {FAMILY_GROUPS.flatMap((group, index) => [
        <li key={group.key} className="pg-switch-group" data-first={index > 0 ? '' : undefined} aria-hidden="true">
          {nameOf(group, locale)}
        </li>,
        ...group.areas.map(area => (
          <li key={area.key}>{area.status === 'open' ? place(area, `Pingo ${area.name}`) : soon(`Pingo ${area.name}`)}</li>
        )),
      ])}
      <li data-first="">{place(FAMILY_FRONT, nameOf(FAMILY_FRONT, locale))}</li>
    </HeaderMenu>
  );
}
