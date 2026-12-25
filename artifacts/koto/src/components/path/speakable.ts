import type { PathExample } from '../../types/path';

/** Japanese examples are spaced by phrase; speech reads them without the spaces. */
export const speakable = ({ japanese, reading = japanese }: Pick<PathExample, 'japanese' | 'reading'>) => ({ say: reading.replace(/\s+/g, ''), written: japanese.replace(/\s+/g, '') });
