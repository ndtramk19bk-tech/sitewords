import { DECKS } from '../data';
import { ALL_SCENARIOS } from '../data/roadmap';
import { SOUNDS } from '../data/sounds';
import { SCRIPTS } from '../data/scripts';
import { PASSAGES } from '../data/shadow';
import { EMAILS } from '../data/emails';
import type { StepKind } from '../data/types';
import { BottomNav, Icon, ago } from '../components/ui';
import { go } from '../lib/router';
import { lastQuiz, reviewWords, useAppState, wordsOf, type State } from '../lib/store';
import { contentOpen } from '../lib/progress';

/** Words answered right at least once and not currently in the "wrong" list. */
const learned = (deck: string, s: State) => wordsOf(deck, s).filter((w) => (s.prog[w.id]?.c || 0) > 0 && !s.prog[w.id]?.r).length;

/** Word count inside a ring that fills with the share of words learned. */
function Ring({ n, done }: { n: number; done: number }) {
  const pct = n ? done / n : 0;
  const C = 2 * Math.PI * 19;
  return (
    <span class="num ring" role="img" aria-label={`${n} từ, đã thuộc ${done} (${Math.round(pct * 100)}%)`}>
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="19" class="tr" />
        {done > 0 && <circle cx="22" cy="22" r="19" class={'pg' + (pct >= 1 ? ' full' : '')} stroke-dasharray={`${C * pct} ${C}`} />}
      </svg>
      <b>{n}</b>
    </span>
  );
}

type Item = { id: string; title: string; sub: string; path: string; kind: StepKind | StepKind[] };

function List({ items, s }: { items: Item[]; s: State }) {
  return (
    <div class="lib">
      {items.map((it) => {
        const open = contentOpen(it.kind, it.id, s);
        return (
          <button key={it.id} class={'li' + (open ? '' : ' lk')} disabled={!open} onClick={() => go(it.path)}>
            <b>{it.title}</b>
            <small>{open ? it.sub : 'Mở khi tới bài có phần này'}</small>
            <Icon n={open ? 'next' : 'lock'} s={open ? 20 : 16} />
          </button>
        );
      })}
    </div>
  );
}

export function Library() {
  const s = useAppState();
  const review = reviewWords('all', s).length;
  const mine = wordsOf('mine', s).length;

  return (
    <div class="screen">
      <div />
      <main class="main">
        <div class="pad">
          <div class="deck-h" style="padding-top:12px">
            <h1>Thư viện</h1>
            <p class="mu">Mọi thứ trong lộ trình. Từ vựng luôn mở; phần khác mở dần theo bài.</p>
          </div>

          {review > 0 && (
            <button class="chip" onClick={() => go('quiz/review/all')}>
              <Icon n="redo" s={18} /> Ôn từ sai <em>{review} từ</em>
            </button>
          )}

          <details open>
            <summary>Từ vựng</summary>
            <div class="dl">
              {DECKS.filter((d) => d.group !== 'mine').map((d) => {
                const n = wordsOf(d.id, s).length;
                const q = lastQuiz(d.id, s);
                const wrong = reviewWords(d.id, s).length;
                return (
                  <button class="dk" key={d.id} onClick={() => go(`deck/${d.id}`)}>
                    <Ring n={n} done={learned(d.id, s)} />
                    <b>{d.title}</b>
                    <small>{q ? `Quiz ${q.score}/${q.total} · ${ago(q.at)}` : d.vi}</small>
                    <span class="wr">{wrong ? `${wrong} sai` : ''}</span>
                  </button>
                );
              })}
              <button class="dk" onClick={() => go(mine ? 'deck/mine' : 'mine')}>
                <Ring n={mine} done={learned('mine', s)} />
                <b>Từ của tôi</b>
                <small>{mine ? 'Từ bạn tự thêm' : 'Chưa có, chạm để thêm từ'}</small>
                <span />
              </button>
              <button class="li" onClick={() => go('mine')}>
                <b>Thêm, sửa, tìm từ</b>
                <small>Tra nhanh mọi từ trong app</small>
                <Icon n="next" s={20} />
              </button>
            </div>
          </details>

          <details>
            <summary>Phát âm</summary>
            <List s={s} items={SOUNDS.map((x) => ({ id: x.id, title: x.title, sub: x.kind === 'pairs' ? `${x.pairs?.length} cặp từ` : x.kind === 'stress' ? `${x.stress?.length} từ` : `${x.phrases?.length} cụm`, path: `sound/${x.id}`, kind: 'sound' }))} />
          </details>

          <details>
            <summary>Bài nói</summary>
            <List s={s} items={SCRIPTS.map((x) => ({ id: x.id, title: x.title, sub: x.en, path: `script/${x.id}`, kind: 'script' }))} />
          </details>

          <details>
            <summary>Shadowing</summary>
            <List s={s} items={PASSAGES.map((x) => ({ id: x.id, title: x.title, sub: `${x.vi} · ${x.sentences.length} câu`, path: `shadow/${x.id}`, kind: 'shadow' }))} />
          </details>

          <details>
            <summary>Mẫu câu & đóng vai</summary>
            <List s={s} items={ALL_SCENARIOS.map((x) => ({ id: x.id, title: x.title, sub: `${x.en} · ${x.phrases.length} mẫu câu`, path: `speak/${x.id}`, kind: ['phrases', 'dialog'] }))} />
          </details>

          <details>
            <summary>Email</summary>
            <List s={s} items={EMAILS.map((x) => ({ id: x.id, title: x.title, sub: x.subject, path: `email/${x.id}`, kind: 'email' }))} />
          </details>
        </div>
      </main>
      <BottomNav cur="lib" />
    </div>
  );
}
