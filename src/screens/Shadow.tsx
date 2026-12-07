import { Fragment } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { PASSAGES } from '../data/shadow';
import { Icon, TopBar } from '../components/ui';
import { DoneButton, Practice, useRecorder } from '../components/practice';
import { back } from '../lib/router';
import { chunkSentence, playChunks, type Cursor } from '../lib/tts';
import { useAppState } from '../lib/store';
import { completeStep, finished } from '../lib/progress';
import { Missing } from './Deck';

type Mode = 'n' | 's' | 'all';

/** One sentence as words; spoken words fill green left→right like karaoke. */
function Karaoke({ text, cur, cuts = false }: { text: string; cur: Cursor | null; cuts?: boolean }) {
  // Word indexes where a new breath group starts (to show a faint "/" where the pause is).
  const starts = new Set<number>();
  if (cuts) {
    let n = 0;
    for (const c of chunkSentence(text)) {
      if (n) starts.add(n);
      n += c.split(/\s+/).length;
    }
  }
  return (
    <>
      {text.split(/\s+/).map((w, k) => {
        const cls = !cur ? '' : k < cur.w ? ' past' : k === cur.w && !cur.gap ? ' now' : '';
        return (
          <Fragment key={k}>
            {starts.has(k) && <span class="cut">/ </span>}
            <span class={'kk' + cls} style={cls === ' now' ? { '--d': `${Math.round(cur!.dur)}ms` } : undefined}>{w}</span>{' '}
          </Fragment>
        );
      })}
    </>
  );
}

/** Shadowing: listen chunk by chunk (with pauses to repeat), follow the karaoke, then record and compare. */
export function ShadowScreen({ id }: { id: string }) {
  const s = useAppState();
  const p = PASSAGES.find((x) => x.id === id);
  const [i, setI] = useState(0);
  const [hide, setHide] = useState(false);
  const [mode, setMode] = useState<Mode | null>(null);
  const [cur, setCur] = useState<Cursor | null>(null);
  const [gapKey, setGapKey] = useState(0);
  const stop = useRef<(() => void) | null>(null);
  const r = useRecorder();

  useEffect(() => () => stop.current?.(), []);
  if (!p) return <Missing />;
  const sen = p.sentences[i];

  const halt = () => {
    stop.current?.();
    stop.current = null;
  };

  /** Start playback; `from` is the index of the first sentence in `list`. */
  const start = (m: Mode, list: string[], from: number, slow = false) => {
    if (mode === m) return halt();
    halt();
    setMode(m);
    stop.current = playChunks(list, {
      slow,
      onCursor: (c) => {
        if (!c) {
          stop.current = null;
          setMode(null);
          setCur(null);
          return;
        }
        const abs = { ...c, s: c.s + from };
        if (m === 'all') setI(abs.s);
        if (c.gap) setGapKey((g) => g + 1);
        setCur(abs);
      }
    });
  };

  const goTo = (k: number) => {
    halt();
    setI(k);
  };

  const curHere = cur && cur.s === i ? cur : null;

  return (
    <div class="screen">
      <TopBar title="Shadowing" right={<span class="n">{i + 1}/{p.sentences.length}</span>} />
      <main class="main">
        <div class="pad">
          <div class="deck-h">
            <h1 style="font-size:26px">{p.title}</h1>
            <p class="mu">{p.vi}</p>
          </div>

          <div class="card sx">
            <div class="qk" style="font-size:14px;display:flex;justify-content:space-between;align-items:center">
              Câu {i + 1}/{p.sentences.length}
              <button class={'pill' + (hide ? ' acc' : '')} onClick={() => setHide(!hide)}>
                <Icon n="eye" s={16} /> {hide ? 'Hiện chữ' : 'Ẩn chữ'}
              </button>
            </div>
            <p class={'kar' + (hide ? ' blur' : '')}>
              <Karaoke text={sen} cur={curHere} cuts />
            </p>
            {mode && (
              <div class="turn">
                {curHere?.gap ? (
                  <>
                    <span>Lượt bạn nói</span>
                    <i key={gapKey} style={{ '--g': `${curHere.gap}ms` }} />
                  </>
                ) : (
                  <span class="mu">Đang đọc mẫu…</span>
                )}
              </div>
            )}
          </div>
          <Practice
            k={`s${i}`}
            text={sen}
            r={r}
            model={false}
            hint="Nghe từng cụm, nói lại trong khoảng nghỉ; ghi âm để nghe lại"
            listen={{
              playing: mode === 'n' || mode === 's' ? mode : null,
              onListen: (slow) => start(slow ? 's' : 'n', [sen], i, slow)
            }}
          />
          <div class="nx">
            <button class="ic solid" aria-label="Câu trước" disabled={i === 0} onClick={() => goTo(i - 1)}>
              <Icon n="back" />
            </button>
            <span class="mu small">Câu {i + 1} / {p.sentences.length}</span>
            <button class="ic solid" aria-label="Câu sau" disabled={i === p.sentences.length - 1} onClick={() => goTo(i + 1)}>
              <Icon n="next" />
            </button>
          </div>

          <div class="lab">Cả đoạn</div>
          <button class="btn gh" onClick={() => start('all', p.sentences, 0)}>
            <Icon n={mode === 'all' ? 'stop' : 'play'} s={16} /> {mode === 'all' ? 'Dừng' : 'Nghe cả đoạn và nói theo'}
          </button>
          <div class="card para kar">
            {p.sentences.map((x, k) => (
              <span key={k} class={'ps' + (mode === 'all' && k === i ? ' hl' : '')} onClick={() => goTo(k)}>
                <Karaoke text={x} cur={mode === 'all' && cur?.s === k ? cur : null} />
              </span>
            ))}
          </div>

          <DoneButton done={finished('shadow', id, s)} onDone={() => { halt(); completeStep('shadow', id); back(); }} />
        </div>
      </main>
      <div />
    </div>
  );
}
