// Records the user's voice with the microphone so they can compare it with the model sentence.
// Works in a home-screen PWA on iOS (speech *recognition* does not, so there is no auto scoring).

let rec: MediaRecorder | null = null;
let chunks: Blob[] = [];
let stream: MediaStream | null = null;

export const canRecord = () =>
  typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined';

function pickType() {
  for (const t of ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm']) {
    if (MediaRecorder.isTypeSupported?.(t)) return t;
  }
  return '';
}

export async function startRecording() {
  stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const type = pickType();
  rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
  chunks = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  rec.start();
}

/** Stops recording and returns an object URL for playback. */
export async function stopRecording(): Promise<string> {
  return URL.createObjectURL(await stopRecordingBlob());
}

/** Stops recording and returns the audio itself (to save it). */
export function stopRecordingBlob(): Promise<Blob> {
  return new Promise((resolve, reject) => {
    if (!rec) return reject(new Error('not recording'));
    const r = rec;
    r.onstop = () => {
      const blob = new Blob(chunks, { type: r.mimeType || 'audio/mp4' });
      stream?.getTracks().forEach((t) => t.stop());
      stream = null;
      rec = null;
      resolve(blob);
    };
    r.stop();
  });
}

export function cancelRecording() {
  try {
    rec?.stop();
  } catch {
    /* ignore */
  }
  stream?.getTracks().forEach((t) => t.stop());
  rec = null;
  stream = null;
}
