import { useMemo, useState } from 'preact/hooks';
import { SOUNDS } from '../data/sounds';
import type { Sound } from '../data/types';
import { Icon, Say, TopBar } from '../components/ui';
import { DoneButton, Practice, useRecorder } from '../components/practice';
import { back } from '../lib/router';
import { speak } from '../lib/tts';
import { useAppState } from '../lib/store';
import { completeStep, finished } from '../lib/progress';
import { shuffle } from '../lib/quiz';
import { Missing } from './Deck';

/** Listen and pick: which word of the pair did you hear? */
function PairQuiz({ pairs }: { pairs: [string, string][] }) {
  const rounds = useMemo(() => shuffle(pairs).map((p) => ({ p, k: Math.random() < 0.5 ? 0 : 1 })), [pairs]);
  const [i, setI] = useState(-1);
  const [pick, setPick] = useState<number | null>(null);
  const [right, setRight] = useState(0);

  if (i < 0)
    return (
      <button class="btn inv" onClick={() => { setI(0); speak(rounds[0].p[rounds[0].k]); }}>
        <Icon n="spk" s={18} /> Nghe và chọn ({pairs.length} câu)
      </button>
    );
  if (i >= rounds.length)
    return (
      <div class="card pq">
        <b>Đúng {right}/{rounds.length}</b>
        <p class="mu small">Cặp nào nghe chưa ra thì bấm loa từng từ ở trên để nghe lại.</p>
        <button class="btn gh" onClick={() => { setI(-1); setRight(0); setPick(null); }}>
          <Icon n="redo" s={16} /> Làm lại
        </button>
      </div>
    );
  const { p, k } = rounds[i];
  const next = () => {
    setPick(null);
    setI(i + 1);
    if (i + 1 < rounds.length) speak(rounds[i + 1].p[rounds[i + 1].k]);
  };
  return (
    <div class="card pq">
      <div class="qk">Câu {i + 1}/{rounds.length} · Bạn nghe thấy từ nào?</div>
      <button class="big" style="width:72px;height:72px;margin:6px 0" aria-label="Nghe lại" onClick={() => speak(p[k])}>
        <Icon n="spk" s={30} />
      </button>
      <div class="row2">
        {p.map((w, j) => (
          <button
            key={w}
            class={'ob' + (pick === null ? '' : j === k ? ' ok' : j === pick ? ' no' : '')}
            disabled={pick !== null}
            onClick={() => { setPick(j); if (j === k) setRight(right + 1); }}
          >
            {w}
          </button>
        ))}
      </div>
      {pick !== null && (
        <button class="btn" onClick={next}>
          {i + 1 < rounds.length ? 'Câu tiếp' : 'Xem kết quả'} <Icon n="arr" s={18} />
        </button>
      )}
    </div>
  );
}

function Stress({ list }: { list: NonNullable<Sound['stress']> }) {
  const [ans, setAns] = useState<Record<number, number>>({});
  return (
    <div class="wlist">
      {list.map(([w, syl, k], i) => {
        const a = ans[i];
        return (
          <div class="st" key={w}>
            <div class="st-h">
              <b>{w}</b>
              <Say text={w} s={20} />
            </div>
            <div class="syl">
              {syl.map((x, j) => (
                <button
                  key={j}
                  class={a === undefined ? '' : j === k ? 'ok' : j === a ? 'no' : ''}
                  disabled={a !== undefined}
                  onClick={() => { setAns({ ...ans, [i]: j }); speak(w); }}
                >
                  {a !== undefined && j === k ? x.toUpperCase() : x}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function SoundScreen({ id }: { id: string }) {
  const s = useAppState();
  const snd = SOUNDS.find((x) => x.id === id);
  const [i, setI] = useState(0);
  const r = useRecorder();
  if (!snd) return <Missing />;
  const sen = snd.sentences[i];

  return (
    <div class="screen">
      <TopBar title="Phát âm" />
      <main class="main">
        <div class="pad">
          <h1>{snd.title}</h1>
          <div class="card how">
            <div class="qk">Cách đọc</div>
            <ul>
              {snd.how.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>

          {snd.pairs && (
            <>
              <div class="lab">1. Nghe từng cặp</div>
              <div class="pairs">
                {snd.pairs.map(([a, b]) => (
                  <div key={a + b}>
                    <button onClick={() => speak(a)}><Icon n="spk" s={16} /> {a}</button>
                    <button onClick={() => speak(b)}><Icon n="spk" s={16} /> {b}</button>
                  </div>
                ))}
              </div>
              <div class="lab">2. Nghe và chọn</div>
              <PairQuiz pairs={snd.pairs} />
            </>
          )}

          {snd.stress && (
            <>
              <div class="lab">1. Chạm vào âm tiết được nhấn</div>
              <Stress list={snd.stress} />
            </>
          )}

          {snd.phrases && (
            <>
              <div class="lab">1. Nghe và nói theo</div>
              <div class="wlist">
                {snd.phrases.map(([en, how]) => (
                  <div class="w" key={en}>
                    <div>
                      <b>{en}</b>
                      <span>nghe như “{how}”</span>
                    </div>
                    <span class="two">
                      <Say text={en} s={20} />
                      <button class="ic" aria-label="Nghe chậm" onClick={() => speak(en, { slow: true })}>0.7×</button>
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          <div class="lab">{snd.kind === 'pairs' ? 3 : 2}. Luyện câu</div>
          <div class="card sx">
            <div class="qk" style="font-size:14px">Câu {i + 1}/{snd.sentences.length}</div>
            <p>{sen}</p>
          </div>
          <Practice k={`s${i}`} text={sen} r={r} />
          <div class="nx">
            <button class="ic solid" aria-label="Câu trước" disabled={i === 0} onClick={() => setI(i - 1)}>
              <Icon n="back" />
            </button>
            <span class="mu small">Câu {i + 1} / {snd.sentences.length}</span>
            <button class="ic solid" aria-label="Câu sau" disabled={i === snd.sentences.length - 1} onClick={() => setI(i + 1)}>
              <Icon n="next" />
            </button>
          </div>

          <DoneButton done={finished('sound', id, s)} onDone={() => { completeStep('sound', id); back(); }} />
        </div>
      </main>
      <div />
    </div>
  );
}
