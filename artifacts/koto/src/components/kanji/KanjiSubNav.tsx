import { useStrings } from '../../contexts/LocaleContext';
import type { Strings } from '../../strings';
import { SectionTabs } from '../ui/SectionTabs';

const TABS: { href: string; label: keyof Omit<Strings['kanji']['subNav'], 'label'> }[] = [
  { href: '/kanji', label: 'hub' },
  { href: '/kanji/aprender', label: 'learn' },
  { href: '/kanji/treinar', label: 'train' },
  { href: '/kanji/revisar', label: 'review' },
  { href: '/kanji/estatisticas', label: 'stats' },
  { href: '/kanji/configurar', label: 'settings' },
];

/** The sections of Kanji, under the page's header. */
export function KanjiSubNav() {
  const subNav = useStrings().kanji.subNav;
  const tabs = TABS.map(tab => ({
    href: tab.href,
    label: subNav[tab.label],
    testId: `kanji-subnav-${tab.href === '/kanji' ? 'hub' : tab.href.split('/').pop()}`,
  }));
  return <SectionTabs tabs={tabs} label={subNav.label} testId="kanji-sub-nav" />;
}
