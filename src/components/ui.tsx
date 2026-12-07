import type { ComponentChildren } from 'preact';
import { beaverInner, type Expr } from './beaver';
import { speak } from '../lib/tts';
import { back, go } from '../lib/router';

export function Mascot({ expr = 'happy', size = 72 }: { expr?: Expr; size?: number }) {
  return (
    <svg
      class="mascot"
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role="img"
      aria-label="Hải ly kỹ sư"
      dangerouslySetInnerHTML={{ __html: beaverInner(expr) }}
    />
  );
}

const P: Record<string, string> = {
  spk: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  stop: '<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  book: '<path d="M4 5h5a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4zM20 5h-5a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h6z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  arr: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  redo: '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4v4.5H9"/>',
  cards: '<rect x="4" y="6" width="13" height="15" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v12"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  trash: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  map: '<path d="M9 4L3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5zM9 4v13.5M15 6.5V20"/>',
  shuffle: '<path d="M4 7h3c5 0 5 10 10 10h3M4 17h3c2 0 3-1.5 4-3M17 4l3 3-3 3M17 14l3 3-3 3M14 9c1-1.3 2-2 3-2h3"/>'
};

export function Icon({ n, s = 22 }: { n: string; s?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={s}
      height={s}
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: P[n] }}
    />
  );
}

/** Speaker button. stopPropagation so tapping it doesn't flip the card behind it. */
export function Say({ text, s = 24, label = 'Nghe', slow = false, cls = 'ic' }: { text: string; s?: number; label?: string; slow?: boolean; cls?: string }) {
  return (
    <button
      class={cls}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        speak(text, { slow });
      }}
    >
      <Icon n="spk" s={s} />
    </button>
  );
}

export function TopBar({ title, right, onBack, icon = 'back' }: { title?: ComponentChildren; right?: ComponentChildren; onBack?: () => void; icon?: string }) {
  return (
    <header class="bar">
      <button class="ic" aria-label={icon === 'x' ? 'Thoát' : 'Quay lại'} onClick={onBack || (() => back())}>
        <Icon n={icon} />
      </button>
      <div class="bar-t">{title}</div>
      {right ?? <span />}
    </header>
  );
}

const TABS: [string, string, string][] = [
  ['', 'map', 'Lộ trình'],
  ['lib', 'book', 'Thư viện'],
  ['recs', 'mic', 'Ghi âm'],
  ['settings', 'gear', 'Cài đặt']
];

export function BottomNav({ cur }: { cur: string }) {
  return (
    <nav class="nav">
      {TABS.map(([path, icon, label]) => (
        <button key={path} aria-current={cur === path ? 'page' : undefined} onClick={() => go(path)}>
          <Icon n={icon} />
          {label}
        </button>
      ))}
    </nav>
  );
}

export function ago(t: number) {
  const d = new Date(t);
  const now = new Date();
  const day = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diff = Math.round((day(now) - day(d)) / 86400000);
  if (diff <= 0) return 'hôm nay';
  if (diff === 1) return 'hôm qua';
  if (diff < 7) return `${diff} ngày trước`;
  if (diff < 14) return 'tuần trước';
  return `${d.getDate()}/${d.getMonth() + 1}`;
}
