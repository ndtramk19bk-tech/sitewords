import { render } from 'preact';
import '@fontsource/archivo/400.css';
import '@fontsource/archivo/500.css';
import '@fontsource/archivo/600.css';
import '@fontsource/archivo/700.css';
import '@fontsource/archivo/800.css';
import '@fontsource/archivo/900.css';
import './styles.css';
import './roadmap.css';
import { App } from './app';
import { loadState } from './lib/store';

// Load saved progress from IndexedDB first, then draw the app.
loadState().then(() => render(<App />, document.getElementById('app')!));
