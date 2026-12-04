import type { Deck, Row, Word } from './types';
import { concrete, steel, found, draw, bim, site, loads } from './vocab-tech';
import { meet, email, boss, social } from './vocab-office';

export const DECKS: Deck[] = [
  { id: 'concrete', title: 'Concrete & Reinforcement', vi: 'Bê tông & cốt thép', group: 'tech' },
  { id: 'steel', title: 'Structural Steel', vi: 'Kết cấu thép', group: 'tech' },
  { id: 'found', title: 'Foundations & Piling', vi: 'Móng & cọc', group: 'tech' },
  { id: 'draw', title: 'Drawings & Documentation', vi: 'Bản vẽ & hồ sơ', group: 'tech' },
  { id: 'bim', title: 'BIM & Coordination', vi: 'BIM & phối hợp', group: 'tech' },
  { id: 'site', title: 'Site & Construction', vi: 'Công trường & thi công', group: 'tech' },
  { id: 'loads', title: 'Loads & Design Basics', vi: 'Tải trọng & thiết kế cơ bản', group: 'tech' },
  { id: 'meet', title: 'Meetings', vi: 'Họp', group: 'office' },
  { id: 'email', title: 'Email & Teams', vi: 'Email & nhắn tin', group: 'office' },
  { id: 'boss', title: 'Working with your manager', vi: 'Làm việc với sếp', group: 'office' },
  { id: 'social', title: 'Colleagues & small talk', vi: 'Đồng nghiệp & chuyện phiếm', group: 'office' },
  { id: 'mine', title: 'My words', vi: 'Từ bạn tự thêm', group: 'mine' }
];

const ROWS: Record<string, Row[]> = { concrete, steel, found, draw, bim, site, loads, meet, email, boss, social };

const slug = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Stable ids (deck:slug) so progress survives when words are added or reordered.
export const BASE_WORDS: Word[] = Object.entries(ROWS).flatMap(([deck, rows]) =>
  rows.map(([en, ipa, pos, vi, ex, exVi]) => ({ id: `${deck}:${slug(en)}`, deck, en, ipa, pos, vi, ex, exVi }))
);

export const deckById = (id: string) => DECKS.find((d) => d.id === id);
export { slug };
