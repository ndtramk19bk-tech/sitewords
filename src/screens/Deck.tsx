import { deckById } from '../data';
import { Icon, Say, TopBar, ago } from '../components/ui';
import { back, go } from '../lib/router';
import { reviewWords, update, useAppState, wordsOf } from '../lib/store';

export function DeckScreen({ id }: { id: string }) {
  const s = useAppState();
  const deck = deckById(id);
  if (!deck) return <Missing />;
  const words = wordsOf(id, s);
  const wrong = reviewWords(id, s);
  const learned = words.filter((w) => (s.prog[w.id]?.c || 0) > 0).length;
  const hist = s.history.filter((h) => h.deck === id).slice(0, 5);

  const start = (path: string) => {
    update((st) => {
      st.lastDeck = id;
    });
    go(path);
  };

  return (
    <div class="screen">
      <TopBar onBack={() => back('lib')} />
      <main class="main">
        <div class="pad">
          <div class="deck-h">
            <h1>{deck.title}</h1>
            <p class="mu">{deck.vi}</p>
          </div>

          <div class="stats">
            <div><b>{words.length}</b><span>từ</span></div>
            <div><b>{learned}</b><span>đã trả lời đúng</span></div>
            <div><b style={wrong.length ? 'color:var(--bad)' : ''}>{wrong.length}</b><span>cần ôn</span></div>
          </div>

          {words.length ? (
            <div class="acts">
              <button class="btn" onClick={() => start(`cards/${id}`)}><Icon n="cards" /> Flashcard</button>
              <button class="btn inv" onClick={() => start(`quiz/${id}`)}><Icon n="quiz" /> Trắc nghiệm</button>
              <button class="btn gh" disabled={!wrong.length} onClick={() => start(`quiz/review/${id}`)}>
                <Icon n="redo" /> Ôn từ sai {wrong.length ? `(${wrong.length})` : ''}
              </button>
            </div>
          ) : (
            <p class="mu">Bộ này chưa có từ nào. Thêm từ ở mục “Từ của tôi”.</p>
          )}

          {hist.length > 0 && (
            <>
              <div class="lab">Kết quả gần đây</div>
              <div class="card hist">
                {hist.map((h) => (
                  <div key={h.at}>
                    <span>{ago(h.at)}</span>
                    <b>{h.score}/{h.total}</b>
                  </div>
                ))}
              </div>
            </>
          )}

          {words.length > 0 && (
            <details>
              <summary>Danh sách từ ({words.length})</summary>
              <div class="wlist">
                {words.map((w) => (
                  <div class="w" key={w.id}>
                    <div>
                      <b>
                        {w.en}
                        {s.prog[w.id]?.r && <span class="rv">cần ôn</span>}
                      </b>
                      <span>{w.vi}</span>
                    </div>
                    <Say text={w.en} s={20} />
                  </div>
                ))}
              </div>
            </details>
          )}
        </div>
      </main>
      <div />
    </div>
  );
}

export function Missing() {
  return (
    <div class="screen">
      <TopBar onBack={() => back('lib')} />
      <main class="main">
        <div class="empty">
          <h2>Không tìm thấy trang này</h2>
          <button class="btn" onClick={() => go('')}>Về trang chủ</button>
        </div>
      </main>
      <div />
    </div>
  );
}
