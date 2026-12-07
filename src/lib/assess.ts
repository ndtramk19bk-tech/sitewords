// Pronunciation assessment with Azure AI Speech (free F0 tier: 5 audio hours a month, then it simply stops).
// The key is typed by the user in Settings and stays on this device; it is never in the code or the backup file.
// The SDK is large, so it is only downloaded the first time scoring is used.
import { getState, update } from './store';

export type Phone = { p: string; score: number };
export type WordScore = { word: string; status: 'wait' | 'heard' | 'ok' | 'mid' | 'bad' | 'miss'; score?: number; phones?: Phone[] };
export type Scores = { overall: number; accuracy: number; fluency: number; completeness: number };
export type AssessCallbacks = {
  onUpdate: (words: WordScore[]) => void;
  onDone: (words: WordScore[], scores: Scores | null) => void;
  onError: (msg: string) => void;
};

/** Longest one attempt can run, to protect the free monthly hours. */
const MAX_SECONDS = 45;
export const FREE_SECONDS = 5 * 3600;

export const assessReady = () => !!(getState().settings.azKey && getState().settings.azRegion);

/* ---------- monthly usage (a local estimate; Azure's own count is in the Azure portal) ---------- */

const monthKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}`;
};
export const usedSeconds = () => {
  const u = getState().azUse;
  return u && u.m === monthKey() ? u.s : 0;
};
function addUsage(sec: number) {
  const m = monthKey();
  update((s) => {
    s.azUse = { m, s: (s.azUse?.m === m ? s.azUse.s : 0) + Math.round(sec) };
  });
}

/* ---------- matching what was heard against the reference sentence ---------- */

const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
function numWords(n: number): string[] {
  if (n < 20) return [ONES[n]];
  if (n < 100) return [TENS[Math.floor(n / 10) - 2], ...(n % 10 ? [ONES[n % 10]] : [])];
  if (n < 1000) return [ONES[Math.floor(n / 100)], 'hundred', ...(n % 100 ? numWords(n % 100) : [])];
  return [String(n)];
}
const norm = (w: string) => w.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9']/g, '');

/** Reference words as shown on screen, plus the spoken tokens each one is matched with ("250" → two hundred fifty). */
export function refWords(text: string) {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((shown) => {
      const n = norm(shown);
      const spoken = /^\d+$/.test(n) ? numWords(+n) : [n];
      return { shown, spoken };
    })
    .filter((w) => w.spoken[0]);
}

/** Longest common subsequence: which reference token positions were heard, and by which recognised token. */
function align(ref: string[], heard: string[]) {
  const n = ref.length;
  const m = heard.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--) dp[i][j] = ref[i] === heard[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const map = new Map<number, number>();
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (ref[i] === heard[j]) {
      map.set(i, j);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return map;
}

type AzWord = { Word: string; PronunciationAssessment?: { AccuracyScore?: number }; Phonemes?: { Phoneme?: string; PronunciationAssessment?: { AccuracyScore?: number } }[] };

const statusOf = (score: number): WordScore['status'] => (score >= 80 ? 'ok' : score >= 60 ? 'mid' : 'bad');

/** Builds the coloured word list from final results (scored) and the current partial text (just "heard"). */
export function build(text: string, finals: AzWord[], interim: string, done: boolean): WordScore[] {
  const ref = refWords(text);
  const flat: { tok: string; w: number }[] = [];
  ref.forEach((r, w) => r.spoken.forEach((tok) => flat.push({ tok, w })));
  const heardFinal = finals.map((x) => norm(x.Word));
  const heardAll = heardFinal.concat(interim.split(/\s+/).map(norm).filter(Boolean));
  const mapAll = align(
    flat.map((f) => f.tok),
    heardAll
  );

  return ref.map((r, w) => {
    const idx = flat.map((f, k) => (f.w === w ? k : -1)).filter((k) => k >= 0);
    const hits = idx.map((k) => mapAll.get(k)).filter((j): j is number => j !== undefined);
    const scored = hits.filter((j) => j < finals.length).map((j) => finals[j]);
    if (scored.length) {
      const score = Math.round(scored.reduce((a, x) => a + (x.PronunciationAssessment?.AccuracyScore ?? 0), 0) / scored.length);
      const phones = scored.flatMap((x) => (x.Phonemes || []).map((p) => ({ p: p.Phoneme || '', score: Math.round(p.PronunciationAssessment?.AccuracyScore ?? 0) })));
      return { word: r.shown, status: statusOf(score), score, phones };
    }
    if (hits.length) return { word: r.shown, status: 'heard' };
    return { word: r.shown, status: done ? 'miss' : 'wait' };
  });
}

export function summarise(words: WordScore[], fluency: number[]): Scores | null {
  const scored = words.filter((w) => w.score !== undefined);
  if (!scored.length) return null;
  const accuracy = Math.round(scored.reduce((a, w) => a + (w.score || 0), 0) / scored.length);
  const completeness = Math.round((scored.length / words.length) * 100);
  const flu = fluency.length ? Math.round(fluency.reduce((a, b) => a + b, 0) / fluency.length) : accuracy;
  // Azure's reading-scenario formula without prosody: 0.6 × lowest + 0.2 × the other two.
  const [s0, s1, s2] = [accuracy, flu, completeness].sort((a, b) => a - b);
  return { overall: Math.round(0.6 * s0 + 0.2 * s1 + 0.2 * s2), accuracy, fluency: flu, completeness };
}

/* ---------- running one attempt ---------- */

function errorText(code: string, details: string) {
  if (/AuthenticationFailure|401/.test(code + details)) return 'Khoá hoặc vùng (region) chưa đúng. Kiểm tra lại trong Cài đặt.';
  if (/Forbidden|TooManyRequests|403|429|quota/i.test(code + details)) return 'Đã hết giờ miễn phí của tháng này (hoặc gửi quá nhanh). Tháng sau dùng tiếp được.';
  if (/ConnectionFailure|1006|network/i.test(code + details)) return 'Không kết nối được tới Azure. Kiểm tra mạng rồi thử lại.';
  if (/microphone|Permission|NotAllowed/i.test(details)) return 'Không mở được micro. Vào Cài đặt iPhone > SiteWords (hoặc Safari) > Micro để cho phép.';
  return 'Không chấm được: ' + (details || code);
}

/** Starts listening and scoring `text`. Returns a function that stops the attempt early. */
export async function startAssess(text: string, cb: AssessCallbacks): Promise<() => void> {
  const { azKey, azRegion } = getState().settings;
  if (import.meta.env.DEV && azKey === 'demo') return demoRun(text, cb);
  const sdk = await import('microsoft-cognitiveservices-speech-sdk');

  const config = sdk.SpeechConfig.fromSubscription(azKey, azRegion);
  // en-US gives the most detail (IPA names for each sound); other English locales only give numbers.
  config.speechRecognitionLanguage = 'en-US';
  const recognizer = new sdk.SpeechRecognizer(config, sdk.AudioConfig.fromDefaultMicrophoneInput());
  const pa = sdk.PronunciationAssessmentConfig.fromJSON(
    JSON.stringify({ referenceText: text, gradingSystem: 'HundredMark', granularity: 'Phoneme', phonemeAlphabet: 'IPA', enableMiscue: false })
  );
  pa.applyTo(recognizer);

  const finals: AzWord[] = [];
  const fluency: number[] = [];
  const total = refWords(text).reduce((a, r) => a + r.spoken.length, 0);
  const t0 = Date.now();
  let finished = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const finish = (err?: string) => {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    addUsage((Date.now() - t0) / 1000);
    const close = () => {
      try {
        recognizer.close();
      } catch {
        /* already closed */
      }
    };
    recognizer.stopContinuousRecognitionAsync(close, close);
    if (err) return cb.onError(err);
    const words = build(text, finals, '', true);
    cb.onDone(words, summarise(words, fluency));
  };

  recognizer.recognizing = (_s, e) => {
    if (!finished) cb.onUpdate(build(text, finals, e.result.text, false));
  };
  recognizer.recognized = (_s, e) => {
    if (finished || e.result.reason !== sdk.ResultReason.RecognizedSpeech) return;
    try {
      const json = JSON.parse(e.result.properties.getProperty(sdk.PropertyId.SpeechServiceResponse_JsonResult));
      const best = json?.NBest?.[0];
      if (best?.Words) finals.push(...best.Words);
      if (typeof best?.PronunciationAssessment?.FluencyScore === 'number') fluency.push(best.PronunciationAssessment.FluencyScore);
    } catch {
      /* ignore a malformed segment */
    }
    const words = build(text, finals, '', false);
    cb.onUpdate(words);
    // Stop by itself once every word of the sentence has been heard.
    const heard = align(
      refWords(text).flatMap((r) => r.spoken),
      finals.map((x) => norm(x.Word))
    ).size;
    if (heard >= total) finish();
  };
  recognizer.canceled = async (_s, e) => {
    if (e.reason !== sdk.CancellationReason.Error) return finish();
    const code = String(sdk.CancellationErrorCode[e.errorCode]);
    // A browser can't see the 401 behind a failed WebSocket, so check the key separately (uses no audio time).
    if (/ConnectionFailure/.test(code) && !finished) {
      const t = await testKey(azKey, azRegion);
      if (/không đúng/.test(t)) return finish('Khoá hoặc vùng (region) chưa đúng. Kiểm tra lại trong Cài đặt.');
    }
    finish(errorText(code, e.errorDetails || ''));
  };

  timer = setTimeout(() => finish(), MAX_SECONDS * 1000);
  recognizer.startContinuousRecognitionAsync(
    () => {
      if (!finished) cb.onUpdate(build(text, finals, '', false));
    },
    (err) => finish(errorText('', String(err)))
  );
  return () => finish();
}

/** Checks the key and region without using any audio time. */
export async function testKey(key: string, region: string): Promise<string> {
  try {
    const r = await fetch(`https://${region}.api.cognitive.microsoft.com/sts/v1.0/issueToken`, {
      method: 'POST',
      headers: { 'Ocp-Apim-Subscription-Key': key }
    });
    if (r.ok) return 'Khoá hợp lệ. Có thể dùng chấm phát âm.';
    if (r.status === 401) return 'Khoá không đúng, hoặc khoá thuộc vùng khác.';
    return `Azure trả lỗi ${r.status}. Kiểm tra lại khoá và vùng.`;
  } catch {
    return 'Không kiểm tra được (mạng hoặc vùng không đúng).';
  }
}

/** Dev only (key "demo" on `npm run dev`): fake results to check the screen without Azure. Removed from production builds. */
function demoRun(text: string, cb: AssessCallbacks): () => void {
  const toks = refWords(text).flatMap((r) => r.spoken);
  const finals: AzWord[] = [];
  let i = 0;
  const t = setInterval(() => {
    i++;
    if (i <= toks.length) return cb.onUpdate(build(text, finals, toks.slice(0, i).join(' '), false));
    clearInterval(t);
    toks.slice(0, -1).forEach((w, k) => {
      if (k === 2) return; // pretend one word was skipped
      const sc = [95, 55, 72, 88][k % 4];
      finals.push({ Word: w, PronunciationAssessment: { AccuracyScore: sc }, Phonemes: w.split('').slice(0, 4).map((c, j) => ({ Phoneme: c, PronunciationAssessment: { AccuracyScore: j === 3 ? sc - 30 : 92 } })) });
    });
    const words = build(text, finals, '', true);
    cb.onDone(words, summarise(words, [78]));
  }, 250);
  return () => clearInterval(t);
}
