import { useState } from 'preact/hooks';
import { SCRIPTS } from '../data/scripts';
import { Icon, TopBar } from '../components/ui';
import { DoneButton } from '../components/practice';
import { LongRecorder, RecRow } from '../components/longrec';
import { back } from '../lib/router';
import { speak, stopSpeaking } from '../lib/tts';
import { update, useAppState } from '../lib/store';
import { completeStep, finished } from '../lib/progress';
import { Missing } from './Deck';

const paras = (t: string) => t.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
/** First-letter method: "I work at Aurecon." → "I w a A." */
const initials = (t: string) => t.replace(/[A-Za-z0-9’']+/g, (w) => w[0]);

export function ScriptScreen({ id }: { id: string }) {
  const s = useAppState();
  const sc = SCRIPTS.find((x) => x.id === id);
  const [mode, setMode] = useState<'read' | 'learn' | 'rec'>('read');
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const [playing, setPlaying] = useState(-1);
  const [edit, setEdit] = useState<string | null>(null);
  if (!sc) return <Missing />;
  const text = s.scripts[id] ?? sc.text;
  const ps = paras(text);
  const topic = `script:${id}`;
  const mine = s.recs.filter((r) => r.topic === topic);

  const playFrom = (k: number, chain: boolean) => {
    if (playing >= 0) {
      stopSpeaking();
      setPlaying(-1);
      if (playing === k || chain) return;
    }
    const step = (j: number) => {
      if (j >= ps.length || (!chain && j > k)) return setPlaying(-1);
      setPlaying(j);
      speak(ps[j], { onEnd: () => setTimeout(() => step(j + 1), 400) });
    };
    step(k);
  };

  if (edit !== null)
    return (
      <div class="screen">
        <TopBar title="Sửa bài nói" icon="x" onBack={() => setEdit(null)} />
        <main class="main">
          <div class="pad">
            <p class="mu small" style="margin:0">Sửa cho đúng với công việc thật của bạn. Để một dòng trống giữa các đoạn.</p>
            <div class="field">
              <textarea style="min-height:52vh" value={edit} onInput={(e) => setEdit((e.target as HTMLTextAreaElement).value)} />
            </div>
            <button class="btn" onClick={() => { update((x) => { x.scripts[id] = edit.trim(); }); setEdit(null); }}>
              <Icon n="ok" s={18} /> Lưu
            </button>
            {s.scripts[id] !== undefined && (
              <button class="btn gh" onClick={() => { update((x) => { delete x.scripts[id]; }); setEdit(null); }}>
                <Icon n="redo" s={18} /> Dùng lại bản gốc
              </button>
            )}
          </div>
        </main>
        <div />
      </div>
    );

  return (
    <div class="screen">
      <div>
        <TopBar
          title="Bài nói"
          right={
            <button class="ic" aria-label="Sửa bài" onClick={() => setEdit(text)}>
              <Icon n="edit" s={20} />
            </button>
          }
        />
        <div style="padding:0 18px 6px">
          <div class="seg">
            <button aria-pressed={mode === 'read'} onClick={() => setMode('read')}>Đọc</button>
            <button aria-pressed={mode === 'learn'} onClick={() => setMode('learn')}>Học thuộc</button>
            <button aria-pressed={mode === 'rec'} onClick={() => setMode('rec')}>Ghi âm</button>
          </div>
        </div>
      </div>
      <main class="main">
        <div class="pad">
          <div class="deck-h">
            <div class="qk">{sc.en}</div>
            <h1 style="font-size:26px;margin-top:2px">{sc.title}</h1>
            <p class="mu small">{sc.about}</p>
          </div>

          {mode === 'read' && (
            <>
              <button class="btn gh" onClick={() => playFrom(0, true)}>
                <Icon n={playing >= 0 ? 'stop' : 'play'} s={16} /> {playing >= 0 ? 'Dừng' : 'Nghe cả bài'}
              </button>
              {ps.map((p, k) => (
                <div class={'card scp' + (k === playing ? ' hl' : '')} key={k}>
                  <p>{p}</p>
                  <div class="acts2">
                    <button class="pill" onClick={() => playFrom(k, false)}>
                      <Icon n={k === playing ? 'stop' : 'spk'} s={16} /> {k === playing ? 'Dừng' : 'Nghe'}
                    </button>
                    <button class="pill" onClick={() => speak(p, { slow: true })}>0.7×</button>
                  </div>
                </div>
              ))}
            </>
          )}

          {mode === 'learn' && (
            <>
              <div class="tip">Nhìn chữ cái đầu và nói cả đoạn thành tiếng. Kẹt thì chạm vào đoạn để xem lại.</div>
              {ps.map((p, k) => (
                <button class={'card scp lrn' + (open[k] ? ' op' : '')} key={k} onClick={() => setOpen({ ...open, [k]: !open[k] })}>
                  <p>{open[k] ? p : initials(p)}</p>
                </button>
              ))}
              <button class="btn gh" onClick={() => setOpen({})}>
                <Icon n="redo" s={16} /> Ẩn lại tất cả
              </button>
            </>
          )}

          {mode === 'rec' && (
            <>
              <div class="tip">Nói cả bài, cố gắng không nhìn chữ. Lưu lại để tuần sau nghe và so sánh.</div>
              <LongRecorder topic={topic} />
              {mine.length > 0 && (
                <>
                  <div class="lab">Các lần trước</div>
                  <div class="rl">
                    {mine.map((m) => <RecRow key={m.id} m={m} />)}
                  </div>
                </>
              )}
            </>
          )}

          <DoneButton done={finished('script', id, s)} onDone={() => { completeStep('script', id); back(); }} />
        </div>
      </main>
      <div />
    </div>
  );
}
