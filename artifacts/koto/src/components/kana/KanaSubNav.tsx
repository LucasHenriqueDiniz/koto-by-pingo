import { useStrings } from '../../contexts/LocaleContext';
import type { Strings } from '../../strings';
import { SectionTabs } from '../ui/SectionTabs';

const TABS: { href: string; label: Exclude<keyof Strings['kana']['subNav'], 'label'> }[] = [
  { href: '/kana', label: 'overview' },
  { href: '/kana/aprender', label: 'learn' },
  { href: '/kana/treinar', label: 'train' },
  { href: '/kana/revisar', label: 'review' },
  { href: '/kana/estatisticas', label: 'stats' },
  { href: '/kana/configurar', label: 'settings' },
];

/** The sections of Kana, under the page's header. */
export function KanaSubNav() {
  const subNav = useStrings().kana.subNav;
  const tabs = TABS.map(tab => ({
    href: tab.href,
    label: subNav[tab.label],
    testId: `kana-subnav-${tab.href === '/kana' ? 'hub' : tab.href.split('/').pop()}`,
  }));
  return <SectionTabs tabs={tabs} label={subNav.label} testId="kana-sub-nav" />;
}
