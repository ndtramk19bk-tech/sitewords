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

// Every new speak/stop bumps this, so a running chunk player knows it was interrupted.
let gen = 0;

function utter(text: string, slow?: boolean) {
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice();
  if (v) u.voice = v;
  u.lang = v?.lang || 'en-AU';
  const base = getState().settings.rate || 0.95;
  u.rate = slow ? base * 0.7 : base;
  return u;
}

export function speak(text: string, opts: { slow?: boolean; onEnd?: () => void } = {}) {
  if (!synth || !text) return;
  gen++;
  try {
    synth.cancel();
    const u = utter(text, opts.slow);
    if (opts.onEnd) {
      u.onend = opts.onEnd;
      u.onerror = opts.onEnd;
    }
    synth.speak(u);
  } catch {
    /* speech not available */
  }
}

export const stopSpeaking = () => {
  gen++;
  synth?.cancel();
};
export const ttsAvailable = () => !!synth;

// ---------- Shadowing player: chunk by chunk, karaoke words, pauses to repeat ----------

const JOIN = /^(and|but|because|so|where|when|which|while|than|if|until|before|after|or)$/i;

/** Split a sentence into short breath groups: at , ; : and before linking words in long stretches. */
export function chunkSentence(text: string): string[] {
  const out: string[] = [];
  for (const part of text.replace(/([,;:])\s+/g, '$1\n').split('\n')) {
    const w = part.split(/\s+/).filter(Boolean);
    let start = 0;
    for (let k = 3; k < w.length - 2; k++) {
      if (k - start >= 4 && JOIN.test(w[k])) {
        out.push(w.slice(start, k).join(' '));
        start = k;
      }
    }
    const rest = w.slice(start);
    // A tail of one or two words ("repetitive tasks.") is too short to pause for: keep it with the previous group.
    if (rest.length < 3 && out.length && start === 0) out[out.length - 1] += ' ' + rest.join(' ');
    else if (rest.length) out.push(rest.join(' '));
  }
  return out;
}

export type Cursor = { s: number; w: number; dur: number; gap: number };

// Characters per second of the current voice; learnt from real chunk durations.
let cps = 14;

/**
 * Speak sentences chunk by chunk. `onCursor` reports the word being spoken
 * (s = sentence, w = word index within the sentence, dur = ms for that word),
 * and during a pause w = first word not yet spoken, with gap = pause length in ms. Returns a stop function.
 */
export function playChunks(sentences: string[], opts: { slow?: boolean; pause?: boolean; onCursor: (c: Cursor | null) => void }) {
  if (!synth) {
    opts.onCursor(null);
    return () => {};
  }
  gen++;
  synth.cancel();
  const my = gen;
  let timer = 0;
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    clearTimeout(timer);
    opts.onCursor(null);
  };
  const alive = () => !over && gen === my;

  // Flatten to [sentence, firstWordIndex, chunkText] so the cursor maps back to sentence words.
  const plan: { s: number; w0: number; text: string }[] = [];
  sentences.forEach((sen, s) => {
    let w0 = 0;
    for (const c of opts.pause === false ? [sen] : chunkSentence(sen)) {
      plan.push({ s, w0, text: c });
      w0 += c.split(/\s+/).length;
    }
  });

  const run = (n: number) => {
    if (!alive()) return finish();
    if (n >= plan.length) return finish();
    const { s, w0, text } = plan[n];
    const words = text.split(/\s+/);
    const starts: number[] = [];
    let pos = 0;
    for (const w of words) {
      pos = text.indexOf(w, pos);
      starts.push(pos);
      pos += w.length;
    }
    const speed = opts.slow ? 0.7 : 1;
    const wordMs = (w: string) => ((w.length + 1) / (cps * speed)) * 1000;
    let cur = -1;
    let gotBoundary = false;
    let t0 = 0;
    const show = (k: number) => {
      if (k <= cur || k >= words.length || !alive()) return;
      cur = k;
      opts.onCursor({ s, w: w0 + k, dur: wordMs(words[k]), gap: 0 });
    };
    // Fallback when the voice sends no word boundaries: walk the words on a timer.
    const tick = (k: number) => {
      if (gotBoundary || !alive() || k >= words.length) return;
      show(k);
      timer = window.setTimeout(() => tick(k + 1), wordMs(words[k]));
    };
    const u = utter(text, opts.slow);
    u.onstart = () => {
      t0 = performance.now();
      tick(0);
    };
    u.onboundary = (e) => {
      if (e.name && e.name !== 'word') return;
      if (!gotBoundary) clearTimeout(timer);
      gotBoundary = true;
      let k = 0;
      while (k + 1 < starts.length && starts[k + 1] <= e.charIndex) k++;
      show(k);
    };
    const done = () => {
      clearTimeout(timer);
      if (!alive()) return finish();
      const took = t0 ? performance.now() - t0 : words.length * 400;
      if (t0 && took > 300) cps = cps * 0.6 + ((text.length / took) * 1000 * speed) * 0.4;
      if (n + 1 >= plan.length) return finish();
      // Pause about as long as the chunk took, so there is time to say it back.
      const gap = opts.pause === false ? 350 : Math.round(took * 1.15 + 500);
      opts.onCursor({ s, w: w0 + words.length, dur: 0, gap });
      timer = window.setTimeout(() => run(n + 1), gap);
    };
    u.onend = done;
    u.onerror = done;
    synth.speak(u);
  };
  run(0);
  return () => {
    gen++;
    synth.cancel();
    finish();
  };
}

