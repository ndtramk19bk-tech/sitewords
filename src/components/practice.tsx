import { useEffect, useRef, useState } from 'preact/hooks';
import { canRecord, cancelRecording, startRecording, stopRecording } from '../lib/recorder';
import { speak } from '../lib/tts';
import { Icon } from './ui';
import { Assess } from './assess';

export const MIC_ERR = 'Không mở được micro. Vào Cài đặt iPhone > SiteWords (hoặc Safari) > Micro để cho phép.';

/** Shared record → playback logic. Only one recording at a time; each clip is keyed by `key`. */
export function useRecorder() {
  const [recKey, setRecKey] = useState<string | null>(null);
  const [clips, setClips] = useState<Record<string, string>>({});
  const [err, setErr] = useState('');
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(
    () => () => {
      cancelRecording();
      audio.current?.pause();
    },
    []
  );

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
      setErr(MIC_ERR);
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
export type Rec = ReturnType<typeof useRecorder>;

type Listen = { onListen: (slow: boolean) => void; playing: 'n' | 's' | null };

/**
 * Listen → record → compare controls for one sentence.
 * `listen` lets a screen run its own playback (Shadowing: karaoke + pauses);
 * `model={false}` hides the extra "Giọng mẫu" button when "Nghe mẫu" already does that job.
 */
export function Practice({ k, text, r, hint = 'Nghe mẫu, rồi chạm micro và nói theo', listen, model = true }: { k: string; text: string; r: Rec; hint?: string; listen?: Listen; model?: boolean }) {
  const on = r.recKey === k;
  const play = (slow: boolean) => (listen ? listen.onListen(slow) : speak(text, { slow }));
  return (
    <>
      <div class="ctr">
        <button class="sm" onClick={() => play(false)}>
          <i><Icon n={listen?.playing === 'n' ? 'stop' : 'spk'} /></i>{listen?.playing === 'n' ? 'Dừng' : 'Nghe mẫu'}
        </button>
        <button class={'mic' + (on ? ' on' : '')} aria-label={on ? 'Dừng ghi âm' : 'Ghi âm'} disabled={!canRecord()} onClick={() => r.toggle(k)}>
          <Icon n={on ? 'stop' : 'mic'} s={36} />
        </button>
        <button class="sm" onClick={() => play(true)}>
          <i>{listen?.playing === 's' ? <Icon n="stop" /> : '0.7×'}</i>{listen?.playing === 's' ? 'Dừng' : 'Đọc chậm'}
        </button>
      </div>
      <div class="rs">
        {r.err ||
          (!canRecord()
            ? 'Thiết bị này không hỗ trợ ghi âm.'
            : on
              ? 'Đang ghi âm… chạm lần nữa để dừng'
              : r.clips[k]
                ? 'Đã ghi xong. Nghe lại rồi so với giọng mẫu.'
                : hint)}
      </div>
      <div class={model ? "row2" : ""}>
        <button class="btn gh" disabled={!r.clips[k]} onClick={() => r.play(k)}>
          <Icon n="play" s={16} /> Giọng mình
        </button>
        {model && (
          <button class="btn gh" onClick={() => speak(text)}>
            <Icon n="play" s={16} /> Giọng mẫu
          </button>
        )}
      </div>
      <Assess key={text} text={text} disabled={on} />
    </>
  );
}

/** "Done" button shown at the end of a step. */
export function DoneButton({ done, onDone, label = 'Xong bài này' }: { done: boolean; onDone: () => void; label?: string }) {
  return (
    <button class={'btn' + (done ? ' gh' : '')} onClick={onDone}>
      <Icon n="ok" s={18} /> {done ? 'Đã xong · quay lại lộ trình' : label}
    </button>
  );
}
