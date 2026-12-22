import { useState } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { syncProgressToRemote } from '../../services/progress/progress.remote';
import { hasSyncedToRemote, markSyncedToRemote } from '../../services/progress/progress.local';
import { useStrings } from '../../contexts/LocaleContext';
import { usePlatform } from '../../contexts/PlatformContext';

interface SyncProgressBannerProps {
  /** Whether there is anything the copy takes (`hasProgressToSync`). */
  hasLocalProgress: boolean;
}

/**
 * Offers a signed-in learner to send a copy of the local progress to the account (D1). It stays after a copy was
 * sent: the app sends nothing by itself, so this button is the only way for later practice to get there.
 */
export function SyncProgressBanner({ hasLocalProgress }: SyncProgressBannerProps) {
  const { accounts } = usePlatform();
  const { isAuthenticated, user } = accounts.useCurrentUser();
  const getToken = accounts.useGetToken();
  const [status, setStatus] = useState<'idle' | 'syncing' | 'done' | 'error'>('idle');
  const t = useStrings().app.syncBanner;

  if (!isAuthenticated || !hasLocalProgress) return null;

  const hasCopy = hasSyncedToRemote();
  const message = status === 'error' ? t.error : status === 'done' ? t.done : hasCopy ? t.promptAgain : t.prompt;

  const handleSync = async () => {
    setStatus('syncing');
    try {
      await syncProgressToRemote(getToken, { displayName: user?.displayName, email: user?.email });
      markSyncedToRemote();
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="pg-card p-4 flex items-center justify-between flex-wrap gap-3 border-pg-sky-line bg-pg-sky-wash" data-testid="sync-progress-banner">
      <div className="flex items-center gap-3">
        <MaterialIcon name="cloud_upload" size={24} className="text-pg-sky-ink flex-shrink-0" />
        <div>
          <p className="text-[15px] font-black text-foreground">{t.title}</p>
          <p className="text-[13px] font-semibold text-(--color-text-secondary)" role="status">{message}</p>
          <p className="text-[13px] font-semibold text-(--color-text-secondary)">{t.scope}</p>
        </div>
      </div>
      <button
        onClick={handleSync}
        disabled={status === 'syncing'}
        className="pg-btn pg-btn-sky pg-btn-small"
        data-testid="sync-progress-btn"
      >
        {status === 'syncing' ? (
          t.syncing
        ) : status === 'error' ? (
          <>
            <MaterialIcon name="warning" size={14} /> {t.retry}
          </>
        ) : (
          <>
            <MaterialIcon name="cloud_upload" size={14} /> {hasCopy ? t.syncAgain : t.sync}
          </>
        )}
      </button>
    </div>
  );
}
