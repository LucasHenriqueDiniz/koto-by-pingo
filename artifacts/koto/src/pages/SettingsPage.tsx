import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon, type MaterialIconName } from '../components/ui/MaterialIcon';
import { SettingsToggleRow } from '../components/ui/SettingsToggleRow';
import { getSettings, updateSettings, type AppSettings } from '../services/settings/settings.local';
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

function SectionHeader({ icon, title }: { icon: MaterialIconName; title: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-1">
      <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center text-primary flex-shrink-0">
        <MaterialIcon name={icon} filled size={20} />
      </div>
      <h3 className="font-heading text-base font-bold text-foreground">{title}</h3>
    </div>
  );
}

export function SettingsPage() {
  const { accounts } = usePlatform();
  const { user, isAuthenticated } = accounts.useCurrentUser();
  const [settings, setSettings] = useState<AppSettings>(() => getSettings());
  const t = useStrings().app.settings;
  const { setPreference } = useLocale();

  useEffect(() => {
    updatePageSEO(t.seoTitle, t.seoDescription);
  }, [t]);

  const patch = (p: Partial<AppSettings>) => setSettings(updateSettings(p));
  const chooseLanguage = (language: LanguagePreference) => {
    setPreference(language);
    setSettings(getSettings());
  };
  // The visitor's name comes from the catalogue; a signed-in user's from their account.
  const displayName = !user || user.isAnonymous ? t.profile.guestName : user.displayName;
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div>
      <PageHeader title={t.title} description={t.description} />

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Profile */}
        <section className="bg-card border border-card-border rounded-2xl p-6 md:p-7 flex flex-col sm:flex-row items-center gap-6">
          <accounts.SignedIn>
            <div className="flex-shrink-0">
              <accounts.UserButton />
            </div>
          </accounts.SignedIn>
          <accounts.SignedOut>
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-[#ce4445] flex items-center justify-center text-primary-foreground font-heading text-3xl font-extrabold flex-shrink-0">
              {initial}
            </div>
          </accounts.SignedOut>

          <div className="flex-1 text-center sm:text-left min-w-0">
            <h2 className="font-heading text-xl font-bold text-foreground truncate">{displayName}</h2>
            {isAuthenticated && user?.email ? (
              <p className="text-sm text-[--color-text-secondary] truncate mb-3">{user.email}</p>
            ) : (
              <p className="text-sm text-[--color-text-secondary] mb-3">{t.profile.localOnly}</p>
            )}
            <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
              <span className="bg-accent text-primary text-xs font-bold px-3 py-1 rounded-full border border-primary/30">{t.profile.levelBadge}</span>
              <span className="bg-muted text-[--color-text-secondary] text-xs font-bold px-3 py-1 rounded-full">{t.profile.localBadge}</span>
            </div>
          </div>

          {accounts.available && !isAuthenticated && (
            <Link
              href="/entrar"
              className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-colors"
            >
              <MaterialIcon name="login" size={18} />
              {t.profile.signIn}
            </Link>
          )}
        </section>

        {/* Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Study */}
          <section className="bg-card border border-card-border rounded-2xl p-6 flex flex-col gap-5">
            <SectionHeader icon="school" title={t.study.title} />
            <div>
              <div className="flex justify-between items-center mb-2.5">
                <span className="text-sm font-semibold text-foreground">{t.study.dailyGoal}</span>
                <span className="text-sm font-bold text-primary">{settings.dailyGoalMinutes} min</span>
              </div>
              <div className="flex bg-background border border-border rounded-lg p-0.5 gap-0.5">
                {GOAL_OPTIONS.map(min => (
                  <button
                    key={min}
                    onClick={() => patch({ dailyGoalMinutes: min })}
                    className={`flex-1 py-1.5 rounded-md text-xs font-bold transition-colors ${
                      settings.dailyGoalMinutes === min ? 'bg-primary text-primary-foreground' : 'text-[--color-text-secondary] hover:text-foreground'
                    }`}
                    data-testid={`goal-${min}`}
                  >
                    {min}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-border divide-y divide-border">
              <SettingsToggleRow
                icon="chevron_left"
                label={t.study.collapseSidebar.label}
                description={t.study.collapseSidebar.description}
                checked={settings.autoCollapseSidebarInTraining}
                onCheckedChange={v => patch({ autoCollapseSidebarInTraining: v })}
                data-testid="setting-auto-collapse-sidebar"
              />
            </div>
          </section>

          {/* Appearance */}
          <section className="bg-card border border-card-border rounded-2xl p-6 flex flex-col gap-5">
            <SectionHeader icon="palette" title={t.appearance.title} />
            <div>
              <span className="block text-sm font-semibold text-foreground mb-2.5">{t.appearance.theme}</span>
              <div className="flex bg-background border border-border rounded-lg p-0.5 gap-0.5">
                {THEME_OPTIONS.map(opt => {
                  const active = settings.theme === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => patch({ theme: opt.value })}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-bold transition-colors ${
                        active ? 'bg-card shadow-sm text-foreground' : 'text-[--color-text-secondary] hover:text-foreground'
                      }`}
                      data-testid={`theme-${opt.value}`}
                    >
                      <MaterialIcon name={opt.icon} filled={active} size={16} />
                      {t.appearance.themes[opt.value]}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="border-t border-border divide-y divide-border">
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
          <section className="bg-card border border-card-border rounded-2xl p-6 flex flex-col gap-4">
            <SectionHeader icon="language" title={t.language.title} />
            <div>
              <div className="flex bg-background border border-border rounded-lg p-0.5 gap-0.5">
                {LANGUAGE_OPTIONS.map(option => {
                  const active = settings.language === option;
                  return (
                    <button
                      key={option}
                      onClick={() => chooseLanguage(option)}
                      className={`flex-1 flex items-center justify-center px-1.5 py-2 rounded-md text-xs font-bold text-center leading-tight transition-colors ${
                        active ? 'bg-card shadow-sm text-foreground' : 'text-[--color-text-secondary] hover:text-foreground'
                      }`}
                      lang={option === 'auto' ? undefined : option}
                      aria-pressed={active}
                      data-testid={`language-${option}`}
                    >
                      {option === 'auto' ? t.language.auto : LANGUAGE_NAMES[option]}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[--color-text-secondary] mt-2">{t.language.autoHint}</p>
            </div>
          </section>

          {/* Account / Data */}
          <section className="bg-card border border-card-border rounded-2xl p-6 flex flex-col gap-3">
            <SectionHeader icon="manage_accounts" title={t.account.title} />
            <Link
              href="/progresso"
              className="flex items-center gap-3 px-4 py-3.5 bg-background border border-border rounded-xl text-sm font-semibold text-foreground hover:border-primary hover:text-primary hover:bg-accent transition-colors"
            >
              <MaterialIcon name="trending_up" size={20} className="text-[--color-text-secondary]" />
              {t.account.progressLink}
            </Link>
            <accounts.SignedIn>
              <div className="flex items-center gap-3 px-4 py-3.5 bg-background border border-border rounded-xl">
                <accounts.UserButton />
                <span className="text-sm font-semibold text-foreground">{t.account.manage}</span>
              </div>
            </accounts.SignedIn>
            {accounts.available && (
              <accounts.SignedOut>
                <Link
                  href="/entrar"
                  className="flex items-center gap-3 px-4 py-3.5 bg-background border border-border rounded-xl text-sm font-semibold text-foreground hover:border-primary hover:text-primary hover:bg-accent transition-colors"
                >
                  <MaterialIcon name="login" size={20} className="text-[--color-text-secondary]" />
                  {t.account.signInToSync}
                </Link>
              </accounts.SignedOut>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
