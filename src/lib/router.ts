import { useEffect, useState } from 'preact/hooks';

// Hash routes (#/quiz/concrete) work on GitHub Pages without any server config.
const parse = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);

export function useRoute() {
  const [parts, setParts] = useState(parse);
  useEffect(() => {
    const f = () => setParts(parse());
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  return parts;
}

export const go = (path: string) => {
  location.hash = '#/' + path.replace(/^\//, '');
};

export const back = (fallback = '') => {
  if (history.length > 1) history.back();
  else go(fallback);
};
