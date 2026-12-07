import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { deckById } from '../data';
import { Icon, Mascot, Say, TopBar } from '../components/ui';
import { shuffle } from '../lib/quiz';
import { completeStep } from '../lib/progress';
import { back, go } from '../lib/router';
import { getState, markCard, update, useAppState, wordsOf } from '../lib/store';
import { speak } from '../lib/tts';
import { Missing } from './Deck';

/** Shrink long single words so they never break mid-word on a phone. */
const fitSize = (en: string) => {
  const longest = Math.max(...en.split(/\s+/).map((x) => x.length));
  return longest > 13 ? '28px' : longest > 11 ? '32px' : longest > 9 ? '38px' : '46px';
};

export function Flashcards({ id }: { id: string }) {
  const s = useAppState();
  const deck = deckById(id);
  const [round, setRound] = useState(0);
  // New random order every time the screen opens (and on "Xáo lại").
  const order = useMemo(() => shuffle(wordsOf(id, getState())), [id, round]);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [marks, setMarks] = useState<Record<string, boolean>>({});
  const [idx, setIdx] = useState(0);
  const feed = useRef<HTMLElement>(null);

  // Auto-speak the word when a new card comes into view (optional setting).
  useEffect(() => {
    const w = order[idx];
    if (w && s.settings.autoSpeak) speak(w.en);
    if (idx + 1 > (s.seen[id] || 0) && w) update((st) => void (st.seen[id] = idx + 1));
    // Reaching the end card finishes the vocab step of the current lesson.
    if (order.length && idx >= order.length) completeStep('vocab', id);
  }, [idx, order]);

  if (!deck) return <Missing />;

  const onScroll = () => {
    const f = feed.current;
    if (!f) return;
    const i = Math.round(f.scrollTop / f.clientHeight);
    if (i !== idx) setIdx(i);
  };
  const next = (i: number) => {
    const f = feed.current;
    if (f) setTimeout(() => f.scrollTo({ top: (i + 1) * f.clientHeight, behavior: 'smooth' }), 160);
  };
  const reshuffle = () => {
    setFlipped({});
    setMarks({});
    setIdx(0);
    setRound((r) => r + 1);
    feed.current?.scrollTo({ top: 0 });
  };

  return (
    <div class="screen">
      <TopBar
        title={deck.title}
        onBack={() => back(`deck/${id}`)}
        right={<span class="n">{Math.min(idx + 1, order.length)}/{order.length}</span>}
      />
      <main class="feed" ref={feed} onScroll={onScroll}>
        {order.map((w, i) => (
          <section class="sl" key={w.id + round}>
            <div
              class={'fc-wrap' + (flipped[w.id] ? ' fl' : '')}
              onClick={() => {
                // Tap to flip, and say the word each time so sound and meaning stick together.
                setFlipped((f) => ({ ...f, [w.id]: !f[w.id] }));
                speak(w.en);
              }}
            >
              <div class="fc-in">
                <div class="face fr">
                  <div class="deck-tag">
                    <span>{w.pos}</span>
                    {s.prog[w.id]?.r && <span style="color:var(--bad);font-weight:700">cần ôn</span>}
                  </div>
                  <Say text={w.en} s={28} />
                  <h3 style={{ fontSize: fitSize(w.en) }}>{w.en}</h3>
                  {w.ipa && <div class="ipa">{w.ipa}</div>}
                  {i === 0 && <div class="hint">Chạm để lật · vuốt lên để sang từ mới</div>}
                </div>
                <div class="face bk">
                  {w.pos && <span class="pos">{w.pos}</span>}
                  <div class="w">
                    <div>
                      <b>{w.en}</b>
                      {w.ipa && <div class="ipa">{w.ipa}</div>}
                    </div>
                    <Say text={w.en} />
                  </div>
                  <p class="vi">{w.vi}</p>
                  {w.ex && (
                    <div class="ex">
                      <p>
                        {w.ex}
                        {w.exVi && <span>{w.exVi}</span>}
                      </p>
                      <Say text={w.ex} s={20} label="Nghe câu ví dụ" />
                    </div>
                  )}
                  <div class="mk" style={w.ex ? '' : 'margin-top:auto'}>
                    <button
                      class={'btn gh' + (marks[w.id] === false ? ' on' : '')}
                      onClick={(e) => {
                        e.stopPropagation();
                        markCard(w.id, false);
                        setMarks((m) => ({ ...m, [w.id]: false }));
                        next(i);
                      }}
                    >
                      <Icon n="redo" s={18} /> Chưa nhớ
                    </button>
                    <button
                      class={'btn' + (marks[w.id] ? ' on' : '')}
                      onClick={(e) => {
                        e.stopPropagation();
                        markCard(w.id, true);
                        setMarks((m) => ({ ...m, [w.id]: true }));
                        next(i);
                      }}
                    >
                      <Icon n="ok" s={18} /> Nhớ rồi
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
        <section class="sl">
          <div class="card end">
            <Mascot expr="cheer" size={120} />
            <h2>Hết bộ rồi!</h2>
            <p class="mu">
              {Object.values(marks).filter((m) => !m).length
                ? `Có ${Object.values(marks).filter((m) => !m).length} từ chưa nhớ đã được thêm vào danh sách ôn.`
                : 'Làm một bài trắc nghiệm để kiểm tra nhé.'}
            </p>
            <button class="btn" onClick={() => go(`quiz/${id}`)}><Icon n="quiz" /> Làm trắc nghiệm</button>
            <button class="btn gh" onClick={reshuffle}><Icon n="shuffle" /> Xáo lại và học tiếp</button>
          </div>
        </section>
      </main>
      <div />
    </div>
  );
}
