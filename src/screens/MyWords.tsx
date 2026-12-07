import { useState } from 'preact/hooks';
import { DECKS, slug } from '../data';
import type { Word } from '../data/types';
import { Icon, Say, TopBar } from '../components/ui';
import { back } from '../lib/router';
import { allWords, update, useAppState } from '../lib/store';

const empty = (): Word => ({ id: '', deck: 'mine', en: '', vi: '', ipa: '', pos: '', ex: '', exVi: '', custom: true });

export function MyWords() {
  const s = useAppState();
  const [q, setQ] = useState('');
  const [edit, setEdit] = useState<Word | null>(null);
  const [askDel, setAskDel] = useState<string | null>(null);

  if (edit) return <WordForm word={edit} onDone={() => setEdit(null)} />;

  const query = q.trim().toLowerCase();
  const found = query
    ? allWords(s).filter((w) => w.en.toLowerCase().includes(query) || w.vi.toLowerCase().includes(query)).slice(0, 60)
    : [];
  const deckName = (id: string) => DECKS.find((d) => d.id === id)?.title || id;

  return (
    <div class="screen">
      <TopBar onBack={() => back('lib')} />
      <main class="main">
        <div class="pad">
          <div class="deck-h">
            <h1>Từ của tôi</h1>
            <p class="mu">Thêm từ mới gặp ở công ty, hoặc tra nhanh trong toàn bộ từ vựng.</p>
          </div>
          <div class="field search">
            <Icon n="search" s={18} />
            <input type="search" placeholder="Tìm từ (tiếng Anh hoặc tiếng Việt)" value={q} onInput={(e) => setQ((e.target as HTMLInputElement).value)} aria-label="Tìm từ" />
          </div>

          {query ? (
            found.length ? (
              <div class="wlist">
                {found.map((w) => (
                  <div class="w" key={w.id}>
                    <div><b>{w.en}</b><span>{w.vi} · {deckName(w.deck)}</span></div>
                    <Say text={w.en} s={20} />
                  </div>
                ))}
              </div>
            ) : (
              <p class="mu">Không tìm thấy “{q}”. <button class="pill" onClick={() => setEdit({ ...empty(), en: q })}>Thêm từ này</button></p>
            )
          ) : (
            <>
              <button class="btn" onClick={() => setEdit(empty())}><Icon n="plus" /> Thêm từ mới</button>
              <div class="lab">Đã thêm ({s.custom.length})</div>
              {s.custom.length ? (
                <div class="wlist">
                  {s.custom.slice().reverse().map((w) => (
                    <div class="w" key={w.id}>
                      <div>
                        <b>{w.en}</b>
                        <span>{w.vi} · {deckName(w.deck)}</span>
                        {askDel === w.id && (
                          <div style="display:flex;gap:8px;margin-top:8px">
                            <button class="pill" style="background:var(--bad);color:#fff" onClick={() => { update((st) => { st.custom = st.custom.filter((x) => x.id !== w.id); delete st.prog[w.id]; }); setAskDel(null); }}>Xoá từ này</button>
                            <button class="pill" onClick={() => setAskDel(null)}>Không</button>
                          </div>
                        )}
                      </div>
                      <div style="display:flex">
                        <button class="ic" aria-label="Sửa" onClick={() => setEdit(w)}><Icon n="edit" s={20} /></button>
                        <button class="ic" aria-label="Xoá" onClick={() => setAskDel(w.id)}><Icon n="trash" s={20} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p class="mu small">Chưa có từ nào. Từ bạn thêm sẽ có flashcard và quiz như các bộ khác. Có thể nhập nhiều từ một lúc bằng file CSV trong Cài đặt.</p>
              )}
            </>
          )}
        </div>
      </main>
      <div />
    </div>
  );
}

function WordForm({ word, onDone }: { word: Word; onDone: () => void }) {
  const [w, setW] = useState<Word>(word);
  const [err, setErr] = useState('');
  const isNew = !word.id;
  const f = (k: keyof Word) => ({
    value: w[k] as string,
    onInput: (e: Event) => setW({ ...w, [k]: (e.target as HTMLInputElement).value })
  });
  const save = (e: Event) => {
    e.preventDefault();
    if (!w.en.trim() || !w.vi.trim()) return setErr('Cần nhập từ tiếng Anh và nghĩa tiếng Việt.');
    const clean: Word = { ...w, en: w.en.trim(), vi: w.vi.trim(), custom: true };
    update((s) => {
      if (isNew) {
        let id = `u:${clean.deck}:${slug(clean.en)}`;
        if (s.custom.some((x) => x.id === id)) id += '-' + Date.now().toString(36);
        s.custom = [...s.custom, { ...clean, id }];
      } else {
        s.custom = s.custom.map((x) => (x.id === clean.id ? clean : x));
      }
    });
    onDone();
  };

  return (
    <div class="screen">
      <TopBar title={isNew ? 'Thêm từ mới' : 'Sửa từ'} onBack={onDone} icon="x" />
      <main class="main">
        <form class="pad" onSubmit={save}>
          <div class="field"><label for="f-en">Từ tiếng Anh *</label><input id="f-en" autoCapitalize="none" {...f('en')} /></div>
          <div class="field"><label for="f-vi">Nghĩa tiếng Việt *</label><input id="f-vi" {...f('vi')} /></div>
          <div class="row2">
            <div class="field"><label for="f-ipa">Phiên âm IPA</label><input id="f-ipa" placeholder="/…/" {...f('ipa')} /></div>
            <div class="field"><label for="f-pos">Loại từ</label><input id="f-pos" placeholder="n., v., adj." {...f('pos')} /></div>
          </div>
          <div class="field"><label for="f-ex">Câu ví dụ (tiếng Anh)</label><textarea id="f-ex" {...f('ex')} /></div>
          <div class="field"><label for="f-exvi">Dịch câu ví dụ</label><textarea id="f-exvi" {...f('exVi')} /></div>
          <div class="field">
            <label for="f-deck">Bộ từ</label>
            <select id="f-deck" value={w.deck} disabled={!isNew} onChange={(e) => setW({ ...w, deck: (e.target as HTMLSelectElement).value })}>
              {DECKS.map((d) => <option key={d.id} value={d.id}>{d.id === 'mine' ? 'Của tôi (riêng)' : d.title}</option>)}
            </select>
          </div>
          {err && <div class="msgbox" style="color:var(--bad)">{err}</div>}
          <button class="btn" type="submit"><Icon n="ok" /> Lưu</button>
        </form>
      </main>
      <div />
    </div>
  );
}
