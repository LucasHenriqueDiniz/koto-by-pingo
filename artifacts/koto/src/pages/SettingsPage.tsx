import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'wouter';
import { PageTop, Sheet, Surface, Tag } from '../components/kit';
import { MaterialIcon, type MaterialIconName } from '../components/ui/MaterialIcon';
import { SettingsToggleRow } from '../components/ui/SettingsToggleRow';
import { VoiceList } from '../components/voice/VoiceList';
import { getSettings, updateSettings, type AppSettings } from '../services/settings/settings.local';
import { fromTimeInputValue, toTimeInputValue } from '../services/reminders/dailyReminder';
import { useDailyReminder } from '../hooks/useDailyReminder';
import { updatePageSEO } from '../utils/seo';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { usePlatform } from '../contexts/PlatformContext';
import { LOCALES, type LanguagePreference, type Locale } from '../strings/locale';

const THEME_OPTIONS: { value: AppSettings['theme']; icon: MaterialIconName }[] = [
  { value: 'light', icon: 'light_mode' },
  { value: 'dark', icon: 'dark_mode' },
  { value: 'system', icon: 'contrast' },
];

const GOAL_OPTIONS = [5, 10, 15, 20, 30];

/** Each language is named in itself, whatever the interface speaks, so a reader can always find their own. */
const LANGUAGE_NAMES: Record<Locale, string> = {
  'pt-BR': 'Português (Brasil)',
  en: 'English',
};

const LANGUAGE_OPTIONS: LanguagePreference[] = ['auto', ...LOCALES];

/** A group of settings: its title on a ruled line, no box. */
function Section({ title, children, 'data-testid': testId }: { title: string; children: ReactNode; 'data-testid'?: string }) {
  return (
    <Sheet as="section" className="grid gap-5 content-start" data-testid={testId}>
      <h2 className="pg-section-title">{title}</h2>
      {children}
    </Sheet>
  );
}

const LINE = 'flex items-center gap-3 min-h-[60px] py-2 font-bold hover:bg-pg-ice transition-colors';

