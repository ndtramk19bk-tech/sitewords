import type { Word } from '../data/types';

export const shuffle = <T,>(a: T[]): T[] => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

export type QType = 'en2vi' | 'vi2en' | 'listen' | 'fill';
export type Question = {
  type: QType;
  word: Word;
  prompt: string; // text shown (empty for listen)
  options: string[];
  answer: string;
};

export const Q_LABEL: Record<QType, string> = {
  en2vi: 'Chọn nghĩa đúng',
  vi2en: 'Chọn từ tiếng Anh',
  listen: 'Nghe và chọn từ đúng',
  fill: 'Điền từ còn thiếu'
};

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Finds the word (with simple endings like -s, -ed, -ing) inside its example sentence. */
export function blankOut(w: Word): string | null {
  const re = new RegExp(`(^|[^A-Za-z])(${esc(w.en)})(s|es|d|ed|ing)?(?![A-Za-z])`, 'i');
  if (!re.test(w.ex)) return null;
  return w.ex.replace(re, (_m, pre) => `${pre}_____`);
}

function distractors(w: Word, pool: Word[], key: (x: Word) => string, n = 3) {
  const seen = new Set([key(w).toLowerCase()]);
  const samePos = shuffle(pool.filter((x) => x.id !== w.id && x.pos === w.pos));
  const rest = shuffle(pool.filter((x) => x.id !== w.id && x.pos !== w.pos));
  const out: string[] = [];
  for (const x of samePos.concat(rest)) {
    const k = key(x);
    if (seen.has(k.toLowerCase())) continue;
    seen.add(k.toLowerCase());
    out.push(k);
    if (out.length === n) break;
  }
  return out;
}

/**
 * Builds a quiz from `words`. Wrong options come from `pool` (the whole deck,
 * or all words when the deck is small) so every question has four choices.
 */
export function buildQuiz(words: Word[], pool: Word[], size: number): Question[] {
  const picked = shuffle(words).slice(0, size);
  const types: QType[] = ['en2vi', 'vi2en', 'listen', 'fill'];
  return picked.map((w, i) => {
    let type = types[(i + Math.floor(Math.random() * 4)) % 4];
    let prompt = '';
    const blank = blankOut(w);
    if (type === 'fill' && !blank) type = 'en2vi';
    let answer: string;
    let options: string[];
    if (type === 'en2vi') {
      prompt = w.en;
      answer = w.vi;
      options = [w.vi, ...distractors(w, pool, (x) => x.vi)];
    } else {
      answer = w.en;
      options = [w.en, ...distractors(w, pool, (x) => x.en)];
      if (type === 'vi2en') prompt = w.vi;
      if (type === 'fill') prompt = blank!;
    }
    return { type, word: w, prompt, options: shuffle(options), answer };
  });
}
