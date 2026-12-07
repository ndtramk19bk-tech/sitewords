import { useState } from 'preact/hooks';
import { EMAILS } from '../data/emails';
import { Icon, TopBar } from '../components/ui';
import { DoneButton } from '../components/practice';
import { back } from '../lib/router';
import { update, useAppState } from '../lib/store';
import { completeStep, finished } from '../lib/progress';
import { Missing } from './Deck';

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older iOS: fall back to a hidden textarea.
    const t = document.createElement('textarea');
    t.value = text;
    t.setAttribute('readonly', '');
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.appendChild(t);
    t.select();
    t.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  }
}

export function EmailScreen({ id }: { id: string }) {
  const s = useAppState();
  const em = EMAILS.find((x) => x.id === id);
  const [tab, setTab] = useState<'mine' | 'model'>('mine');
  const [msg, setMsg] = useState('');
  if (!em) return <Missing />;
  const draft = s.drafts[id] ?? '';
  const model = `Subject: ${em.subject}\n\n${em.body}`;

  const flash = (t: string) => {
    setMsg(t);
    setTimeout(() => setMsg(''), 2500);
  };
  const askClaude = async () => {
    const prompt =
      `Please correct my work email. Fix grammar and make it sound natural and polite for an Australian engineering office. ` +
      `Then list my mistakes with a short explanation in Vietnamese.\n\nTask: ${em.task}\n\nMy email:\n${draft}`;
    flash((await copy(prompt)) ? 'Đã chép. Mở Claude rồi dán vào để nhờ sửa.' : 'Không chép được, hãy chọn chữ và chép tay.');
  };

  return (
    <div class="screen">
      <div>
        <TopBar title="Email" />
        <div style="padding:0 18px 6px">
          <div class="seg">
            <button aria-pressed={tab === 'mine'} onClick={() => setTab('mine')}>Bài của bạn</button>
            <button aria-pressed={tab === 'model'} onClick={() => setTab('model')}>Email mẫu</button>
          </div>
        </div>
      </div>
      <main class="main">
        <div class="pad">
          <div class="deck-h">
            <h1 style="font-size:26px">{em.title}</h1>
          </div>
          <div class="tip">
            <b>Đề bài:</b> {em.task}
          </div>

          {tab === 'mine' ? (
            <>
              <div class="field">
                <label for="draft">Tự viết trước, rồi mới xem mẫu</label>
                <textarea
                  id="draft"
                  style="min-height:38vh"
                  placeholder={'Hi …,\n\n'}
                  value={draft}
                  onInput={(e) => {
                    const v = (e.target as HTMLTextAreaElement).value;
                    update((x) => {
                      x.drafts[id] = v;
                    });
                  }}
                />
              </div>
              <button class="btn inv" disabled={!draft.trim()} onClick={askClaude}>
                <Icon n="copy" s={18} /> Chép để nhờ Claude sửa
              </button>
              <a class="btn gh" href="https://claude.ai/new" target="_blank" rel="noopener">
                Mở Claude <Icon n="arr" s={18} />
              </a>
            </>
          ) : (
            <>
              <div class="card mail">
                <div class="qk">Subject: {em.subject}</div>
                <pre>{em.body}</pre>
              </div>
              <button class="btn gh" onClick={async () => flash((await copy(model)) ? 'Đã chép email mẫu.' : 'Không chép được.')}>
                <Icon n="copy" s={18} /> Chép email mẫu
              </button>
              <p class="note">[Ngoặc vuông] là chỗ thay bằng thông tin thật.</p>
            </>
          )}
          {msg && <div class="msgbox" role="status">{msg}</div>}

          <DoneButton done={finished('email', id, s)} onDone={() => { completeStep('email', id); back(); }} />
        </div>
      </main>
      <div />
    </div>
  );
}