export function SettingsPage() {
  const { accounts, ads } = usePlatform();
  const { user, isAuthenticated } = accounts.useCurrentUser();
  const [settings, setSettings] = useState<AppSettings>(() => getSettings());
  const strings = useStrings();
  const t = strings.app.settings;
  const { setPreference } = useLocale();
  const reminder = useDailyReminder();

  useEffect(() => {
    updatePageSEO(t.seoTitle, t.seoDescription);
  }, [t]);

  const patch = (p: Partial<AppSettings>) => setSettings(updateSettings(p));
  const chooseLanguage = (language: LanguagePreference) => {
    setPreference(language);
    setSettings(getSettings());
  };
  const accountSection = (
    <Section title={t.account.title}>
      <ul className="pg-ruled">
        <li>
          <Link href="/progresso" className={LINE}>
            <MaterialIcon name="trending_up" size={24} />
            <span className="flex-1">{t.account.progressLink}</span>
            <MaterialIcon name="arrow_forward" size={20} className="text-pg-red-ink" />
          </Link>
        </li>
        <accounts.SignedIn>
          <li className="flex items-center gap-3 min-h-[60px] py-2">
            <accounts.UserButton />
            <span className="font-bold">{t.account.manage}</span>
          </li>
        </accounts.SignedIn>
        {accounts.available && (
          <accounts.SignedOut>
            <li>
              <Link href="/entrar" className={LINE}>
                <MaterialIcon name="login" size={24} />
                <span className="flex-1">{t.account.signInToSync}</span>
                <MaterialIcon name="arrow_forward" size={20} className="text-pg-red-ink" />
              </Link>
            </li>
          </accounts.SignedOut>
        )}
      </ul>
    </Section>
  );
  // The visitor's name comes from the catalogue; a signed-in user's from their account.
  const displayName = !user || user.isAnonymous ? t.profile.guestName : user.displayName;
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div className="k-page">
      <PageTop
        title={t.title}
        lead={t.description}
        crumbs={[{ label: strings.common.nav.home, href: '/' }, { label: t.title }]}
        pose="laptop"
      />

      <Surface on="floor" last>
        {/* Who is studying here. */}
        <Sheet as="section" tape="red" className="flex flex-wrap items-center gap-x-5 gap-y-4">
          <accounts.SignedIn>
            <div className="flex-shrink-0">
              <accounts.UserButton />
            </div>
          </accounts.SignedIn>
          <accounts.SignedOut>
            <span className="nb-cell nb-cell-framed w-[84px]!" aria-hidden="true">
              <span className="nb-square font-hand text-[46px] leading-none text-pg-red-ink">{initial}</span>
            </span>
          </accounts.SignedOut>

          <div className="flex-1 min-w-[200px] grid gap-1.5">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <strong className="text-[22px] font-black leading-tight">{displayName}</strong>
              <Tag tone="red">{t.profile.levelBadge}</Tag>
              <Tag tone="paper">{t.profile.localBadge}</Tag>
            </p>
            <p className={`text-(--color-text-secondary) ${isAuthenticated ? 'truncate' : ''}`}>{isAuthenticated && user?.email ? user.email : t.profile.localOnly}</p>
          </div>

          {accounts.available && !isAuthenticated && (
            <Link href="/entrar" className="pg-btn pg-btn-primary flex-shrink-0">
              <MaterialIcon name="login" size={18} />
              {t.profile.signIn}
            </Link>
          )}
        </Sheet>

        <div className="k-pair">
          <Section title={t.study.title}>
            <div className="grid gap-2.5">
              <div className="flex justify-between items-baseline">
                <span className="font-bold">{t.study.dailyGoal}</span>
                <span className="font-hand text-[22px] leading-none text-pg-red-ink">{settings.dailyGoalMinutes} min</span>
              </div>
              <div className="grid grid-cols-5 gap-2" role="group" aria-label={t.study.dailyGoal}>
                {GOAL_OPTIONS.map(min => (
                  <button
                    key={min}
                    onClick={() => patch({ dailyGoalMinutes: min })}
                    type="button"
                    aria-pressed={settings.dailyGoalMinutes === min}
                    className="pg-chip justify-center"
                    data-testid={`goal-${min}`}
                  >
                    {min}
                  </button>
                ))}
              </div>
            </div>
            {reminder.available && (
              <div className="pg-ruled">
                <SettingsToggleRow
                  icon="notifications"
                  label={t.study.reminder.label}
                  description={t.study.reminder.description}
                  checked={reminder.enabled}
                  onCheckedChange={on => void reminder.toggle(on)}
                  data-testid="setting-reminder"
                />
                {reminder.enabled && (
                  <label className="flex items-center justify-between gap-4 py-2.5 font-bold">
                    {t.study.reminder.time}
                    <input
                      type="time"
                      value={toTimeInputValue(reminder.time)}
                      onChange={event => {
                        const time = fromTimeInputValue(event.target.value);
                        if (time) reminder.changeTime(time);
                      }}
                      className="pg-chip min-h-11 px-3 text-base"
                      data-testid="setting-reminder-time"
                    />
                  </label>
                )}
                {reminder.blocked && (
                  <p role="status" className="py-3 text-[15px] font-bold text-pg-red-ink" data-testid="setting-reminder-blocked">
                    {t.study.reminder.blocked}
                  </p>
                )}
              </div>
            )}
          </Section>

          {/* Language: 'auto' follows the device; choosing one switches the interface at once */}
          <Section title={t.language.title}>
            <div className="grid gap-2.5">
              <p className="text-(--color-text-secondary)">{t.language.autoHint}</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label={t.language.title}>
                {LANGUAGE_OPTIONS.map(option => (
                  <button
                    key={option}
                    onClick={() => chooseLanguage(option)}
                    type="button"
                    className="pg-chip"
                    lang={option === 'auto' ? undefined : option}
                    aria-pressed={settings.language === option}
                    data-testid={`language-${option}`}
                  >
                    {option === 'auto' ? t.language.auto : LANGUAGE_NAMES[option]}
                  </button>
                ))}
              </div>
            </div>
          </Section>

          <Section title={strings.common.voice.title} data-testid="settings-voice">
            <VoiceList />
          </Section>

          <Section title={t.appearance.title}>
            <div className="grid gap-2.5">
              <span className="font-bold">{t.appearance.theme}</span>
              <div className="grid grid-cols-3 gap-2" role="group" aria-label={t.appearance.theme}>
                {THEME_OPTIONS.map(opt => {
                  const active = settings.theme === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => patch({ theme: opt.value })}
                      type="button"
                      aria-pressed={active}
                      className="pg-chip justify-center px-2!"
                      data-testid={`theme-${opt.value}`}
                    >
                      <MaterialIcon name={opt.icon} filled={active} size={18} />
                      {t.appearance.themes[opt.value]}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="pg-ruled">
              <SettingsToggleRow
                icon="translate"
                label={t.appearance.romaji.label}
                description={t.appearance.romaji.description}
                checked={settings.showRomajiEverywhere}
                onCheckedChange={v => patch({ showRomajiEverywhere: v })}
                data-testid="setting-romaji"
              />
              <SettingsToggleRow
                icon="volume_up"
                label={t.appearance.sound.label}
                description={t.appearance.sound.description}
                checked={settings.soundEffects}
                onCheckedChange={v => patch({ soundEffects: v })}
                data-testid="setting-sound"
              />
            </div>
          </Section>

          {accountSection}
          {/* Only where the ads have settings: the Android app. */}
          {ads.Settings && (
            <Section title={t.ads.title} data-testid="settings-ads">
              <ads.Settings />
            </Section>
          )}
        </div>
      </Surface>
    </div>
  );
}
