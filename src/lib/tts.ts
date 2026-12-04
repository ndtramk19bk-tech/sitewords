import { getState } from './store';

// Uses the iPhone's built-in voices through the Web Speech API (works offline in a home-screen PWA).
const synth: SpeechSynthesis | undefined = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
const PREFER = ['en-AU', 'en-GB', 'en-US'];

export function englishVoices(): SpeechSynthesisVoice[] {
  if (!synth) return [];
  return synth
    .getVoices()
    .filter((v) => /^en[-_]/i.test(v.lang))
    .sort((a, b) => a.lang.localeCompare(b.lang) || a.name.localeCompare(b.name));
}

export function onVoicesChanged(cb: () => void) {
  if (!synth) return () => {};
  synth.addEventListener?.('voiceschanged', cb);
  return () => synth.removeEventListener?.('voiceschanged', cb);
}

function pickVoice(): SpeechSynthesisVoice | undefined {
  const list = englishVoices();
  const want = getState().settings.voice;
  if (want) {
    const v = list.find((x) => x.voiceURI === want);
    if (v) return v;
  }
  for (const lang of PREFER) {
    const same = list.filter((x) => x.lang.replace('_', '-') === lang);
    // Prefer enhanced/premium voices when the user has downloaded them.
    const v = same.find((x) => /premium|enhanced/i.test(x.name)) || same[0];
    if (v) return v;
  }
  return list[0];
}

export function speak(text: string, opts: { slow?: boolean; onEnd?: () => void } = {}) {
  if (!synth || !text) return;
  try {
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice();
    if (v) u.voice = v;
    u.lang = v?.lang || 'en-AU';
    const base = getState().settings.rate || 0.95;
    u.rate = opts.slow ? base * 0.7 : base;
    if (opts.onEnd) {
      u.onend = opts.onEnd;
      u.onerror = opts.onEnd;
    }
    synth.speak(u);
  } catch {
    /* speech not available */
  }
}

export const stopSpeaking = () => synth?.cancel();
export const ttsAvailable = () => !!synth;
