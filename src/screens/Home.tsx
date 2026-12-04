import { DECKS } from '../data';
import { BottomNav, Icon, Mascot, ago } from '../components/ui';
import { go } from '../lib/router';
import { lastQuiz, reviewWords, useAppState, wordsOf } from '../lib/store';

const greet = () => {
  const h = new Date().getHours();
  return h < 11 ? 'Chào buổi sáng' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
};

export function Home() {
  const s = useAppState();
  const review = reviewWords('all', s).length;
  const last = DECKS.find((d) => d.id === s.lastDeck) || DECKS[0];
  const lastCount = wordsOf(last.id, s).length;
  const groups: [string, typeof DECKS][] = [
    ['Kỹ thuật', DECKS.filter((d) => d.group === 'tech')],
    ['Văn phòng', DECKS.filter((d) => d.group === 'office')],
    ['Của tôi', DECKS.filter((d) => d.group === 'mine' && wordsOf(d.id, s).length)]
  ];
  const lq = lastQuiz(last.id, s);

  return (
    <div class="screen">
      <div />
      <main class="main">
        <div class="pad">
          <div class="hello">
            <div>
              <small>{greet()}!</small>
              <h1>Hôm nay học gì nhỉ?</h1>
            </div>
            <Mascot expr={review ? 'happy' : 'cheer'} size={84} />
          </div>

          <button class="cont" onClick={() => go(`deck/${last.id}`)}>
            <small>Học tiếp</small>
            <b>{last.title}</b>
            <small>
              {lastCount} từ · {lq ? `Quiz ${lq.score}/${lq.total} ${ago(lq.at)}` : 'chưa làm quiz'}
            </small>
            <Icon n="arr" s={26} />
          </button>

          {review > 0 && (
            <button class="chip" onClick={() => go('quiz/review/all')}>
              <Icon n="redo" s={18} /> Ôn từ sai <em>{review} từ</em>
            </button>
          )}

          {groups.map(([name, decks]) =>
            decks.length ? (
              <>
                <div class="lab">{name}</div>
                <div class="dl">
                  {decks.map((d) => {
                    const n = wordsOf(d.id, s).length;
                    const q = lastQuiz(d.id, s);
                    const wrong = reviewWords(d.id, s).length;
                    return (
                      <button class="dk" key={d.id} onClick={() => go(`deck/${d.id}`)}>
                        <span class="num">{n}</span>
                        <b>{d.title}</b>
                        <small>{q ? `Quiz ${q.score}/${q.total} · ${ago(q.at)}` : d.vi}</small>
                        <span class="wr">{wrong ? `${wrong} sai` : ''}</span>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : null
          )}
        </div>
      </main>
      <BottomNav cur="" />
    </div>
  );
}
