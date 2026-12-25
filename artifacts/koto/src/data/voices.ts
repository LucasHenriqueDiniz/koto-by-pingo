/**
 * Who reads Japanese aloud, in the order every list shows them; the first is the one a visitor hears. The files of each are
 * in R2, in the folder of its id, and scripts/voices/ has how they were made and the licence of each model.
 */
export const VOICE_IDS = ['hana', 'aiko', 'hiro', 'kenji'] as const;

export type VoiceId = (typeof VOICE_IDS)[number];
/** A voice of the site, or the one of the device. */
export type VoiceChoice = VoiceId | 'device';

/** The recordings (docs/deploy.md). A new set goes in a new folder: a browser keeps these files for a year. */
export const VOICE_BASE = 'https://voz.pingoestudos.com/japones/v1';

/** What a voice says when it is chosen: "Eu gosto de gatos." */
export const VOICE_SAMPLE = { say: 'わたしはねこがすきです。', written: '私は猫が好きです。' };
