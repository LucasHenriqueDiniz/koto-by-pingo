import { MaterialIcon } from '../ui/MaterialIcon';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Art } from '../scene/Art';
import { useStrings } from '../../contexts/LocaleContext';
import { useVoice } from '../../services/voice/voiceChoice';
import { VoiceList } from './VoiceList';

/** Says who is reading, and opens the choice over the page. It stands near the buttons that play a sound. */
export function VoiceButton({ className = '' }: { className?: string }) {
  const t = useStrings().common.voice;
  const voice = useVoice();
  return (
    <Dialog>
      <DialogTrigger className={`vc-button ${className}`} aria-label={t.change(t.names[voice])} data-testid="voice-button">
        <Art name={`voice-${voice}`} className="vc-face" />
        {t.button(t.names[voice])}
        <MaterialIcon name="expand_more" size={20} />
      </DialogTrigger>
      <DialogContent className="k-dialog sc-paper max-w-md" data-testid="voice-dialog">
        <DialogHeader className="pr-12 text-left">
          <DialogTitle className="text-[22px]">{t.title}</DialogTitle>
          <DialogDescription className="text-[15.5px]">{t.hint}</DialogDescription>
        </DialogHeader>
        <VoiceList />
      </DialogContent>
    </Dialog>
  );
}
