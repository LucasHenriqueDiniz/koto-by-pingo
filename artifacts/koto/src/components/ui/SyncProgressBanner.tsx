import { useState } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { syncProgressToRemote } from '../../services/progress/progress.remote';
import { hasSyncedToRemote, markSyncedToRemote } from '../../services/progress/progress.local';
import { useStrings } from '../../contexts/LocaleContext';
import { usePlatform } from '../../contexts/PlatformContext';

interface SyncProgressBannerProps {
  hasLocalProgress: boolean;
}

/** Post-login banner offering to sync local progress with the cloud account (D1). */
export function SyncProgressBanner({ hasLocalProgress }: SyncProgressBannerProps) {
  const { accounts } = usePlatform();
  const { isAuthenticated, user } = accounts.useCurrentUser();
  const getToken = accounts.useGetToken();
  const [status, setStatus] = useState<'idle' | 'syncing' | 'done' | 'error'>('idle');
  const t = useStrings().app.syncBanner;

  if (!isAuthenticated || !hasLocalProgress || hasSyncedToRemote() || status === 'done') {
    return null;
  }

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
    <div className="bg-card border border-card-border rounded-2xl p-4 flex items-center justify-between flex-wrap gap-3" data-testid="sync-progress-banner">
      <div className="flex items-center gap-3">
        <MaterialIcon name="cloud_upload" size={20} className="text-primary flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-foreground">{t.title}</p>
          <p className="text-xs text-muted-foreground">
            {status === 'error' ? t.error : t.prompt}
          </p>
        </div>
      </div>
      <button
        onClick={handleSync}
        disabled={status === 'syncing'}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-60"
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
            <MaterialIcon name="check" size={14} /> {t.sync}
          </>
        )}
      </button>
    </div>
  );
}
