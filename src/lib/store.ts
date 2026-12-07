import { get, set } from 'idb-keyval';
import { useEffect, useReducer } from 'preact/hooks';
import type { Word } from '../data/types';
import { BASE_WORDS } from '../data';

/** Per-word progress. c/w = right/wrong count, s = right answers in a row, r = in the review list. */
export type WordProg = { c: number; w: number; s: number; r: boolean; last: number };
export type QuizRec = { deck: string; at: number; score: number; total: number; wrong: string[] };
export type Settings = {
  voice: string; // voiceURI, '' = automatic (en-AU, then en-GB, then en-US)
  rate: number;
  autoSpeak: boolean;
  theme: 'auto' | 'light' | 'dark';
  quizSize: number;
  openAll: boolean; // ignore the lock and open every lesson
  azKey: string; // Azure Speech key, typed by the user; stays on this device, never exported
  azRegion: string; // Azure region of that key, e.g. southeastasia
};
export type State = {
  prog: Record<string, WordProg>;
  history: QuizRec[];
  custom: Word[];
  settings: Settings;
  lastDeck: string;
  seen: Record<string, number>; // deck -> highest card count viewed in one session
  /* roadmap */
  done: Record<string, number>; // `${unitId}:${stepIndex}` -> when it was done
  unlocked: Record<string, number>; // unitId -> when it was unlocked (first unit is always open)
  scripts: Record<string, string>; // script id -> text edited by the user
  drafts: Record<string, string>; // email id -> the user's own draft
  recs: RecMeta[]; // recordings; the audio itself lives in IndexedDB under `rec:${id}`
  azUse?: { m: string; s: number }; // seconds of audio sent to Azure this month (local estimate)
};
export type RecMeta = { id: string; topic: string; at: number; dur: number; type: string };

const KEY = 'sitewords-v1';
/** A word leaves the review list after this many right answers in a row. */
export const CLEAR_AFTER = 2;

export const defaults = (): State => ({
  prog: {},
  history: [],
  custom: [],
  settings: { voice: '', rate: 0.95, autoSpeak: false, theme: 'auto', quizSize: 10, openAll: false, azKey: '', azRegion: 'southeastasia' },
  lastDeck: 'concrete',
  seen: {},
  done: {},
  unlocked: {},
  scripts: {},
  drafts: {},
  recs: []
});

let state: State = defaults();
const subs = new Set<() => void>();
let timer: ReturnType<typeof setTimeout> | undefined;

export const getState = () => state;

function persist() {
  clearTimeout(timer);
  timer = setTimeout(flush, 300);
}
export function flush() {
  clearTimeout(timer);
  return set(KEY, state).catch(() => {});
}

/** Mutate state inside fn, then re-render subscribers and save. */
export function update(fn: (s: State) => void) {
  fn(state);
  state = { ...state };
  subs.forEach((f) => f());
  persist();
}

export function replaceState(s: Partial<State>) {
  const d = defaults();
  state = { ...d, ...s, settings: { ...d.settings, ...(s.settings || {}) } };
  subs.forEach((f) => f());
  return flush();
}

export async function loadState() {
  try {
    const s = (await get(KEY)) as Partial<State> | undefined;
    if (s) {
      const d = defaults();
      state = { ...d, ...s, settings: { ...d.settings, ...(s.settings || {}) } };
    }
  } catch {
    /* private mode or blocked storage: run with defaults */
  }
  try {
    await navigator.storage?.persist?.();
  } catch {
    /* ignore */
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
  });
}

export function useAppState() {
  const [, force] = useReducer((x: number) => x + 1, 0);
  useEffect(() => {
    const f = () => force(0);
    subs.add(f);
    return () => {
      subs.delete(f);
    };
  }, []);
  return state;
}

/* ---------- words ---------- */

export const allWords = (s: State = state) => BASE_WORDS.concat(s.custom);
export const wordsOf = (deck: string, s: State = state) => allWords(s).filter((w) => w.deck === deck);
export const reviewWords = (deck: string | 'all', s: State = state) =>
  allWords(s).filter((w) => s.prog[w.id]?.r && (deck === 'all' || w.deck === deck));
export const wordById = (id: string, s: State = state) => allWords(s).find((w) => w.id === id);

/* ---------- progress rules ---------- */

function touch(s: State, id: string) {
  return (s.prog[id] ||= { c: 0, w: 0, s: 0, r: false, last: 0 });
}

/** Quiz answer: wrong puts the word in review; CLEAR_AFTER right answers in a row take it out. */
export function recordAnswer(id: string, ok: boolean) {
  update((s) => {
    const p = touch(s, id);
    p.last = Date.now();
    if (ok) {
      p.c++;
      p.s++;
      if (p.r && p.s >= CLEAR_AFTER) p.r = false;
    } else {
      p.w++;
      p.s = 0;
      p.r = true;
    }
  });
}

/** Flashcard self-mark: "Chưa nhớ" adds to review, "Nhớ rồi" counts as a right answer. */
export function markCard(id: string, remembered: boolean) {
  if (remembered) return recordAnswer(id, true);
  update((s) => {
    const p = touch(s, id);
    p.last = Date.now();
    p.s = 0;
    p.r = true;
  });
}

export function saveQuiz(rec: QuizRec) {
  update((s) => {
    s.history = [rec, ...s.history].slice(0, 300);
  });
}

export const lastQuiz = (deck: string, s: State = state) => s.history.find((h) => h.deck === deck);
