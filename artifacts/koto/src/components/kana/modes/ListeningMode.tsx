import { useState, useCallback, useMemo } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import type { KanaItem } from '../../../types/kana';
import { listeningOptions } from '../../../utils/kana';
import { useSpeak } from '../../../hooks/useSpeak';
import { usePlatform } from '../../../contexts/PlatformContext';
import { recordKanaAttempt } from '../../../services/progress/progress.local';
import { useKanaQueue } from '../../../hooks/useKanaQueue';
import { SessionStats } from '../../practice/SessionStats';
import { ChoiceList } from '../../practice/ChoiceList';
import { AnswerBar, NextButton, useFeedbackTitle } from '../../practice/AnswerBar';
import { useStrings } from '../../../contexts/LocaleContext';

interface ListeningModeProps {
  items: KanaItem[];
}

const WAVE_BARS = 7;

export function ListeningMode({ items }: ListeningModeProps) {
  const { current, currentIndex, sessionCorrect, sessionTotal, sessionAccuracy, registerResult, next } = useKanaQueue(items);
  const say = useSpeak();
  const { speech } = usePlatform();
  const [speaking, setSpeaking] = useState(false);
  const [noVoice, setNoVoice] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const strings = useStrings();
  const t = strings.kana;
  const noVoiceHint = strings.common.speech.noVoice;
  const p = strings.practice;

  // By the round too: with one kana in the queue, the next round would have it in the same place.
  const options = useMemo(() => (current ? listeningOptions(current) : []), [current, currentIndex]);

  const speak = useCallback(() => {
    if (!current || speaking) return;
    say(current.character, 0.8, {
      onStart: () => {
        setSpeaking(true);
        setNoVoice(false);
      },
      onEnd: () => setSpeaking(false),
      onUnavailable: () => setNoVoice(true),
    });
  }, [current, speaking, say]);

  const handleSelect = useCallback((romaji: string) => {
    if (!current || selected) return;
    setSelected(romaji);
    // With nothing to hear the answer is a guess, and says nothing about the kana. The voice is asked for
    // again here because the learner may answer before playing the sound.
    if (noVoice || !speech.isAvailable()) {
      setNoVoice(true);
      return;
    }
    const isCorrect = romaji === current.romaji;
    recordKanaAttempt(current.id, isCorrect, { mode: 'listening', group: current.group });
    registerResult(isCorrect);
  }, [current, selected, noVoice, speech, registerResult]);

  const handleNext = useCallback(() => {
    setSelected(null);
    next();
  }, [next]);

  const outcome = selected === null || !current ? null : selected === current.romaji ? 'correct' : 'wrong';
  const title = useFeedbackTitle(outcome, sessionTotal);

  if (!current) {
    return <p className="pg-statement text-center text-(--color-text-secondary)">{t.trainer.noItems}</p>;
  }

  return (
    <div className="grid gap-[18px]">
      <div className="pg-statement flex flex-col items-center gap-4 py-7 lg:py-9">
        <button
          type="button"
          onClick={speak}
          disabled={speaking}
          aria-label={t.trainer.playSound}
          className="grid place-items-center size-24 rounded-full bg-pg-sky text-white shadow-[0_6px_0_var(--pg-sky-edge)] active:translate-y-[6px] active:shadow-none transition-transform disabled:opacity-80"
          data-testid="kana-listening-play-btn"
        >
          <MaterialIcon name="volume_up" filled size={44} />
        </button>
        <div className="flex items-center gap-1 h-7" aria-hidden="true">
          {Array.from({ length: WAVE_BARS }).map((_, i) => (
            <span
              key={i}
              className={`w-[4px] h-full rounded-full bg-pg-sky-line ${speaking ? 'animate-kana-wave' : ''}`}
              style={{ animationDelay: `${i * 0.1}s`, transform: speaking ? undefined : 'scaleY(0.3)' }}
            />
          ))}
        </div>

        {noVoice && (
          <p role="status" className="text-[14px] font-bold text-(--color-text-secondary) text-center" data-testid="kana-listening-no-voice">
            {noVoiceHint}
          </p>
        )}
      </div>

      <ChoiceList
        legend={t.listening.prompt}
        choices={options.map(opt => ({
          id: opt.romaji,
          label: opt.character,
          lang: 'ja',
          'data-testid': `kana-listening-option-${opt.romaji}`,
        }))}
        selectedId={selected}
        correctId={current.romaji}
        onPick={handleSelect}
        variant="tile"
        columns={4}
        bodyClassName="text-4xl leading-none"
      />

      <AnswerBar
        outcome={outcome}
        hint={noVoice ? t.listening.noVoiceHint : p.pickHint}
        title={title}
        message={outcome === 'wrong' ? p.answerWas(`${current.character} (${current.romaji})`) : p.correctMessage}
      >
        {outcome && <NextButton outcome={outcome} onClick={handleNext} data-testid="kana-listening-next-btn" />}
        {!outcome && noVoice && (
          <button type="button" onClick={handleNext} className="pg-btn pg-btn-ghost" data-testid="kana-listening-skip-btn">
            {t.listening.skip}
          </button>
        )}
      </AnswerBar>

      <SessionStats correct={sessionCorrect} total={sessionTotal} accuracy={sessionAccuracy} />
    </div>
  );
}
