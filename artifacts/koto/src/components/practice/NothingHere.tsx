import type { StickerPose } from '../../constants/stickers';
import { Sticker } from './Sticker';

/** A list with nothing in it yet: Pingo beside the line that says why. */
export function NothingHere({ pose, children }: { pose: StickerPose; children: string }) {
  return (
    <div className="flex items-center gap-4">
      <Sticker pose={pose} className="w-[76px] h-auto shrink-0" />
      <p className="text-[17px] font-bold">{children}</p>
    </div>
  );
}
