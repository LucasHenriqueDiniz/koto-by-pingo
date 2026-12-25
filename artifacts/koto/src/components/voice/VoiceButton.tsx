import { lazy, Suspense, useState } from 'react';
import { MaterialIcon } from '../ui/MaterialIcon';
import { Art } from '../scene/Art';
import { useStrings } from '../../contexts/LocaleContext';
import { useVoice } from '../../services/voice/voiceChoice';

const VoiceDialog = lazy(() => import('./VoiceDialog'));

/** Says who is reading, and opens the choice. It stands near the buttons that play a sound. */
export function VoiceButton({ className = '' }: { className?: string }) {
  const t = useStrings().common.voice;
  const voice = useVoice();
  const name = t.names[voice];
  const [open, setOpen] = useState(false);
  /** The dialog is fetched at the first tap, and stays for the next ones. */
  const [asked, setAsked] = useState(false);
  const show = () => {
    setAsked(true);
    setOpen(true);
  };
  return (
    <>
      <button type="button" onClick={show} className={`vc-button ${className}`} aria-haspopup="dialog" aria-label={t.change(name)} data-testid="voice-button">
        <Art name={`voice-${voice}`} className="vc-face" />
        {t.button(name)}
        <MaterialIcon name="expand_more" size={20} />
      </button>
      {asked && (
        <Suspense fallback={null}>
          <VoiceDialog open={open} onOpenChange={setOpen} />
        </Suspense>
      )}
    </>
  );
}
