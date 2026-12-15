/**
 * Pingo's sticker poses (docs/claude/brand.md), named by what he is doing. Each page picks the one
 * that fits; the landing page uses them all.
 */
export const LANDING_ASSETS = {
  /** Sitting with a laptop: the learner's home, the landing's progress section. */
  laptop: '/pingo-laptop.webp',
  /** Holding an あ card under a torii: the path. */
  hiragana: '/pingo-hiragana.webp',
  /** Jumping with open wings: the landing's hero. */
  celebrate: '/pingo-celebrate.webp',
  /** Pointing at a board: the landing's last call. */
  showing: '/pingo-showing.webp',
  /** Writing with a brush: the footer. */
  writing: '/pingo-writing.webp',
} as const;
