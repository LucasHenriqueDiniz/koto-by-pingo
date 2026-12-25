import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { useStrings } from '../../contexts/LocaleContext';
import { VoiceList } from './VoiceList';

/** The choice of the voice over the page, so nobody leaves a lesson to make it. */
export default function VoiceDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const t = useStrings().common.voice;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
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
