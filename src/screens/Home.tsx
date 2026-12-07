import { PHASES, UNITS, KIND_ICON, KIND_LABEL, stepPath, stepTitle } from '../data/roadmap';
import { BottomNav, Icon, Mascot } from '../components/ui';
import { go } from '../lib/router';
import { reviewWords, useAppState } from '../lib/store';
import { currentUnit, doneCount, isOpen, recordingDue, todayPicks, unitDone } from '../lib/progress';

const greet = () => {
  const h = new Date().getHours();
  return h < 11 ? 'Chào buổi sáng' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
};

export function Home() {
  const s = useAppState();
  const review = reviewWords('all', s).length;
  const cur = currentUnit(s);
  const picks = todayPicks(s);
  const due = recordingDue(s);
  const finished = UNITS.every((u) => unitDone(u, s));

  return (
    <div class="screen">
      <div />
      <main class="main">
        <div class="pad">
          <div class="hello">
            <div>
              <small>{greet()}!</small>
              <h1>{finished ? 'Xong lộ trình rồi!' : 'Hôm nay học gì nhỉ?'}</h1>
            </div>
            <Mascot expr={finished ? 'cheer' : 'happy'} size={84} />
          </div>

          {cur && (
            <section class="today">
              <button class="today-h" onClick={() => go(`unit/${cur.id}`)}>
                <small>Hôm nay · Bài {UNITS.indexOf(cur) + 1}</small>
                <b>{cur.title}</b>
                <Icon n="next" s={20} />
              </button>
              {picks.map(({ step }) => (
                <button class="tp" key={step.kind + step.ref} onClick={() => go(stepPath(step))}>
                  <i><Icon n={KIND_ICON[step.kind]} s={20} /></i>
                  <span>
                    <small>{KIND_LABEL[step.kind]}</small>
                    <b>{stepTitle(step)}</b>
                  </span>
                  <Icon n="arr" s={20} />
                </button>
              ))}
              <p class="note">Gợi ý thôi, làm bao nhiêu cũng được.</p>
            </section>
          )}

          {finished && (
            <div class="card">
              <b>Bạn đã đi hết 17 bài.</b>
              <p class="mu small" style="margin:6px 0 0">
                Cứ quay lại Thư viện để ôn, và mỗi tháng ghi âm một lần để giữ phong độ.
              </p>
            </div>
          )}

          {(due || review > 0) && (
            <div class="chips">
              {due && (
                <button class="chip" onClick={() => go('record/monthly')}>
                  <Icon n="mic" s={18} /> Gần một tháng rồi, ghi âm lại nhé
                </button>
              )}
              {review > 0 && (
                <button class="chip" onClick={() => go('quiz/review/all')}>
                  <Icon n="redo" s={18} /> Ôn từ sai <em>{review} từ</em>
                </button>
              )}
            </div>
          )}

          {PHASES.map((p, pi) => (
            <section class="phase" key={p.id}>
              <div class="ph-h">
                <small>Giai đoạn {pi + 1} · {p.months}</small>
                <h2>{p.title}</h2>
                <p class="mu small">{p.goal}</p>
              </div>
              <ol class="units">
                {p.units.map((u) => {
                  const n = UNITS.indexOf(u) + 1;
                  const open = isOpen(u, s);
                  const done = unitDone(u, s);
                  const c = doneCount(u, s);
                  const st = done ? 'done' : u === cur ? 'cur' : open ? 'open' : 'lock';
                  return (
                    <li key={u.id}>
                      <button class={'un ' + st} onClick={() => go(`unit/${u.id}`)}>
                        <span class="dot">{done ? <Icon n="ok" s={18} /> : open ? n : <Icon n="lock" s={16} />}</span>
                        <b>{u.title}</b>
                        <small>
                          {u.when}
                          {open && !done ? ` · ${c}/${u.steps.length} phần` : ''}
                          {done ? ' · xong' : ''}
                        </small>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      </main>
      <BottomNav cur="" />
    </div>
  );
}
