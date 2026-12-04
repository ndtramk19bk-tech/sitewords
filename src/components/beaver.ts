// The mascot: a beaver engineer in a hard hat. Pure string builder so the icon script can reuse it.
export type Expr = 'happy' | 'cheer' | 'oops' | 'sleep';

const INK = '#2a1d16';

function eyes(x1: number, x2: number, y: number, e: Expr, r: number) {
  if (e === 'cheer')
    return [x1, x2]
      .map((x) => `<path d="M${x - 4.5} ${y + 1.5}Q${x} ${y - 5} ${x + 4.5} ${y + 1.5}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`)
      .join('');
  if (e === 'sleep')
    return [x1, x2]
      .map((x) => `<path d="M${x - 4.5} ${y}Q${x} ${y + 4.5} ${x + 4.5} ${y}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`)
      .join('');
  let s = [x1, x2]
    .map((x) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + 1.3}" cy="${y - 1.4}" r="${r * 0.35}" fill="#fff"/>`)
    .join('');
  if (e === 'oops')
    s += `<path d="M${x1 - 5} ${y - 8}L${x1 + 3} ${y - 10}M${x2 + 5} ${y - 8}L${x2 - 3} ${y - 10}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  return s;
}

const extra = (e: Expr) =>
  e === 'oops'
    ? `<path d="M100 40q5 8 0 11.5q-5 -3.5 0 -11.5z" fill="#7cc4ff"/>`
    : e === 'sleep'
      ? `<text x="94" y="30" font-family="system-ui,sans-serif" font-weight="800" font-size="15" fill="#8a94a6">z</text><text x="104" y="18" font-family="system-ui,sans-serif" font-weight="800" font-size="11" fill="#8a94a6">z</text>`
      : '';

function hat(cx: number, y: number, w: number) {
  return `<path d="M${cx - w / 2 + 4} ${y}Q${cx - w / 2 + 4} ${y - w * 0.42} ${cx} ${y - w * 0.44}Q${cx + w / 2 - 4} ${y - w * 0.42} ${cx + w / 2 - 4} ${y}Z" fill="#ffcf1a"/>` +
    `<path d="M${cx - w / 2 + 4} ${y}Q${cx - w / 2 + 4} ${y - w * 0.42} ${cx} ${y - w * 0.44}" fill="none" stroke="#fff3b0" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>` +
    `<rect x="${cx - 5}" y="${y - w * 0.44}" width="10" height="${w * 0.44}" rx="2" fill="#f0b400"/>` +
    `<rect x="${cx - w / 2 - 2}" y="${y - 3}" width="${w + 4}" height="7" rx="3.5" fill="#f0b400"/>`;
}

export function beaverInner(e: Expr = 'happy', shadow = true) {
  return `${shadow ? '<ellipse cx="60" cy="114" rx="34" ry="4" fill="#000" opacity=".1"/>' : ''}
  <ellipse cx="92" cy="104" rx="20" ry="9" fill="#5b3a26" transform="rotate(-18 92 104)"/>
  <path d="M80 104l22-8M83 109l22-8" stroke="#7a5139" stroke-width="2"/>
  <ellipse cx="60" cy="90" rx="29" ry="24" fill="#8a5a3b"/>
  <ellipse cx="60" cy="96" rx="17" ry="15" fill="#d9b28a"/>
  <ellipse cx="44" cy="110" rx="8" ry="4.5" fill="#5b3a26"/><ellipse cx="76" cy="110" rx="8" ry="4.5" fill="#5b3a26"/>
  <circle cx="35" cy="40" r="7" fill="#7a4a2e"/><circle cx="85" cy="40" r="7" fill="#7a4a2e"/>
  <circle cx="60" cy="58" r="28" fill="#9b6542"/>
  <path d="M38 50a24 24 0 0 1 10-14" stroke="#b47c56" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="60" cy="71" rx="15" ry="11" fill="#e8c6a0"/>
  ${eyes(49, 71, 56, e, 3.6)}
  <circle cx="42" cy="66" r="4" fill="#e98a7a" opacity=".45"/><circle cx="78" cy="66" r="4" fill="#e98a7a" opacity=".45"/>
  <ellipse cx="60" cy="65" rx="5.5" ry="3.8" fill="#3a2418"/>
  ${e === 'cheer' ? `<path d="M52 71Q60 84 68 71Z" fill="${INK}"/>` : ''}
  <rect x="55" y="71" width="10" height="${e === 'sleep' ? 6 : 8}" rx="1.5" fill="#fff" stroke="#c9b49b"/><path d="M60 71v8" stroke="#c9b49b"/>
  ${hat(60, 40, 60)}${extra(e)}`;
}
