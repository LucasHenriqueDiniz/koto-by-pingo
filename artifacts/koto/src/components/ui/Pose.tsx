import { LANDING_ASSETS } from '../../constants/landingAssets';
import { STICKERS } from '../../constants/stickers';

/**
 * Pingo's big stickers with where he is inside each file, in % (left, top, right, bottom). The files have air all
 * around him; cut to the drawing, he can stand on a line of the page.
 */
const POSES = {
  writing: { src: LANDING_ASSETS.writing, width: 640, height: 640, box: [23, 11, 79, 88] },
  celebrate: { src: LANDING_ASSETS.celebrate, width: 640, height: 640, box: [15, 6, 85, 88] },
  showing: { src: LANDING_ASSETS.showing, width: 640, height: 640, box: [10, 21, 90, 78] },
  laptop: { src: LANDING_ASSETS.laptop, width: 640, height: 640, box: [27, 10, 73, 84] },
  happy: { ...STICKERS.happy, box: [7, 0, 92, 99.5] },
} as const;

export type PoseName = keyof typeof POSES;

/** One of Pingo's poses, cut tight. Give it a width or a height, never both. Decoration. */
export function Pose({ pose, lazy = false, className = '' }: { pose: PoseName; lazy?: boolean; className?: string }) {
  const { src, width, height, box: [left, top, right, bottom] } = POSES[pose];
  const across = right - left;
  const down = bottom - top;
  return (
    <span
      aria-hidden="true"
      className={`relative block shrink-0 overflow-hidden pointer-events-none select-none ${className}`}
      style={{ aspectRatio: `${across * width} / ${down * height}` }}
    >
      <img
        src={src}
        alt=""
        width={width}
        height={height}
        loading={lazy ? 'lazy' : undefined}
        draggable={false}
        className="absolute max-w-none h-auto"
        style={{ width: `${10000 / across}%`, left: `${(-left * 100) / across}%`, top: `${(-top * 100) / down}%` }}
      />
    </span>
  );
}
