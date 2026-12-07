import { REC_TOPICS } from '../data/shadow';
import { BottomNav, Icon, Mascot, TopBar } from '../components/ui';
import { LongRecorder, RecRow } from '../components/longrec';
import { go } from '../lib/router';
import { useAppState, type RecMeta } from '../lib/store';
import { completeStep } from '../lib/progress';
import { Missing } from './Deck';

const first = (recs: RecMeta[]) => (recs.length ? recs.reduce((a, b) => (a.at < b.at ? a : b)) : undefined);

/** Record one talk for a roadmap topic, and list earlier recordings to compare. */
export function RecordScreen({ topic }: { topic: string }) {
  const s = useAppState();
  const t = REC_TOPICS.find((x) => x.id === topic);
  if (!t) return <Missing />;
  const f = first(s.recs);
  const others = s.recs.slice(0, 6);

  return (
    <div class="screen">
      <TopBar title="Ghi âm" />
      <main class="main">
        <div class="pad">
          <div class="deck-h">
            <h1>{t.title}</h1>
            <p class="mu">{t.prompt}</p>
          </div>
          <div class="card">
            <div class="qk">Gợi ý nói khoảng {t.minutes} phút</div>
            <ul class="pts">
              {t.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
          <LongRecorder topic={topic} onSaved={() => completeStep('record', topic)} />
          {others.length > 0 && (
            <>
              <div class="lab">Nghe lại để so sánh</div>
              <div class="rl">
                {f && !others.includes(f) && <RecRow m={f} mark="bản đầu tiên" />}
                {others.map((m) => <RecRow key={m.id} m={m} mark={m === f ? 'bản đầu tiên' : undefined} />)}
              </div>
            </>
          )}
          <p class="note">Không chấm điểm. Chỉ cần nghe lại và tự thấy mình khác đi thế nào.</p>
        </div>
      </main>
      <div />
    </div>
  );
}

/** All saved recordings, grouped by month. */
export function Recordings() {
  const s = useAppState();
  const f = first(s.recs);
  const groups = new Map<string, RecMeta[]>();
  for (const m of s.recs) {
    const d = new Date(m.at);
    const k = `Tháng ${d.getMonth() + 1}/${d.getFullYear()}`;
    groups.set(k, [...(groups.get(k) || []), m]);
  }

  return (
    <div class="screen">
      <div />
      <main class="main">
        <div class="pad">
          <div class="deck-h" style="padding-top:12px">
            <h1>Ghi âm</h1>
            <p class="mu">Mỗi tháng nói 2 phút cùng một chủ đề, rồi nghe lại các tháng trước để thấy mình tiến bộ.</p>
          </div>
          <button class="btn" onClick={() => go(s.recs.length ? 'record/monthly' : 'record/baseline')}>
            <Icon n="mic" s={18} /> {s.recs.length ? 'Ghi âm tháng này' : 'Ghi bài đầu tiên'}
          </button>
          {s.recs.length === 0 ? (
            <div class="empty">
              <Mascot expr="sleep" size={72} />
              <p class="mu">Chưa có bản ghi nào.</p>
            </div>
          ) : (
            [...groups].map(([k, list]) => (
              <section key={k}>
                <div class="lab" style="margin-bottom:8px">{k}</div>
                <div class="rl">
                  {list.map((m) => <RecRow key={m.id} m={m} mark={m === f ? 'bản đầu tiên' : undefined} />)}
                </div>
              </section>
            ))
          )}
          <p class="note">Bản ghi chỉ lưu trên iPhone này và không nằm trong file sao lưu. Xoá app là mất.</p>
        </div>
      </main>
      <BottomNav cur="recs" />
    </div>
  );
}
