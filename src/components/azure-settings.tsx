import { useState } from 'preact/hooks';
import { update, useAppState } from '../lib/store';
import { FREE_SECONDS, testKey, usedSeconds } from '../lib/assess';

const REGIONS: [string, string][] = [
  ['southeastasia', 'Southeast Asia (Singapore)'],
  ['eastasia', 'East Asia (Hong Kong)'],
  ['australiaeast', 'Australia East'],
  ['japaneast', 'Japan East'],
  ['centralindia', 'Central India'],
  ['eastus', 'East US'],
  ['westus2', 'West US 2'],
  ['westeurope', 'West Europe'],
  ['uksouth', 'UK South']
];

/** Settings block for Azure pronunciation scoring: key + region, a free check, and this month's usage. */
export function AzureSettings() {
  const s = useAppState();
  const st = s.settings;
  const [key, setKey] = useState(st.azKey);
  const [region, setRegion] = useState(st.azRegion);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const used = Math.round(usedSeconds() / 60);
  const dirty = key.trim() !== st.azKey || region !== st.azRegion;

  const save = async () => {
    const k = key.trim();
    update((x) => {
      x.settings.azKey = k;
      x.settings.azRegion = region;
    });
    if (!k) return setMsg('Đã tắt chấm phát âm.');
    setBusy(true);
    setMsg(await testKey(k, region));
    setBusy(false);
  };

  return (
    <div class="set">
      <div class="col">
        <span class="mu small">
          Đọc câu mẫu, app nghe tới đâu tô màu tới đó rồi chấm từng từ, từng âm. Dùng Azure Speech gói miễn phí F0 (5 giờ âm thanh mỗi tháng,
          hết thì tự dừng, không tính tiền). Giọng của bạn được gửi tới Microsoft để chấm; khoá chỉ lưu trên máy này và không nằm trong file sao lưu.
        </span>
      </div>
      <div class="col">
        <div class="field">
          <label for="az-key">Khoá (Key 1)</label>
          <input id="az-key" type="password" autocomplete="off" spellcheck={false} placeholder="Dán khoá Azure Speech vào đây" value={key} onInput={(e) => setKey((e.target as HTMLInputElement).value)} />
        </div>
        <div class="field">
          <label for="az-region">Vùng (Location/Region)</label>
          <select id="az-region" value={region} onChange={(e) => setRegion((e.target as HTMLSelectElement).value)}>
            {REGIONS.map(([v, n]) => <option key={v} value={v}>{n}</option>)}
          </select>
        </div>
        <button class="btn gh" disabled={busy || (!dirty && !key)} onClick={save}>
          {busy ? 'Đang kiểm tra…' : dirty ? 'Lưu và kiểm tra' : 'Kiểm tra lại'}
        </button>
        {msg && <div class="msgbox" role="status">{msg}</div>}
      </div>
      {st.azKey && (
        <div>
          <span>Tháng này đã dùng</span>
          <b>
            {used} / {FREE_SECONDS / 60} phút
          </b>
        </div>
      )}
    </div>
  );
}
