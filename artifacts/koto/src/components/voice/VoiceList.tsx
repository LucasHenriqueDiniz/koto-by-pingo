import { useId, useState } from 'react';
import { MaterialIcon } from '../ui/MaterialIcon';
import { Art } from '../scene/Art';
import { usePlatform } from '../../contexts/PlatformContext';
import { useStrings } from '../../contexts/LocaleContext';
import { useSpeak } from '../../hooks/useSpeak';
import { VOICE_IDS, VOICE_SAMPLE, type VoiceChoice } from '../../data/voices';
import { chooseVoice, useVoice } from '../../services/voice/voiceChoice';

const CHOICES: readonly VoiceChoice[] = [...VOICE_IDS, 'device'];

/** Who reads aloud: choosing one says a sentence with it, and it is the voice of the whole app from then on. */
export function VoiceList() {
  const t = useStrings().common.voice;
  const { speech } = usePlatform();
  const speak = useSpeak();
  const voice = useVoice();
  const [speaking, setSpeaking] = useState(false);
  const group = useId();

  // A click is also what the arrow keys send, and what a second tap on the same voice does: it says the sentence again.
  const listen = (choice: VoiceChoice) => {
    chooseVoice(choice);
    speak(VOICE_SAMPLE, 0.85, { onStart: () => setSpeaking(true), onEnd: () => setSpeaking(false) });
  };

  return (
    <fieldset className="vc-list">
      <legend className="sr-only">{t.title}</legend>
      {CHOICES.map(choice => {
        const silent = choice === 'device' && !speech.deviceCanRead();
        return (
          <label key={choice} className="vc-option" data-testid={`voice-${choice}`}>
            <input type="radio" name={group} value={choice} checked={voice === choice} disabled={silent} onChange={() => undefined} onClick={() => listen(choice)} />
            <span className="vc-portrait">
              <Art name={`voice-${choice}`} className="vc-face" />
              {voice === choice && <MaterialIcon name="check_circle" filled size={24} className="vc-check" />}
            </span>
            <span>
              <strong>{t.names[choice]}</strong>{' '}
              {silent ? t.deviceSilent : t.about[choice]}
            </span>
            <span className="vc-sound" data-speaking={(speaking && voice === choice) || undefined}><MaterialIcon name="volume_up" size={24} /></span>
          </label>
        );
      })}
      <p className="text-[15px] leading-snug text-(--color-text-secondary)">{t.note}</p>
    </fieldset>
  );
}
