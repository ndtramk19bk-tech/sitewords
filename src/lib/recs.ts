// Saved recordings (monthly check-ins, final presentation…). Audio blobs go to IndexedDB, metadata to the app state.
import { del, get, set } from 'idb-keyval';
import { update, type RecMeta } from './store';

const key = (id: string) => `rec:${id}`;

export async function saveRec(topic: string, blob: Blob, dur: number): Promise<RecMeta> {
  const id = Date.now().toString(36);
  await set(key(id), blob);
  const meta: RecMeta = { id, topic, at: Date.now(), dur, type: blob.type };
  update((s) => {
    s.recs = [meta, ...s.recs];
  });
  return meta;
}

export async function recUrl(id: string): Promise<string | null> {
  const b = (await get(key(id)).catch(() => null)) as Blob | null | undefined;
  return b ? URL.createObjectURL(b) : null;
}

export async function deleteRec(id: string) {
  await del(key(id)).catch(() => {});
  update((s) => {
    s.recs = s.recs.filter((r) => r.id !== id);
  });
}

export const fmtDur = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.round(sec) % 60).padStart(2, '0')}`;
