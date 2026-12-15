import { STICKERS, type StickerPose } from '../../constants/stickers';

/** One of Pingo's small stickers. Decoration: the text beside it says what it means. */
export function Sticker({ pose, eager = false, className = '' }: { pose: StickerPose; eager?: boolean; className?: string }) {
  const sticker = STICKERS[pose];
  return (
    <img
      src={sticker.src}
      width={sticker.width}
      height={sticker.height}
      alt=""
      decoding="async"
      loading={eager ? 'eager' : 'lazy'}
      draggable={false}
      className={`select-none ${className}`}
    />
  );
}

/** Fetches the feedback stickers ahead, so they are there when the first answer is checked. */
export function preloadFeedbackStickers() {
  for (const pose of ['celebrate', 'crying'] as const) new Image().src = STICKERS[pose].src;
}
