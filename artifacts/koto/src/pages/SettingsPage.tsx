import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon, type MaterialIconName } from '../components/ui/MaterialIcon';
import { SettingsToggleRow } from '../components/ui/SettingsToggleRow';
import { getSettings, updateSettings, type AppSettings } from '../services/settings/settings.local';
import { fromTimeInputValue, toTimeInputValue } from '../services/reminders/dailyReminder';
import { useDailyReminder } from '../hooks/useDailyReminder';
import { updatePageSEO } from '../utils/seo';
import type { Tone } from '../constants/tones';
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

function SectionHeader({ icon, title, tone }: { icon: MaterialIconName; title: string; tone: Tone }) {
  return (
    <h2 className="pg-panel-title" data-tone={tone}>
      <span className="pg-icon-box size-10 rounded-xl">
        <MaterialIcon name={icon} filled size={22} />
      </span>
      {title}
    </h2>
  );
}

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
  const collapseSidebarRow = (
    <SettingsToggleRow
      icon="chevron_left"
      label={t.study.collapseSidebar.label}
      description={t.study.collapseSidebar.description}
      checked={settings.autoCollapseSidebarInTraining}
      onCheckedChange={v => patch({ autoCollapseSidebarInTraining: v })}
      data-testid="setting-auto-collapse-sidebar"
    />
  );
  const accountSection = (
    <section className="pg-panel content-start">
      <SectionHeader icon="manage_accounts" title={t.account.title} tone="green" />
      <Link
        href="/progresso"
        className="pg-card-link flex items-center gap-3 px-4 py-3.5 mb-1 text-[15px] font-extrabold text-foreground"
      >
        <MaterialIcon name="trending_up" size={22} className="text-pg-sky-ink" />
        {t.account.progressLink}
      </Link>
      <accounts.SignedIn>
        <div className="pg-card flex items-center gap-3 px-4 py-3">
          <accounts.UserButton />
          <span className="text-[15px] font-extrabold text-foreground">{t.account.manage}</span>
        </div>
      </accounts.SignedIn>
      {accounts.available && (
        <accounts.SignedOut>
          <Link
            href="/entrar"
            className="pg-card-link flex items-center gap-3 px-4 py-3.5 mb-1 text-[15px] font-extrabold text-foreground"
          >
            <MaterialIcon name="login" size={22} className="text-pg-sky-ink" />
            {t.account.signInToSync}
          </Link>
        </accounts.SignedOut>
      )}
    </section>
  );
  // The visitor's name comes from the catalogue; a signed-in user's from their account.
  const displayName = !user || user.isAnonymous ? t.profile.guestName : user.displayName;
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div>
      <PageHeader
        title={t.title}
        description={t.description}
        crumbs={[{ label: strings.common.nav.home, href: '/' }, { label: t.title }]}
      />

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-page">
        {/* Profile */}
        <section className="pg-panel flex flex-col sm:flex-row items-center gap-6">
          <accounts.SignedIn>
            <div className="flex-shrink-0">
              <accounts.UserButton />
            </div>
          </accounts.SignedIn>
          <accounts.SignedOut>
            <div className="size-20 rounded-full border-[3px] border-pg-red-edge bg-pg-red flex items-center justify-center text-white text-3xl font-black flex-shrink-0">
              {initial}
            </div>
          </accounts.SignedOut>

          <div className="flex-1 text-center sm:text-left min-w-0">
            <p className="text-[22px] font-black text-foreground truncate">{displayName}</p>
            {isAuthenticated && user?.email ? (
              <p className="text-[14px] font-semibold text-(--color-text-secondary) truncate mb-3">{user.email}</p>
            ) : (
              <p className="text-[14px] font-semibold text-(--color-text-secondary) mb-3">{t.profile.localOnly}</p>
            )}
            <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
              <span className="pg-chip" data-tone="red">{t.profile.levelBadge}</span>
              <span className="pg-chip">{t.profile.localBadge}</span>
            </div>
          </div>

          {accounts.available && !isAuthenticated && (
            <Link
              href="/entrar"
              className="pg-btn pg-btn-primary flex-shrink-0"
            >
              <MaterialIcon name="login" size={18} />
              {t.profile.signIn}
            </Link>
          )}
        </section>

        {/* Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Study */}
          <section className="pg-panel content-start">
            <SectionHeader icon="school" title={t.study.title} tone="red" />
            <div>
              <div className="flex justify-between items-center mb-2.5">
                <span className="text-[15px] font-extrabold text-foreground">{t.study.dailyGoal}</span>
                <span className="text-[15px] font-black text-pg-red-ink">{settings.dailyGoalMinutes} min</span>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label={t.study.dailyGoal}>
                {GOAL_OPTIONS.map(min => (
                  <button
                    key={min}
                    onClick={() => patch({ dailyGoalMinutes: min })}
                    type="button"
                    aria-pressed={settings.dailyGoalMinutes === min}
                    className="pg-chip flex-1 justify-center"
                    data-testid={`goal-${min}`}
                  >
                    {min}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t-2 border-pg-line divide-y-2 divide-pg-line">
              {/* The site has no reminder, and there this list is the first row alone, as it was
                  before the reminder existed: an empty slot beside it would renumber the ids React
                  gives the row, and the site's HTML is checked to be the same as before. */}
              {reminder.available ? (
                <>
                  {collapseSidebarRow}
                  <div>
                    <SettingsToggleRow
                      icon="notifications"
                      label={t.study.reminder.label}
                      description={t.study.reminder.description}
                      checked={reminder.enabled}
                      onCheckedChange={on => void reminder.toggle(on)}
                      data-testid="setting-reminder"
                    />
                    {reminder.enabled && (
                      <label className="flex items-center justify-between gap-4 pb-3 text-[15px] font-extrabold text-foreground">
                        {t.study.reminder.time}
                        <input
                          type="time"
                          value={toTimeInputValue(reminder.time)}
                          onChange={event => {
                            const time = fromTimeInputValue(event.target.value);
                            if (time) reminder.changeTime(time);
                          }}
                          className="pg-chip min-h-11 px-3 text-[15px] font-black"
                          data-testid="setting-reminder-time"
                        />
                      </label>
                    )}
                    {reminder.blocked && (
                      <p
                        role="status"
                        className="pb-3 text-[13px] font-bold text-pg-red-ink"
                        data-testid="setting-reminder-blocked"
                      >
                        {t.study.reminder.blocked}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                collapseSidebarRow
              )}
            </div>
          </section>

          {/* Appearance */}
          <section className="pg-panel content-start">
            <SectionHeader icon="palette" title={t.appearance.title} tone="grape" />
            <div>
              <span className="block text-[15px] font-extrabold text-foreground mb-2.5">{t.appearance.theme}</span>
              <div className="flex flex-wrap gap-2" role="group" aria-label={t.appearance.theme}>
                {THEME_OPTIONS.map(opt => {
                  const active = settings.theme === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => patch({ theme: opt.value })}
                      type="button"
                      aria-pressed={active}
                      className="pg-chip flex-1 justify-center"
                      data-testid={`theme-${opt.value}`}
                    >
                      <MaterialIcon name={opt.icon} filled={active} size={16} />
                      {t.appearance.themes[opt.value]}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="border-t-2 border-pg-line divide-y-2 divide-pg-line">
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
          </section>

          {/* Language: 'auto' follows the device; choosing one switches the interface at once */}
          <section className="pg-panel content-start">
            <SectionHeader icon="language" title={t.language.title} tone="sky" />
            <div>
              <div className="flex flex-wrap gap-2" role="group" aria-label={t.language.title}>
                {LANGUAGE_OPTIONS.map(option => {
                  const active = settings.language === option;
                  return (
                    <button
                      key={option}
                      onClick={() => chooseLanguage(option)}
                      type="button"
                      className="pg-chip flex-1 justify-center text-center leading-tight"
                      lang={option === 'auto' ? undefined : option}
                      aria-pressed={active}
                      data-testid={`language-${option}`}
                    >
                      {option === 'auto' ? t.language.auto : LANGUAGE_NAMES[option]}
                    </button>
                  );
                })}
              </div>
              <p className="text-[13px] font-semibold text-(--color-text-secondary) mt-2.5">{t.language.autoHint}</p>
            </div>
          </section>

          {/* Account / Data. The ads' section follows it only where the ads have settings (the
              Android app): the site's page keeps one child here, as before, for the reason the
              reminder's rows give above. */}
          {ads.Settings ? (
            <>
              {accountSection}
              <section className="pg-panel content-start" data-testid="settings-ads">
                <SectionHeader icon="campaign" title={t.ads.title} tone="beak" />
                <ads.Settings />
              </section>
            </>
          ) : (
            accountSection
          )}
        </div>
      </div>
    </div>
  );
}
