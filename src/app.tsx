import { useEffect } from 'preact/hooks';
import { useRoute } from './lib/router';
import { useAppState } from './lib/store';
import { stopSpeaking } from './lib/tts';
import { Home } from './screens/Home';
import { DeckScreen, Missing } from './screens/Deck';
import { Flashcards } from './screens/Flashcards';
import { Quiz } from './screens/Quiz';
import { SpeakScenario } from './screens/Speak';
import { UnitScreen } from './screens/Unit';
import { Library } from './screens/Library';
import { SoundScreen } from './screens/Sound';
import { ScriptScreen } from './screens/Script';
import { ShadowScreen } from './screens/Shadow';
import { EmailScreen } from './screens/Email';
import { RecordScreen, Recordings } from './screens/Record';
import { MyWords } from './screens/MyWords';
import { Settings } from './screens/Settings';

export function App() {
  const r = useRoute();
  const s = useAppState();

  // Theme: 'auto' follows the iPhone; otherwise force light/dark.
  useEffect(() => {
    const t = s.settings.theme;
    if (t === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', t);
  }, [s.settings.theme]);

  // Stop any speech when changing screens.
  useEffect(() => stopSpeaking(), [r.join('/')]);

  const [a, b, c] = r;
  const key = r.join('/');
  switch (a) {
    case undefined:
      return <Home />;
    case 'deck':
      return <DeckScreen key={key} id={b} />;
    case 'cards':
      return <Flashcards key={key} id={b} />;
    case 'quiz':
      return b === 'review' ? <Quiz key={key} id={c || 'all'} review /> : <Quiz key={key} id={b} />;
    case 'unit':
      return <UnitScreen key={key} id={b} />;
    case 'lib':
      return <Library />;
    case 'speak':
      return b ? <SpeakScenario key={key} id={b} rp={c === 'rp'} /> : <Library />;
    case 'sound':
      return <SoundScreen key={key} id={b} />;
    case 'script':
      return <ScriptScreen key={key} id={b} />;
    case 'shadow':
      return <ShadowScreen key={key} id={b} />;
    case 'email':
      return <EmailScreen key={key} id={b} />;
    case 'record':
      return <RecordScreen key={key} topic={b} />;
    case 'recs':
      return <Recordings />;
    case 'mine':
      return <MyWords />;
    case 'settings':
      return <Settings />;
    default:
      return <Missing />;
  }
}
