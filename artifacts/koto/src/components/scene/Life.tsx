import { useEffect, type CSSProperties } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useStrings } from '@/contexts/LocaleContext';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { artOf } from './Art';

export type Falling = 'petal' | 'maple' | 'ginkgo' | 'bamboo' | 'flake';

/** What falls over a scene, by place in the row: how far across, how late, how slow, how big. Uneven on purpose. */
const FALL = [[6, 0, 13, 1], [19, 5.5, 16, 0.7], [31, 9, 12, 1.1], [44, 2.5, 17, 0.8], [57, 11, 14, 0.9], [69, 6.5, 18, 0.7], [78, 1.2, 13, 1.1], [90, 8, 15, 0.85], [13, 12, 19, 0.65], [50, 14, 15, 0.75], [84, 13.5, 20, 0.6], [37, 15, 18, 0.7]];

/** Petals, leaves or snow over the part of a scene that is on screen. Only a transform moves, and it can be stopped. */
export function Drift({ of }: { of: Falling[] }) {
  return (
    <div className="life-drift" aria-hidden="true">
      <div>
        {FALL.map(([x, wait, time, size], i) => (
          <i key={i} style={{ '--x': `${x}%`, '--wait': `${-wait}s`, '--time': `${time}s`, '--size': size } as CSSProperties}>
            <span className={`art life-${of[i % of.length]}`} style={artOf(`fly-${of[i % of.length]}`)} />
          </i>
        ))}
      </div>
    </div>
  );
}

/** Stops and starts everything that moves by itself, and remembers the choice. */
export function StillButton({ className = '' }: { className?: string }) {
  const t = useStrings().common.motion;
  const [still, setStill] = useLocalStorage('scene_still', false);
  useEffect(() => {
    document.documentElement.toggleAttribute('data-still', still);
  }, [still]);
  return (
    <button type="button" className={`life-button ${className}`} aria-pressed={still} aria-label={t.stop} title={still ? t.start : t.stop} onClick={() => setStill(!still)} data-testid="scene-still">
      <MaterialIcon name={still ? 'play_arrow' : 'pause'} size={22} />
    </button>
  );
}
