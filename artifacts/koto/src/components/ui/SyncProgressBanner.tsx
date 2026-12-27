import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { usePlatform } from '../../contexts/PlatformContext';
import { useSyncStatus } from '../../hooks/useAccountSync';
import { syncProgress } from '../../services/progress/progress.remote';

/**
 * Says whether the account has the progress of this device. The app sends it by itself (`useAccountSync`); the
 * button is for who wants it sent now, and the only way to add progress last sent to somebody else's account.
 */
export function SyncProgressBanner() {
  const { accounts } = usePlatform();
  const { isAuthenticated } = accounts.useCurrentUser();
  const { state, savedAt } = useSyncStatus();
  const { locale } = useLocale();
  const t = useStrings().app.syncBanner;

  if (!isAuthenticated) return null;

  const when = savedAt && new Date(savedAt).toLocaleString(locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const message = {
    idle: t.syncing,
    syncing: t.syncing,
    saved: when ? t.saved(when) : t.syncing,
    error: when ? t.errorSince(when) : t.error,
    'someone-elses': t.someoneElses,
  }[state];

  return (
    <div className="flex items-center justify-between flex-wrap gap-x-8 gap-y-3 rounded-xl border-2 border-foreground bg-card px-5 py-4" data-testid="sync-progress-banner">
      <div className="flex items-center gap-3">
        <MaterialIcon name={state === 'error' ? 'warning' : 'cloud_upload'} size={28} className="flex-shrink-0" />
        <div>
          <p className="text-[17px] font-black">{t.title}</p>
          <p className="text-[15px] text-(--color-text-secondary)" role="status">{message}</p>
          {state !== 'someone-elses' && <p className="text-[15px] text-(--color-text-secondary)">{t.scope}</p>}
        </div>
      </div>
      <button
        onClick={() => void syncProgress({ check: true, join: true })}
        disabled={state === 'syncing'}
        className="pg-btn"
        data-testid="sync-progress-btn"
      >
        <MaterialIcon name="cloud_upload" size={20} /> {state === 'someone-elses' ? t.join : state === 'error' ? t.retry : t.sync}
      </button>
    </div>
  );
}
