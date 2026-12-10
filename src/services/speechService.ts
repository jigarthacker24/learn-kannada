import Tts from 'react-native-tts';
import Voice, { SpeechResultsEvent, SpeechErrorEvent } from '@react-native-voice/voice';

let ttsReady = false;

export async function initOfflineSpeech(): Promise<void> {
  if (ttsReady) return;
  try {
    await Tts.getInitStatus();
    await Tts.setDefaultLanguage('kn-IN');
    await Tts.setDefaultRate(0.48);
    await Tts.setDefaultPitch(1.0);
    ttsReady = true;
  } catch {
    // Fallback gracefully if device needs Kannada offline voice pack downloaded in Android Settings
    ttsReady = false;
  }
}

export async function speakKannada(text: string, slow = false): Promise<void> {
  try {
    await initOfflineSpeech();
    await Tts.stop();
    await Tts.setDefaultRate(slow ? 0.34 : 0.48);
    Tts.speak(text);
  } catch {
    // Silent fallback when TTS engine is unavailable
  }
}

export function stopSpeaking(): void {
  try {
    Tts.stop();
  } catch {}
}

export function startKannadaListening(
  onResult: (transcript: string) => void,
  onError: (msg: string) => void
): void {
  Voice.onSpeechResults = (e: SpeechResultsEvent) => {
    const first = e.value?.[0] ?? '';
    onResult(first);
  };
  Voice.onSpeechError = (e: SpeechErrorEvent) => {
    onError(e.error?.message || 'Speech recognition unavailable offline. Use Self-Check below.');
  };
  Voice.start('kn-IN', {
    EXTRA_PREFER_OFFLINE: true,
    EXTRA_LANGUAGE_MODEL: 'LANGUAGE_MODEL_FREE_FORM',
  }).catch(() => {
    onError('Offline Kannada speech pack not installed on device. Use Self-Check below.');
  });
}

export async function stopKannadaListening(): Promise<void> {
  try {
    await Voice.stop();
  } catch {}
}

export function scorePronunciation(target: string, spoken: string): number {
  const clean = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').trim();
  const a = clean(target);
  const b = clean(spoken);
  if (!a || !b) return 0;
  if (a === b) return 100;

  const dp: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  const dist = dp[a.length][b.length];
  return Math.max(0, Math.round((1 - dist / Math.max(a.length, b.length)) * 100));
}
