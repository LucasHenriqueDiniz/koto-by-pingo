import { useEffect } from 'react';
import { useStrings } from '../contexts/LocaleContext';
import { onProgressNotSaved } from '../services/progress/progress.storage';
import { toast } from './use-toast';

/** Tells the learner, once per visit, that their progress is no longer being saved. It stays until closed. */
export function useProgressNotSavedNotice() {
  const notice = useStrings().common.progressNotSaved;

  useEffect(
    () => onProgressNotSaved(() => toast({ title: notice.title, description: notice.description, duration: Infinity })),
    [notice],
  );
}
