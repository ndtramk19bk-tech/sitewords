import { useEffect, useRef, useState } from 'preact/hooks';
import { SCENARIOS } from '../data/phrases';
import { BottomNav, Icon, Say, TopBar } from '../components/ui';
import { canRecord, cancelRecording, startRecording, stopRecording } from '../lib/recorder';
import { go } from '../lib/router';
import { speak } from '../lib/tts';
import { Missing } from './Deck';

export function SpeakList() {
  return (
    <div class="screen">
      <div />
      <main class="main">
        <div class="pad">
          <div class="deck-h" style="padding-top:12px">
            <h1>Luyện nói</h1>
            <p class="mu">Nghe câu mẫu, nói theo, ghi âm rồi nghe lại để so sánh.</p>
          </div>
          <div class="sc-list">
            {SCENARIOS.map((sc) => (
              <button class="sc-item" key={sc.id} onClick={() => go(`speak/${sc.id}`)}>
                <b>{sc.title}</b>
                <small>{sc.en} · {sc.phrases.length} mẫu câu · hội thoại {sc.dialog.length} lượt</small>
                <Icon n="next" />
              </button>
            ))}
          </div>
        </div>
      </main>
      <BottomNav cur="speak" />
    </div>
  );
}

/** Shared record → playback logic. Only one recording at a time; keyed by `key`. */
function useRecorder() {
  const [recKey, setRecKey] = useState<string | null>(null);
  const [clips, setClips] = useState<Record<string, string>>({});
  const [err, setErr] = useState('');
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => () => cancelRecording(), []);

  const toggle = async (key: string) => {
    setErr('');
    if (recKey === key) {
      try {
        const url = await stopRecording();
        setClips((c) => ({ ...c, [key]: url }));
      } catch {
        /* ignore */
      }
      setRecKey(null);
      return;
    }
    if (recKey) cancelRecording();
    try {
      await startRecording();
      setRecKey(key);
    } catch {
      setRecKey(null);
      setErr('Không mở được micro. Vào Cài đặt iPhone > SiteWords (hoặc Safari) > Micro để cho phép.');
    }
  };
  const play = (key: string) => {
    const url = clips[key];
    if (!url) return;
    audio.current?.pause();
    audio.current = new Audio(url);
    audio.current.play().catch(() => {});
  };
  return { recKey, clips, err, toggle, play };
}

export function SpeakScenario({ id }: { id: string }) {
  const sc = SCENARIOS.find((x) => x.id === id);
  const [mode, setMode] = useState<'phr' | 'rp'>('phr');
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
          onBack={() => go('speak')}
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

            <div class="ctr">
              <button class="sm" onClick={() => speak(p.en)}>
                <i><Icon n="spk" /></i>Nghe mẫu
              </button>
              <button class={'mic' + (r.recKey === key ? ' on' : '')} aria-label="Ghi âm" disabled={!canRecord()} onClick={() => r.toggle(key)}>
                <Icon n={r.recKey === key ? 'stop' : 'mic'} s={36} />
              </button>
              <button class="sm" onClick={() => speak(p.en, { slow: true })}>
                <i>0.7×</i>Đọc chậm
              </button>
            </div>
            <div class="rs">
              {r.err ||
                (!canRecord()
                  ? 'Thiết bị này không hỗ trợ ghi âm.'
                  : r.recKey === key
                    ? 'Đang ghi âm… chạm lần nữa để dừng'
                    : r.clips[key]
                      ? 'Đã ghi xong. Nghe lại rồi so với giọng mẫu.'
                      : 'Nghe mẫu, rồi chạm micro và nói theo')}
            </div>
            <div class="row2">
              <button class="btn gh" disabled={!r.clips[key]} onClick={() => r.play(key)}>
                <Icon n="play" s={16} /> Giọng mình
              </button>
              <button class="btn gh" onClick={() => speak(p.en)}>
                <Icon n="play" s={16} /> Giọng mẫu
              </button>
            </div>
            <div class="nx">
              <button class="ic solid" aria-label="Câu trước" disabled={i === 0} onClick={() => setI(i - 1)}>
                <Icon n="back" />
              </button>
              <span class="mu small">Câu {i + 1} / {sc.phrases.length}</span>
              <button class="ic solid" aria-label="Câu sau" disabled={i === sc.phrases.length - 1} onClick={() => setI(i + 1)}>
                <Icon n="next" />
              </button>
            </div>
          </div>
        </main>
      ) : (
        <main class="main">
          <div class="pad">
            <p class="mu small" style="margin:0">
              {sc.aName} nói trước, bạn là người trả lời. Thử nói lượt của bạn trước khi bấm “Xem câu mẫu”.
            </p>
            <button class="btn gh" onClick={() => playDialog()}>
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
          </div>
        </main>
      )}
      <div />
    </div>
  );
}
