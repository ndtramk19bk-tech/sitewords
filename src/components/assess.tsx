import { useEffect, useRef, useState } from 'preact/hooks';
import { assessReady, startAssess, type Scores, type WordScore } from '../lib/assess';
import { go } from '../lib/router';
import { speak, stopSpeaking } from '../lib/tts';
import { useAppState } from '../lib/store';
import { Icon } from './ui';

type Phase = 'idle' | 'loading' | 'live' | 'done';

/** "Read & score": live word highlighting while you read, then scores per word and per sound. */
export function Assess({ text, disabled = false }: { text: string; disabled?: boolean }) {
  useAppState(); // re-render when the key is added in Settings
  const [phase, setPhase] = useState<Phase>('idle');
  const [words, setWords] = useState<WordScore[]>([]);
  const [scores, setScores] = useState<Scores | null>(null);
  const [err, setErr] = useState('');
  const [sel, setSel] = useState<number | null>(null);
  const stop = useRef<(() => void) | null>(null);

  useEffect(() => () => stop.current?.(), []);

  if (!assessReady())
    return (
      <button class="note linkish" onClick={() => go('settings')}>
        Muốn app chấm điểm phát âm? Thêm khoá Azure trong Cài đặt › Chấm phát âm.
      </button>
    );

  const begin = async () => {
    stopSpeaking();
    setErr('');
    setScores(null);
    setSel(null);
    setPhase('loading');
    try {
      stop.current = await startAssess(text, {
        onUpdate: (w) => {
          setPhase('live');
          setWords(w);
        },
        onDone: (w, sc) => {
          stop.current = null;
          setWords(w);
          setScores(sc);
          setPhase('done');
          if (!sc) setErr('Chưa nghe được gì. Thử nói to và rõ hơn, hoặc kiểm tra micro.');
        },
        onError: (m) => {
          stop.current = null;
          setErr(m);
          setPhase('idle');
        }
      });
    } catch {
      setErr('Không tải được bộ chấm điểm. Cần có mạng cho lần dùng đầu tiên.');
      setPhase('idle');
    }
  };

  const w = sel !== null ? words[sel] : null;
  const worst = w?.phones?.length ? Math.min(...w.phones.map((p) => p.score)) : 100;

  return (
    <div class="as">
      {phase === 'live' || phase === 'loading' ? (
        <button class="btn stop" onClick={() => stop.current?.()}>
          <Icon n="stop" s={18} /> {phase === 'loading' ? 'Đang mở micro…' : 'Đang nghe… chạm để dừng'}
        </button>
      ) : (
        <button class="btn inv" disabled={disabled} onClick={begin}>
          <Icon n="mic" s={18} /> {phase === 'done' ? 'Đọc lại & chấm' : 'Đọc & chấm điểm'}
        </button>
      )}

      {phase !== 'idle' && words.length > 0 && (
        <div class="card as-c">
          {scores && (
            <div class="sc4">
              <div class="big1"><b>{scores.overall}</b><span>Tổng</span></div>
              <div><b>{scores.accuracy}</b><span>Chính xác</span></div>
              <div><b>{scores.fluency}</b><span>Trôi chảy</span></div>
              <div><b>{scores.completeness}</b><span>Đủ câu</span></div>
            </div>
          )}
          <p class="as-w">
            {words.map((x, i) => (
              <button key={i} class={'aw ' + x.status + (sel === i ? ' sel' : '')} disabled={x.score === undefined} onClick={() => setSel(sel === i ? null : i)}>
                {x.word}
              </button>
            ))}
          </p>
          {phase === 'done' && (
            <div class="lg">
              <span class="ok">≥ 80</span> <span class="mid">60–79</span> <span class="bad">&lt; 60</span> <span class="miss">bỏ sót</span>
              {scores && <em>Chạm vào một từ để xem từng âm</em>}
            </div>
          )}
          {w && (
            <div class="ph">
              <div class="ph-h">
                <b>{w.word}</b>
                <span class={'tag ' + w.status}>{w.score}</span>
                <button class="pill" onClick={() => speak(w.word.replace(/[^\w'’-]/g, ''))}><Icon n="spk" s={16} /> Nghe</button>
                <button class="pill" onClick={() => speak(w.word.replace(/[^\w'’-]/g, ''), { slow: true })}>0.7×</button>
              </div>
              {w.phones?.length ? (
                <div class="phs">
                  {w.phones.map((p, k) => (
                    <span key={k} class={'tag ' + (p.score >= 80 ? 'ok' : p.score >= 60 ? 'mid' : 'bad') + (p.score === worst && worst < 80 ? ' worst' : '')}>
                      /{p.p}/ <small>{p.score}</small>
                    </span>
                  ))}
                </div>
              ) : null}
              {worst < 80 && <p class="mu small">Âm tô đỏ hoặc vàng là âm cần nói rõ hơn. Nghe mẫu từng từ rồi đọc lại cả câu.</p>}
            </div>
          )}
        </div>
      )}
      {err && <div class="rs">{err}</div>}
    </div>
  );
}
