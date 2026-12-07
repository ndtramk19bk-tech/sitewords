import { useState } from 'preact/hooks';
import { ALL_SCENARIOS } from '../data/roadmap';
import { Icon, Say, TopBar } from '../components/ui';
import { DoneButton, Practice, useRecorder } from '../components/practice';
import { canRecord } from '../lib/recorder';
import { back } from '../lib/router';
import { speak, stopSpeaking } from '../lib/tts';
import { useAppState } from '../lib/store';
import { completeStep, finished } from '../lib/progress';
import { Missing } from './Deck';

export function SpeakScenario({ id, rp = false }: { id: string; rp?: boolean }) {
  const s = useAppState();
  const sc = ALL_SCENARIOS.find((x) => x.id === id);
  const [mode, setMode] = useState<'phr' | 'rp'>(rp ? 'rp' : 'phr');
  const [i, setI] = useState(0);
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const r = useRecorder();
  if (!sc) return <Missing />;
  const p = sc.phrases[i];
  const key = `p${i}`;

  const playDialog = (from = 0) => {
    const lines = sc.dialog;
    const step = (k: number) => {
      if (k >= lines.length) return;
      speak(lines[k].en, { onEnd: () => setTimeout(() => step(k + 1), 350) });
    };
    step(from);
  };

  return (
    <div class="screen">
      <div>
        <TopBar
          title={sc.title}
          right={<span class="n">{mode === 'phr' ? `${i + 1}/${sc.phrases.length}` : ''}</span>}
        />
        <div style="padding:0 18px 6px">
          <div class="seg">
            <button aria-pressed={mode === 'phr'} onClick={() => setMode('phr')}>Mẫu câu</button>
            <button aria-pressed={mode === 'rp'} onClick={() => setMode('rp')}>Đóng vai</button>
          </div>
        </div>
      </div>

      {mode === 'phr' ? (
        <main class="main">
          <div class="pad">
            <div class="card sx">
              <div class="qk" style="font-size:14px">{sc.en}</div>
              <p>{p.en}</p>
              <div class="tv">{p.vi}</div>
              {p.kw && (
                <div class="kw">
                  {p.kw.map((k) => <span key={k}>{k}</span>)}
                </div>
              )}
            </div>

            <Practice k={key} text={p.en} r={r} />
            <div class="nx">
              <button class="ic solid" aria-label="Câu trước" disabled={i === 0} onClick={() => setI(i - 1)}>
                <Icon n="back" />
              </button>
              <span class="mu small">Câu {i + 1} / {sc.phrases.length}</span>
              <button class="ic solid" aria-label="Câu sau" disabled={i === sc.phrases.length - 1} onClick={() => setI(i + 1)}>
                <Icon n="next" />
              </button>
            </div>
            {i === sc.phrases.length - 1 && (
              <DoneButton done={finished('phrases', id, s)} onDone={() => { completeStep('phrases', id); back(); }} />
            )}
          </div>
        </main>
      ) : (
        <main class="main">
          <div class="pad">
            <p class="mu small" style="margin:0">
              Bạn nói chuyện với {sc.aName.toLowerCase()}. Thử tự nói lượt của mình (dựa vào câu tiếng Việt) trước khi bấm “Xem câu mẫu”.
            </p>
            <button class="btn gh" onClick={() => { stopSpeaking(); playDialog(); }}>
              <Icon n="play" s={16} /> Nghe cả đoạn
            </button>
            <div class="chat">
              {sc.dialog.map((l, k) =>
                l.who === 'A' ? (
                  <div class="mg" key={k}>
                    <small>{sc.aName}</small>
                    {l.en}
                    <div class="tv">{l.vi}</div>
                    <div class="acts2">
                      <button class="pill" onClick={() => speak(l.en)}><Icon n="spk" s={16} /> Nghe</button>
                    </div>
                  </div>
                ) : (
                  <div class="mg me" key={k}>
                    <small>Bạn</small>
                    {shown[k] ? l.en : <span>{l.vi}</span>}
                    {shown[k] && <div class="tv">{l.vi}</div>}
                    <div class="acts2">
                      <button class={'pill acc' + (r.recKey === `d${k}` ? ' rec' : '')} disabled={!canRecord()} onClick={() => r.toggle(`d${k}`)}>
                        <Icon n={r.recKey === `d${k}` ? 'stop' : 'mic'} s={16} /> {r.recKey === `d${k}` ? 'Dừng' : 'Nói'}
                      </button>
                      {r.clips[`d${k}`] && (
                        <button class="pill" onClick={() => r.play(`d${k}`)}><Icon n="play" s={14} /> Nghe lại</button>
                      )}
                      {shown[k] ? (
                        <Say text={l.en} s={16} cls="pill" />
                      ) : (
                        <button class="pill" onClick={() => setShown((s) => ({ ...s, [k]: true }))}>Xem câu mẫu</button>
                      )}
                    </div>
                  </div>
                )
              )}
            </div>
            {r.err && <div class="rs">{r.err}</div>}
            <DoneButton done={finished('dialog', id, s)} onDone={() => { completeStep('dialog', id); back(); }} />
          </div>
        </main>
      )}
      <div />
    </div>
  );
}
