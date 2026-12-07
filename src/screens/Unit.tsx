import { KIND_ICON, KIND_LABEL, UNITS, phaseOf, stepPath, stepTitle, unitById } from '../data/roadmap';
import { Icon, Mascot, TopBar } from '../components/ui';
import { go } from '../lib/router';
import { useAppState } from '../lib/store';
import { isDone, isOpen, toggleStep, unitDone } from '../lib/progress';
import { Missing } from './Deck';

export function UnitScreen({ id }: { id: string }) {
  const s = useAppState();
  const u = unitById(id);
  if (!u) return <Missing />;
  const n = UNITS.indexOf(u) + 1;
  const ph = phaseOf(u);
  const open = isOpen(u, s);
  const done = unitDone(u, s);
  const next = UNITS[n];
  const prev = UNITS[n - 2];

  return (
    <div class="screen">
      <TopBar title={`Bài ${n} / ${UNITS.length}`} onBack={() => go('')} />
      <main class="main">
        <div class="pad">
          <div class="deck-h">
            <div class="qk">
              {ph.months} · {u.when}
            </div>
            <h1 style="margin-top:4px">{u.title}</h1>
            <p class="mu">{u.goal}</p>
          </div>

          {!open && (
            <div class="card lockbox">
              <Mascot expr="sleep" size={64} />
              <p>
                Bài này mở khi bạn làm xong bài {n - 1}
                {prev ? ` “${prev.title}”` : ''}. Muốn xem trước thì bật “Mở tất cả bài” trong Cài đặt.
              </p>
            </div>
          )}

          {u.tip && open && <div class="tip">{u.tip}</div>}

          <ol class="steps">
            {u.steps.map((st, i) => {
              const d = isDone(u, i, s);
              return (
                <li key={i} class={d ? 'd' : ''}>
                  <button
                    class="ck"
                    role="checkbox"
                    aria-checked={d}
                    aria-label={d ? 'Bỏ đánh dấu xong' : 'Đánh dấu xong'}
                    disabled={!open}
                    onClick={() => toggleStep(u, i)}
                  >
                    {d && <Icon n="ok" s={16} />}
                  </button>
                  <button class="sb" disabled={!open} onClick={() => go(stepPath(st))}>
                    <small>
                      <Icon n={KIND_ICON[st.kind]} s={14} /> {KIND_LABEL[st.kind]}
                    </small>
                    <b>{stepTitle(st)}</b>
                    <Icon n="next" s={18} />
                  </button>
                </li>
              );
            })}
          </ol>
          {open && <p class="note">Mỗi phần tự đánh dấu khi bạn làm xong. Cũng có thể chạm vòng tròn để tự đánh dấu.</p>}

          {done && (
            <div class="card done-box">
              <Mascot expr="cheer" size={64} />
              <div>
                <b>Xong bài {n}!</b>
                <p class="mu small">{next ? `Bài ${n + 1} “${next.title}” đã mở.` : 'Bạn đã đi hết lộ trình.'}</p>
              </div>
            </div>
          )}
          {done && next && (
            <button class="btn" onClick={() => go(`unit/${next.id}`)}>
              Sang bài {n + 1} <Icon n="arr" s={18} />
            </button>
          )}
        </div>
      </main>
      <div />
    </div>
  );
}
