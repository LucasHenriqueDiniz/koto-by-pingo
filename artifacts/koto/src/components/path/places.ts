import type { PathLevelId } from '../../types/path';

export interface Place {
  /** Names the drawings of public/art: place-, ground-, step-<name>-on/off. */
  art: 'village' | 'gates' | 'bamboos' | 'lake' | 'castle' | 'city' | 'summit';
  /** What stands by the road, `side-<name>`, with its size in pixels on a computer. */
  sides: { name: string; width: number; height: number }[];
}

const side = (name: string, width: number, height: number) => ({ name, width, height });

/** Each level is a place of the journey, from the village under the mountain to its top. */
export const PLACES: Record<PathLevelId, Place> = {
  'nivel-0': { art: 'village', sides: [side('tree', 94, 112), side('farmhouse', 148, 118), side('cherry', 128, 116)] },
  'nivel-1': { art: 'gates', sides: [side('cedar', 88, 122), side('stone-lantern', 68, 114), side('torii', 132, 118)] },
  n5: { art: 'bamboos', sides: [side('bamboo', 76, 178), side('stone-lantern', 68, 114), side('bamboo', 66, 154)] },
  n4: { art: 'lake', sides: [side('lily', 118, 60), side('boat', 142, 84), side('cherry', 128, 116)] },
  n3: { art: 'castle', sides: [side('maple', 122, 126), side('banner', 50, 130), side('ginkgo', 122, 126)] },
  n2: { art: 'city', sides: [side('stall', 146, 134), side('vending', 78, 134), side('banner', 50, 130)] },
  n1: { art: 'summit', sides: [side('snow-cedar', 92, 136), side('snowman', 96, 114), side('snow-cedar', 78, 116)] },
};
