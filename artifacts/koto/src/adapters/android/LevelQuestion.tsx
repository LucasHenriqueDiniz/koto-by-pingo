import { useState, type ReactNode } from 'react';
import { useLocation } from 'wouter';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useStrings } from '../../contexts/LocaleContext';
import { hasStudied } from '../../services/progress/progress.local';
import { getSettings, updateSettings } from '../../services/settings/settings.local';
import { useOutsideDrill } from './ads';

/**
 * The app's first question, asked once, of someone who has studied nothing yet: whether they know some Japanese, so that
 * the path starts at the right place. Android's back button closes it with no answer, and it is not asked again; the
 * placement test stays on the path's page. `children` wait for the answer: they are what else may cover the screen on a
 * first start.
 */
export function LevelQuestion({ children }: { children: ReactNode }) {
  const t = useStrings().path.placement;
  const [path, navigate] = useLocation();
  const outside = useOutsideDrill();
  const [, setClosed] = useState(0);
  // Read at every render, not kept: a drill opened by the reminder counts as progress, and erasing the progress erases the answer.
  const settled = getSettings().levelAsked || hasStudied();

  const answer = (href: string) => {
    updateSettings({ levelAsked: true });
    // The new page renders this again. Not before it: the children would take the page being left for the one they are on.
    if (href === path) setClosed(count => count + 1);
    else navigate(href);
  };

  return (
    <>
      {settled && children}
      <AlertDialog open={!settled && outside} onOpenChange={open => !open && !getSettings().levelAsked && answer(path)}>
        <AlertDialogContent
          className="k-dialog sc-paper max-w-md outline-none"
          data-testid="level-question"
          // The question itself gets the focus: on one of the answers, the ring would make it look chosen.
          onOpenAutoFocus={event => {
            event.preventDefault();
            (event.currentTarget as HTMLElement).focus();
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>{t.banner.title}</AlertDialogTitle>
            <AlertDialogDescription>{t.firstQuestion.text}</AlertDialogDescription>
          </AlertDialogHeader>
          <div className="grid gap-3">
            <button type="button" className="pg-btn" onClick={() => answer('/trilha/nivelamento')} data-testid="level-test">{t.banner.cta}</button>
            <button type="button" className="pg-btn" onClick={() => answer('/trilha')} data-testid="level-zero">{t.firstQuestion.fromZero}</button>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
