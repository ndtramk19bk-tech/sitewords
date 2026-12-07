import { useEffect, useRef, useState } from 'preact/hooks';
import { BottomNav, Icon } from '../components/ui';
import { AzureSettings } from '../components/azure-settings';
import { exportBackup, importBackup, importCSV } from '../lib/backup';
import { replaceState, update, useAppState, type Settings as S } from '../lib/store';
import { englishVoices, onVoicesChanged, speak } from '../lib/tts';

export function Settings() {
  const s = useAppState();
  const st = s.settings;
  const [voices, setVoices] = useState(englishVoices());
  const [msg, setMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const jsonIn = useRef<HTMLInputElement>(null);
  const csvIn = useRef<HTMLInputElement>(null);

  useEffect(() => onVoicesChanged(() => setVoices(englishVoices())), []);

  const set = <K extends keyof S>(k: K, v: S[K]) => update((x) => void (x.settings[k] = v));
  const run = async (p: Promise<string>) => {
    try {
      setMsg(await p);
    } catch (e) {
      setMsg('Lỗi: ' + ((e as Error).message || 'không đọc được tệp.'));
    }
  };

  return (
    <div class="screen">
      <div />
      <main class="main">
        <div class="pad">
          <div class="deck-h" style="padding-top:12px">
            <h1>Cài đặt</h1>
          </div>

          <div class="lab">Giọng đọc</div>
          <div class="set">
            <div>
              <label for="s-voice">Giọng</label>
              <select id="s-voice" value={st.voice} onChange={(e) => set('voice', (e.target as HTMLSelectElement).value)}>
                <option value="">Tự động (Úc → Anh → Mỹ)</option>
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>
                ))}
              </select>
            </div>
            <div>
              <label for="s-rate">Tốc độ {st.rate.toFixed(2)}×</label>
              <input id="s-rate" type="range" min="0.6" max="1.2" step="0.05" value={st.rate} onInput={(e) => set('rate', +(e.target as HTMLInputElement).value)} />
            </div>
            <div>
              <span>Tự đọc khi sang thẻ mới</span>
              <button class="tog" role="switch" aria-checked={st.autoSpeak} aria-label="Tự đọc khi sang thẻ mới" onClick={() => set('autoSpeak', !st.autoSpeak)} />
            </div>
            <div>
              <span class="mu small">Giọng hay hơn: Cài đặt iPhone › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Anh, tải giọng “Nâng cao”.</span>
              <button class="pill" onClick={() => speak('The slab pour is booked for Friday.')}><Icon n="spk" s={16} /> Thử</button>
            </div>
          </div>

          <div class="lab">Chấm phát âm</div>
          <AzureSettings />

          <div class="lab">Học</div>
          <div class="set">
            <div>
              <span>
                Mở tất cả bài
                <small class="mu" style="display:block;font-size:13px">Không cần làm xong bài trước</small>
              </span>
              <button class="tog" role="switch" aria-checked={st.openAll} aria-label="Mở tất cả bài" onClick={() => set('openAll', !st.openAll)} />
            </div>
            <div>
              <label for="s-q">Số câu mỗi bài quiz</label>
              <select id="s-q" value={st.quizSize} onChange={(e) => set('quizSize', +(e.target as HTMLSelectElement).value)}>
                {[5, 10, 15, 20].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div>
              <label for="s-th">Giao diện</label>
              <select id="s-th" value={st.theme} onChange={(e) => set('theme', (e.target as HTMLSelectElement).value as S['theme'])}>
                <option value="auto">Theo iPhone</option>
                <option value="light">Sáng</option>
                <option value="dark">Tối</option>
              </select>
            </div>
          </div>

          <div class="lab">Dữ liệu</div>
          <div class="set">
            <div class="col">
              <span class="mu small">Tiến độ chỉ lưu trên iPhone này. Thỉnh thoảng sao lưu ra Tệp để không mất khi xoá app.</span>
              <div class="row2">
                <button class="btn gh" onClick={() => run(exportBackup())}>Sao lưu</button>
                <button class="btn gh" onClick={() => jsonIn.current?.click()}>Khôi phục</button>
              </div>
            </div>
            <div class="col">
              <span class="mu small">
                Nhập nhiều từ bằng CSV. Cột: <code>en, vi, ipa, pos, example, exampleVi, deck</code> (chỉ cần <code>en</code> và <code>vi</code>).
              </span>
              <button class="btn gh" onClick={() => csvIn.current?.click()}>Nhập file CSV</button>
            </div>
            <div class="col">
              {confirmReset ? (
                <div class="confirm">
                  <b>Xoá toàn bộ tiến độ, lịch sử quiz và các bài đã xong?</b>
                  <span class="small">Từ tự thêm, bản ghi âm, bài nói đã sửa và cài đặt vẫn giữ. Không thể hoàn tác nếu chưa sao lưu.</span>
                  <div class="row2">
                    <button class="btn" style="background:var(--bad);color:#fff" onClick={() => { replaceState({ ...s, prog: {}, history: [], seen: {}, done: {}, unlocked: {} }); setConfirmReset(false); setMsg('Đã xoá tiến độ.'); }}>Xoá</button>
                    <button class="btn gh" onClick={() => setConfirmReset(false)}>Huỷ</button>
                  </div>
                </div>
              ) : (
                <button class="btn gh" style="color:var(--bad)" onClick={() => setConfirmReset(true)}>Xoá tiến độ học</button>
              )}
            </div>
          </div>
          {msg && <div class="msgbox">{msg}</div>}

          <input ref={jsonIn} type="file" accept=".json,application/json" hidden onChange={(e) => { const f = (e.target as HTMLInputElement).files?.[0]; if (f) run(importBackup(f)); (e.target as HTMLInputElement).value = ''; }} />
          <input ref={csvIn} type="file" accept=".csv,text/csv,text/plain" hidden onChange={(e) => { const f = (e.target as HTMLInputElement).files?.[0]; if (f) run(importCSV(f)); (e.target as HTMLInputElement).value = ''; }} />

          <p class="mu small" style="text-align:center;margin-top:8px">SiteWords v{__APP_VERSION__} · không quảng cáo, không đăng nhập, dữ liệu ở trên máy.</p>
        </div>
      </main>
      <BottomNav cur="settings" />
    </div>
  );
}
