import type { PathLevelId } from '../../types/path';
import type { Falling } from '../scene/Life';

export interface Place {
  /** Names the drawings of public/art: place-, ground-, step-<name>-on/off. */
  art: 'village' | 'gates' | 'bamboos' | 'lake' | 'castle' | 'city' | 'summit';
  /** What falls over it, one kind after the other. */
  falls: Falling[];
}

/** Each level is a place of the journey, from the village under the mountain to its top. */
export const PLACES: Record<PathLevelId, Place> = {
  'nivel-0': { art: 'village', falls: ['petal'] },
  'nivel-1': { art: 'gates', falls: ['maple'] },
  n5: { art: 'bamboos', falls: ['bamboo'] },
  n4: { art: 'lake', falls: ['petal'] },
  n3: { art: 'castle', falls: ['maple', 'ginkgo'] },
  n2: { art: 'city', falls: [] },
  n1: { art: 'summit', falls: ['flake'] },
};
