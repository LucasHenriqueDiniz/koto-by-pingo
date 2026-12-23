import { useSearch } from 'wouter';

export type SceneIdea = 1 | 2;

/** Which of the two drawings of the front page is on screen: the landscape, or Pingo's desk with `?ideia=2`. */
export function useSceneIdea(): SceneIdea {
  return new URLSearchParams(useSearch()).get('ideia') === '2' ? 2 : 1;
}
