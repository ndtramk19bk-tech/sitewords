import { useState } from 'preact/hooks';
import { PASSAGES } from '../data/shadow';
import { Icon, TopBar } from '../components/ui';
import { DoneButton, Practice, useRecorder } from '../components/practice';
import { back } from '../lib/router';
import { speak, stopSpeaking } from '../lib/tts';
import { useAppState } from '../lib/store';
import { completeStep, finished } from '../lib/progress';
import { Missing } from './Deck';

/** Shadowing: listen to one sentence and speak right along with it, then record and compare. */
export function ShadowScreen({ id }: { id: string }) {
  const s = useAppState();
  const p = PASSAGES.find((x) => x.id === id);
  const [i, setI] = useState(0);
  const [hide, setHide] = useState(false);
  const [all, setAll] = useState(-1);
  const r = useRecorder();
  if (!p) return <Missing />;
  const sen = p.sentences[i];

  const playAll = () => {
    if (all >= 0) {
      stopSpeaking();
      setAll(-1);
      return;
    }
    const step = (k: number) => {
      if (k >= p.sentences.length) return setAll(-1);
      setAll(k);
      speak(p.sentences[k], { onEnd: () => setTimeout(() => step(k + 1), 500) });
    };
    step(0);
  };

  return (
    <div class="screen">
      <TopBar title="Shadowing" right={<span class="n">{i + 1}/{p.sentences.length}</span>} />
      <main class="main">
        <div class="pad">
          <div class="deck-h">
            <h1 style="font-size:26px">{p.title}</h1>
            <p class="mu">{p.vi}</p>
          </div>
          <div class="tip">
            Nghe một câu, rồi nói <b>đuổi theo ngay</b> sau giọng đọc, bắt chước nhịp và ngữ điệu. Quen rồi thì bật “Ẩn chữ” để nói chỉ bằng tai.
          </div>

          <div class="card sx">
            <div class="qk" style="font-size:14px;display:flex;justify-content:space-between;align-items:center">
              Câu {i + 1}/{p.sentences.length}
              <button class={'pill' + (hide ? ' acc' : '')} onClick={() => setHide(!hide)}>
                <Icon n="eye" s={16} /> {hide ? 'Hiện chữ' : 'Ẩn chữ'}
              </button>
            </div>
            <p class={hide ? 'blur' : ''}>{sen}</p>
          </div>
          <Practice k={`s${i}`} text={sen} r={r} hint="Nghe mẫu rồi nói đuổi theo; ghi âm để nghe lại" />
          <div class="nx">
            <button class="ic solid" aria-label="Câu trước" disabled={i === 0} onClick={() => setI(i - 1)}>
              <Icon n="back" />
            </button>
            <span class="mu small">Câu {i + 1} / {p.sentences.length}</span>
            <button class="ic solid" aria-label="Câu sau" disabled={i === p.sentences.length - 1} onClick={() => setI(i + 1)}>
              <Icon n="next" />
            </button>
          </div>

          <div class="lab">Cả đoạn</div>
          <button class="btn gh" onClick={playAll}>
            <Icon n={all >= 0 ? 'stop' : 'play'} s={16} /> {all >= 0 ? 'Dừng' : 'Nghe cả đoạn và nói theo'}
          </button>
          <div class="card para">
            {p.sentences.map((x, k) => (
              <span key={k} class={k === all ? 'hl' : ''} onClick={() => setI(k)}>
                {x}{' '}
              </span>
            ))}
          </div>

          <DoneButton done={finished('shadow', id, s)} onDone={() => { completeStep('shadow', id); back(); }} />
        </div>
      </main>
      <div />
    </div>
  );
}
