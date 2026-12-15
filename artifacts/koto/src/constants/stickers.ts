/**
 * Pingo's small stickers, cut tight around him: the feedback after an answer and the tip beside a
 * question, at 60 to 76 px. They are the family's own files (concursos-app, `public/site/`), so the
 * feedback looks the same as on pingoestudos.com. Width and height are the files', so the browser
 * keeps the space before the picture loads. The big poses for pages are in `landingAssets.ts`.
 */
export const STICKERS = {
  /** After a right answer. */
  celebrate: { src: '/pingo-celebrate-360.webp', width: 360, height: 343 },
  /** After a wrong answer. */
  crying: { src: '/pingo-crying-360.webp', width: 342, height: 360 },
  /** Beside a tip. */
  happy: { src: '/pingo-happy-360.webp', width: 322, height: 360 },
} as const;

export type StickerPose = keyof typeof STICKERS;
