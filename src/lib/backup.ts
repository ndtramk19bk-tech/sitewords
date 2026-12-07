import type { Word } from '../data/types';
import { DECKS, slug } from '../data';
import { getState, replaceState, update, type State } from './store';

const stamp = () => {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

/** Saves a JSON backup. On iPhone this opens the share sheet → "Lưu vào Tệp". */
export async function exportBackup(): Promise<string> {
  // Never put the Azure key in the backup file.
  const st = getState();
  const safe = { ...st, settings: { ...st.settings, azKey: '' } };
  const data = JSON.stringify({ app: 'sitewords', version: 1, savedAt: Date.now(), state: safe });
  const name = `sitewords-backup-${stamp()}.json`;
  const file = new File([data], name, { type: 'application/json' });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file], title: name });
      return 'Đã mở bảng chia sẻ. Chọn “Lưu vào Tệp” để giữ bản sao lưu.';
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'Đã huỷ.';
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return `Đã tải xuống ${name}.`;
}

export async function importBackup(file: File): Promise<string> {
  const json = JSON.parse(await file.text());
  const s = (json?.state ?? json) as Partial<State>;
  if (!s || typeof s !== 'object' || !('prog' in s || 'custom' in s || 'history' in s)) {
    throw new Error('Tệp này không phải bản sao lưu của SiteWords.');
  }
  // Recordings live only on this device, so keep this device's list rather than the backup's.
  // Keep this device's recordings and Azure key rather than the backup's.
  const cur = getState();
  await replaceState({ ...s, recs: cur.recs, settings: { ...cur.settings, ...(s.settings || {}), azKey: cur.settings.azKey, azRegion: cur.settings.azRegion } });
  return `Đã khôi phục: ${Object.keys(s.prog || {}).length} từ có tiến độ, ${(s.custom || []).length} từ tự thêm, ${(s.history || []).length} lần làm quiz.`;
}

/* ---------- CSV import ---------- */

function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') q = false;
      else cell += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',' || ch === ';' || ch === '\t') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else cell += ch;
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim()));
}

const COLS = ['en', 'vi', 'ipa', 'pos', 'example', 'examplevi', 'deck'];

/** CSV columns: en, vi, ipa, pos, example, exampleVi, deck (header row optional). */
export async function importCSV(file: File): Promise<string> {
  const rows = parseCSV((await file.text()).replace(/^﻿/, ''));
  if (!rows.length) throw new Error('Tệp trống.');
  let idx = COLS.map((_, i) => i);
  const head = rows[0].map((c) => c.trim().toLowerCase().replace(/[^a-z]/g, ''));
  if (head.includes('en')) {
    idx = COLS.map((c) => head.indexOf(c));
    rows.shift();
  }
  const deckIds = new Set(DECKS.map((d) => d.id));
  const existing = new Set(getState().custom.map((w) => w.id));
  const added: Word[] = [];
  for (const r of rows) {
    const g = (k: number) => (idx[k] >= 0 ? (r[idx[k]] || '').trim() : '');
    const en = g(0);
    const vi = g(1);
    if (!en || !vi) continue;
    const deck = deckIds.has(g(6)) ? g(6) : 'mine';
    const id = `u:${deck}:${slug(en)}`;
    if (existing.has(id)) continue;
    existing.add(id);
    added.push({ id, deck, en, vi, ipa: g(2), pos: g(3), ex: g(4), exVi: g(5), custom: true });
  }
  update((s) => {
    s.custom = s.custom.concat(added);
  });
  return `Đã thêm ${added.length} từ.`;
}
