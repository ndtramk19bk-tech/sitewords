import { useEffect, useRef, useState } from 'preact/hooks';
import { canRecord, cancelRecording, startRecording, stopRecordingBlob } from '../lib/recorder';
import { deleteRec, fmtDur, recUrl, saveRec } from '../lib/recs';
import type { RecMeta } from '../lib/store';
import { REC_TOPICS } from '../data/shadow';
import { SCRIPTS } from '../data/scripts';
import { Icon } from './ui';
import { MIC_ERR } from './practice';

/** Record a longer talk (1–10 min) with a timer, listen back, then keep it or try again. */
export function LongRecorder({ topic, onSaved }: { topic: string; onSaved?: (m: RecMeta) => void }) {
  const [on, setOn] = useState(false);
  const [sec, setSec] = useState(0);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [url, setUrl] = useState('');
  const [err, setErr] = useState('');
  const [saved, setSaved] = useState(false);
  const t0 = useRef(0);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setSec((Date.now() - t0.current) / 1000), 250);
    return () => clearInterval(t);
  }, [on]);
  useEffect(
    () => () => {
      cancelRecording();
      audio.current?.pause();
    },
    []
  );

  const toggle = async () => {
    setErr('');
    if (on) {
      const b = await stopRecordingBlob().catch(() => null);
      setOn(false);
      setSec((Date.now() - t0.current) / 1000);
      if (b) {
        setBlob(b);
        setUrl(URL.createObjectURL(b));
      }
      return;
    }
    try {
      await startRecording();
      t0.current = Date.now();
      setSec(0);
      setBlob(null);
      setSaved(false);
      setOn(true);
    } catch {
      setErr(MIC_ERR);
    }
  };

  const play = () => {
    audio.current?.pause();
    audio.current = new Audio(url);
    audio.current.play().catch(() => {});
  };

  const save = async () => {
    if (!blob) return;
    try {
      const m = await saveRec(topic, blob, sec);
      setSaved(true);
      onSaved?.(m);
    } catch {
      setErr('Không lưu được bản ghi (bộ nhớ đầy hoặc bị chặn).');
    }
  };

  return (
    <div class="lr">
      <div class="lr-t">{fmtDur(sec)}</div>
      <button class={'mic' + (on ? ' on' : '')} aria-label={on ? 'Dừng ghi âm' : 'Bắt đầu ghi âm'} disabled={!canRecord()} onClick={toggle}>
        <Icon n={on ? 'stop' : 'mic'} s={36} />
      </button>
      <div class="rs">
        {err ||
          (!canRecord()
            ? 'Thiết bị này không hỗ trợ ghi âm.'
            : on
              ? 'Đang ghi âm… chạm để dừng'
              : saved
                ? 'Đã lưu vào mục Ghi âm.'
                : blob
                  ? 'Nghe lại, rồi lưu hoặc ghi lại.'
                  : 'Chạm micro để bắt đầu')}
      </div>
      {blob && !on && (
        <div class="row2" style="width:100%">
          <button class="btn gh" onClick={play}>
            <Icon n="play" s={16} /> Nghe lại
          </button>
          <button class="btn" disabled={saved} onClick={save}>
            <Icon n="ok" s={16} /> {saved ? 'Đã lưu' : 'Lưu'}
          </button>
        </div>
      )}
    </div>
  );
}

export function topicTitle(topic: string) {
  if (topic.startsWith('script:')) return 'Bài nói: ' + (SCRIPTS.find((x) => 'script:' + x.id === topic)?.title || '');
  return REC_TOPICS.find((x) => x.id === topic)?.title || topic;
}

let current: HTMLAudioElement | null = null;

/** One saved recording with play/pause and delete. */
export function RecRow({ m, mark }: { m: RecMeta; mark?: string }) {
  const [playing, setPlaying] = useState(false);
  const [ask, setAsk] = useState(false);
  const [missing, setMissing] = useState(false);
  const me = useRef<HTMLAudioElement | null>(null);

  useEffect(() => () => me.current?.pause(), []);

  const toggle = async () => {
    if (playing) {
      me.current?.pause();
      setPlaying(false);
      return;
    }
    if (!me.current) {
      const u = await recUrl(m.id);
      if (!u) return setMissing(true);
      me.current = new Audio(u);
      me.current.onended = () => setPlaying(false);
      me.current.onpause = () => setPlaying(false);
    }
    if (current && current !== me.current) current.pause();
    current = me.current;
    me.current.currentTime = 0;
    me.current.play().then(() => setPlaying(true)).catch(() => {});
  };

  const d = new Date(m.at);
  return (
    <div class="rr">
      <button class={'pl' + (playing ? ' on' : '')} aria-label={playing ? 'Dừng' : 'Phát'} onClick={toggle}>
        <Icon n={playing ? 'stop' : 'play'} s={18} />
      </button>
      <div>
        <b>
          {topicTitle(m.topic)}
          {mark && <em>{mark}</em>}
        </b>
        <small>
          {missing ? 'Không tìm thấy file âm thanh' : `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()} · ${fmtDur(m.dur)}`}
        </small>
      </div>
      {ask ? (
        <span class="rr-ask">
          <button class="pill" onClick={() => setAsk(false)}>Giữ</button>
          <button class="pill del" onClick={() => deleteRec(m.id)}>Xoá</button>
        </span>
      ) : (
        <button class="ic" aria-label="Xoá bản ghi" onClick={() => setAsk(true)}>
          <Icon n="trash" s={18} />
        </button>
      )}
    </div>
  );
}
