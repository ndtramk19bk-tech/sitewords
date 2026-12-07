import { useEffect, useMemo, useState } from 'preact/hooks';
import { deckById } from '../data';
import type { Word } from '../data/types';
import { Icon, Mascot, Say, TopBar, ago } from '../components/ui';
import { buildQuiz, Q_LABEL, type Question } from '../lib/quiz';
import { back, go } from '../lib/router';
import { completeStep } from '../lib/progress';
import { allWords, getState, lastQuiz, recordAnswer, reviewWords, saveQuiz, useAppState, wordsOf } from '../lib/store';
import { speak } from '../lib/tts';
import { Missing } from './Deck';

/** mode 'deck': a normal quiz on one deck. mode 'review': only the words in the review list (deck id or 'all'). */
export function Quiz({ id, review = false }: { id: string; review?: boolean }) {
  useAppState();
  const deck = id === 'all' ? null : deckById(id);
  const [round, setRound] = useState(0);
  const [startedAt] = useState(() => lastQuiz(id, getState()));

  const qs: Question[] = useMemo(() => {
    const st = getState();
    const words: Word[] = review ? reviewWords(id, st) : wordsOf(id, st);
    let pool = id === 'all' ? allWords(st) : wordsOf(id, st);
    if (pool.length < 8) pool = allWords(st);
    const size = review ? Math.min(words.length, 20) : st.settings.quizSize;
    return buildQuiz(words, pool, size);
  }, [id, review, round]);

  const [qi, setQi] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [wrong, setWrong] = useState<Word[]>([]);
  const [saved, setSaved] = useState(false);
  const done = qs.length > 0 && qi >= qs.length;

  // Save the result once, when the last question is answered (review rounds are not logged).
  useEffect(() => {
    if (done && !saved && !review) {
      saveQuiz({ deck: id, at: Date.now(), score: qs.length - wrong.length, total: qs.length, wrong: wrong.map((w) => w.id) });
      completeStep('vocab', id);
      setSaved(true);
    }
  }, [done]);

  if (id !== 'all' && !deck) return <Missing />;
  const exit = () => back(deck ? `deck/${id}` : '');

  if (!qs.length) {
    return (
      <div class="screen">
        <TopBar icon="x" onBack={exit} />
        <main class="main">
          <div class="empty">
            <Mascot expr="cheer" size={130} />
            <h2>{review ? 'Không còn từ sai nào' : 'Chưa có từ để làm quiz'}</h2>
            <p class="mu">{review ? 'Mọi từ đã được ôn xong. Giỏi lắm!' : 'Thêm từ vào bộ này trước nhé.'}</p>
            <button class="btn" onClick={exit}>Quay lại</button>
          </div>
        </main>
        <div />
      </div>
    );
  }

  const bar = (
    <TopBar
      icon="x"
      onBack={exit}
      title={<div class="pg"><i style={{ width: `${Math.round((Math.min(qi + (pick ? 1 : 0), qs.length) / qs.length) * 100)}%` }} /></div>}
      right={<span class="n">{Math.min(qi + 1, qs.length)}/{qs.length}</span>}
    />
  );

  if (done) {
    const score = qs.length - wrong.length;
    const ratio = score / qs.length;
    const restart = () => {
      setRound((r) => r + 1);
      setQi(0);
      setPick(null);
      setWrong([]);
      setSaved(false);
    };
    return (
      <div class="screen">
        {bar}
        <main class="main">
          <div class="pad">
            <div class="res">
              <Mascot expr={ratio === 1 ? 'cheer' : ratio >= 0.6 ? 'happy' : 'oops'} size={130} />
              <div class="score">{score}/{qs.length}</div>
              <p>
                {ratio === 1 ? 'Tuyệt vời, không sai câu nào.' : ratio >= 0.6 ? 'Tốt lắm. Ôn lại vài từ sai là ổn.' : 'Không sao, làm lại lần nữa sẽ nhớ hơn.'}
              </p>
              {!review && (
                <p class="mu small">
                  Đã lưu kết quả{startedAt ? ` · lần trước ${startedAt.score}/${startedAt.total} (${ago(startedAt.at)})` : ''}
                </p>
              )}
            </div>
            {wrong.length > 0 && (
              <>
                <div class="lab">Từ trả lời sai</div>
                <div class="wlist">
                  {wrong.map((w) => (
                    <div class="w" key={w.id}>
                      <div><b>{w.en}</b><span>{w.vi}</span></div>
                      <Say text={w.en} s={20} />
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </main>
        <div class="fb">
          {wrong.length > 0 && (
            <button class="btn" onClick={() => go(`quiz/review/${id}`)}>
              <Icon n="redo" /> Ôn {reviewWords(id).length} từ cần ôn
            </button>
          )}
          <div class="row2">
            <button class="btn gh" onClick={restart}>Làm lại</button>
            <button class="btn gh" onClick={exit}>Xong</button>
          </div>
        </div>
      </div>
    );
  }

  const q = qs[qi];
  const ok = pick === q.answer;
  const choose = (o: string) => {
    if (pick) return;
    setPick(o);
    const right = o === q.answer;
    recordAnswer(q.word.id, right);
    if (!right) setWrong((w) => [...w, q.word]);
    if (q.type !== 'listen') speak(q.word.en);
  };

  return (
    <div class="screen">
      {bar}
      <main class="main">
        <div class="pad">
          <div class="qk">{Q_LABEL[q.type]}</div>
          {q.type === 'listen' ? (
            <button class="big" aria-label="Nghe" onClick={() => speak(q.word.en)}>
              <Icon n="spk" s={48} />
            </button>
          ) : (
            <div class={'qp' + (q.type === 'fill' || q.type === 'vi2en' ? ' sm' : '')}>
              <span style="flex:1">{q.prompt}</span>
              {q.type === 'en2vi' && <Say text={q.word.en} />}
            </div>
          )}
          {q.options.map((o, i) => (
            <button
              key={o}
              class={'ob' + (pick ? (o === q.answer ? ' ok' : o === pick ? ' no' : '') : '')}
              disabled={!!pick}
              onClick={() => choose(o)}
            >
              <kbd>{i + 1}</kbd>
              {o}
            </button>
          ))}
        </div>
      </main>
      {pick ? (
        <div class={'fb ' + (ok ? 'ok' : 'no')}>
          <div class="msg">
            <Mascot expr={ok ? 'cheer' : 'oops'} size={56} />
            <div style="flex:1">
              {ok ? 'Chính xác!' : 'Chưa đúng rồi'}
              <small>
                {q.word.en} · {q.word.vi}
              </small>
            </div>
            <Say text={q.type === 'fill' ? q.word.ex : q.word.en} />
          </div>
          <button class="btn" onClick={() => { setQi(qi + 1); setPick(null); }}>
            Tiếp tục
          </button>
        </div>
      ) : (
        <div />
      )}
    </div>
  );
}
