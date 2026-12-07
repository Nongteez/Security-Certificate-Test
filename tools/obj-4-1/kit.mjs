// Objective 4.1 content kit (Agent 01). Helpers shared by the 4.1 topic builders.
// Parser contract: every raw HTML line starts with an allowlisted tag; no markdown inside HTML lines;
// only svg/g/path/circle/rect/line/polyline/polygon/text inside SVG; `$` only in markdown lines (KaTeX).

// ---------- Icons (Lucide geometry, 24 grid, stroke 1.75) ----------
export const P = {
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
  database: '<path d="M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  key: '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  table: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M12 3v18"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  'graduation-cap': '<path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  'app-window': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v4"/><path d="M2 8h20"/><path d="M6 4v4"/>',
  building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  'git-branch': '<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
  hash: '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
  'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.25"/>',
  wifi: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
  router: '<rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6.01 18H6"/><path d="M10.01 18H10"/><path d="M15 10v4"/><path d="M17.84 7.17a4 4 0 0 0-5.66 0"/><path d="M20.66 4.34a8 8 0 0 0-11.31 0"/>',
  cable: '<path d="M17 21v-2a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1"/><path d="M19 15V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V9"/><path d="M21 21v-2h-4"/><path d="M3 5h4V3"/><path d="M7 5a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1V3"/>',
  package: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/>',
  calculator: '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
  factory: '<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/>',
  cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  smartphone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  bluetooth: '<path d="m7 7 10 10-5 5V2l5 5L7 17"/>',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  binary: '<rect x="14" y="14" width="4" height="6" rx="2"/><rect x="6" y="4" width="4" height="6" rx="2"/><path d="M6 20h4"/><path d="M14 10h4"/><path d="M6 14h2v6"/><path d="M14 4h2v6"/>',
  'arrow-left-right': '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  bug: '<path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/>',
  'message-square': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  list: '<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  radio: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>',
  'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  laptop: '<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
  'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>'
};

export const C = { blue: 'var(--re-viz-blue)', green: 'var(--re-viz-green)', amber: 'var(--re-viz-amber)', red: 'var(--re-viz-red)', dim: 'var(--text-dim)', text: 'var(--text)' };
// OSI semantic groups (consistent across 4.1.2 and 4.1.3). Color is never the only cue: every block also carries a label.
export const G = { app: C.blue, transport: C.green, network: C.amber, link: 'var(--re-viz-red)', phys: C.dim };

export function icon(name, { size = 20, color = C.blue, mt = 4 } = {}) {
  if (!P[name]) throw new Error('Unknown icon ' + name);
  return `<svg class="re-icon" data-icon="${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="flex:none;color:${color};margin-top:${mt}px">${P[name]}</svg>`;
}
// Decorative glyph inside an SVG diagram (24-unit geometry, translated and scaled).
export function glyph(name, x, y, color, scale = 1) {
  if (!P[name]) throw new Error('Unknown glyph ' + name);
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name]}</g>`;
}

export const topicRule = 'margin-top:clamp(var(--space-xl), 4vw, var(--space-2xl));padding-top:clamp(var(--space-md), 2.5vw, var(--space-lg));border-top:1px solid var(--line)';
export const FIRST_TOPIC = 'topic-4-1-fundamentals-topologies';
export const h3 = (id, text) => `<h3 id="${id}" style="${id === FIRST_TOPIC ? 'margin-top:var(--space-xl)' : topicRule}">${text}</h3>`;
export const h4 = (iconName, color, text, top = 'var(--space-xl)') =>
  `<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;margin-top:${top}">${icon(iconName, { size: 22, color, mt: 1 })}<span>${text}</span></h4>`;
// Subsection group heading (larger than a concept h4): used to split long topics into major parts.
export const part = (iconName, color, text) =>
  `<h4 style="display:flex;gap:var(--space-xs);align-items:flex-start;font-size:1.125rem;margin-top:var(--space-2xl)">${icon(iconName, { size: 22, color, mt: 2 })}<span>${text}</span></h4>`;
export const h4plain = (text, top = 'var(--space-xl)') => `<h4 style="margin-top:${top}">${text}</h4>`;

export const rows = items => ['<ul class="re-rows" style="padding-left:0;margin-block:var(--space-md) var(--space-lg)">', ...items.map(([ic, color, html]) =>
  `<li style="display:flex;gap:var(--space-sm);align-items:flex-start">${icon(ic, { color })}<span>${html}</span></li>`), '</ul>'].join('\n');

export const note = (ic, color, html) =>
  `<div style="display:flex;gap:var(--space-sm);align-items:flex-start;margin-block:var(--space-lg)">${icon(ic, { color })}<p style="margin:0">${html}</p></div>`;

// Labelled caveat block: "supplementary" or "clarification" — visually quiet, left rule.
export const aside = (label, html) =>
  `<div style="border-left:3px solid var(--line);padding:var(--space-xs) 0 var(--space-xs) var(--space-md);margin-block:var(--space-lg)"><p style="margin:0;font-size:0.8125rem;font-weight:700;color:var(--text-dim);letter-spacing:0.02em">${label}</p><p style="margin:var(--space-xs) 0 0">${html}</p></div>`;

// Same quiet block as aside, but the body may hold several paragraphs or a list.
export const asideBlock = (label, html) =>
  `<div style="border-left:3px solid var(--line);padding:var(--space-xs) 0 var(--space-xs) var(--space-md);margin-block:var(--space-lg)"><p style="margin:0;font-size:0.8125rem;font-weight:700;color:var(--text-dim);letter-spacing:0.02em">${label}</p>${html}</div>`;

export const sideBySide = (children, basis = 300) =>
  [`<div style="display:flex;flex-wrap:wrap;gap:var(--space-lg);align-items:stretch;margin-block:var(--space-lg)">`, ...children.map(c => `<div style="flex:1 1 ${basis}px;min-width:0">${c}</div>`), '</div>'].join('\n');

// Figure wrapper for an inline SVG with a caption.
export const fig = (svg, caption) => [`<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-lg)">`, svg, `<figcaption>${caption}</figcaption>`, '</figure>'].join('\n');

// SVG root: max width keeps text legible (rendered font = font x renderedWidth / viewBoxWidth >= 12px at 390).
// The 390px viewport gives a 330px content column, so wide viewBoxes get a font-size floor of 12 x w / 330.
const MOBILE_COL = 330;
const floorFonts = (w, body) => {
  if (w <= MOBILE_COL) return body;
  const min = Math.ceil((12 * w / MOBILE_COL) * 10) / 10;
  return body.replace(/font-size="([\d.]+)"/g, (m, n) => (+n < min ? `font-size="${min}"` : m));
};
export const svg = (id, w, h, label, body, maxW = 560) => (body = floorFonts(w, body),
  `<svg id="${id}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="display:block;width:100%;max-width:${maxW}px;height:auto;margin:0 auto">\n${body}\n</svg>`);

export const t = (x, y, s, { size = 14, w = 400, fill = 'var(--text)', anchor = 'middle', mono = false } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" style="font-weight:${w}${mono ? ';font-family:var(--font-mono, monospace)' : ''}">${s}</text>`;
export const box = (x, y, w, h, stroke, { fill = 'var(--panel)', dash = false, r = 8, sw = 2 } = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ' stroke-dasharray="6 4"' : ''}/>`;
export const ln = (x1, y1, x2, y2, stroke = 'var(--text-dim)', { sw = 2, dash = false } = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${dash ? ' stroke-dasharray="6 4"' : ''}/>`;
// Arrow head pointing in the direction (x1,y1)->(x2,y2), drawn at (x2,y2).
export function arrow(x1, y1, x2, y2, color = 'var(--text-dim)', { sw = 2, dash = false } = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = 10, W = 5.5;
  const bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
  const p1 = `${(bx + W * Math.sin(a)).toFixed(1)},${(by - W * Math.cos(a)).toFixed(1)}`;
  const p2 = `${(bx - W * Math.sin(a)).toFixed(1)},${(by + W * Math.cos(a)).toFixed(1)}`;
  return `${ln(x1, y1, bx.toFixed(1), by.toFixed(1), color, { sw, dash })}<polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`;
}

// Disclosure (closed by default) used for worked solutions and static simulator cases.
export const reveal = (summary, bodyHtml) => `<details class="re-self-check"><summary>${summary}</summary>${bodyHtml}</details>`;

// Static simulator shell: honest labelling, no controls that do not work.
export function staticSim(key, eyebrow, title, noteText, bodyLines) {
  return [
    `<div class="re-interactive" data-re-interactive="${key}">`,
    `<p class="re-sim-eyebrow" lang="en">${eyebrow}</p>`,
    `<p class="re-sim-title">${title}</p>`,
    `<p class="re-sim-note">${noteText}</p>`,
    ...bodyLines,
    '</div>'
  ].join('\n');
}

export const practiceLabel = `<p style="margin-top:var(--space-xl);color:var(--text-dim);font-size:0.875rem">คำถามฝึกหัดที่เขียนขึ้นใหม่ (original practice questions) ไม่ใช่ข้อสอบจริงของ ISC2 · ตอบได้ครั้งแรกนับคะแนน กดปุ่มแปลภาษาไทยได้ทุกข้อ</p>`;

// Shared Educational Quiz markup (data contract of js/ui/components/reading-review.js).
export function quiz(id, title, questions) {
  const out = [practiceLabel, '', `<div data-reading-quiz="${id}" data-review-title="${title}">`];
  for (const q of questions) {
    const correct = q.options.find(o => o.id === q.correct);
    if (!correct) throw new Error('No correct option for ' + q.id);
    if (q.options.length !== 4) throw new Error('Need four options: ' + q.id);
    for (const o of q.options) if (!/[฀-๿]/.test(o.th)) throw new Error('Thai option label lacks Thai text: ' + q.id + '/' + o.id);
    out.push(`<div data-review-question="${q.id}" data-review-correct="${q.correct}">`);
    out.push(`<p lang="en" data-review-stem>${q.en} <strong>${q.enQ}</strong></p>`);
    out.push(`<p lang="th" data-review-stem-th hidden>${q.th} <strong>${q.thQ}</strong></p>`);
    out.push(`<ol type="A">${q.options.map(o => `<li data-review-option="${o.id}" data-review-option-th="${o.th}">${o.en}</li>`).join('')}</ol>`);
    out.push(`<details class="re-self-check"><summary>ดูคำตอบและเหตุผล</summary><p><strong>${correct.en}</strong></p><p lang="th" data-review-explanation>${q.why}</p></details>`);
    out.push('</div>');
  }
  out.push('</div>');
  return out.join('\n');
}

// ---------- Tables (raw HTML; avoids the shared 9rem header floor on 3+ column markdown tables) ----------
const inlineMd = s => s.replace(/\x60([^\x60]+)\x60/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const splitRow = line => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
function rawTable(head, align, body, compact = false, keepWords = false) {
  const al = i => align[i] || 'left';
  const pad = compact ? '8px 6px' : '8px 10px';
  // All tables keep whole words (project-wide standard since the five-domain refinement): with overflow-wrap:anywhere short columns
  // collapsed mid-word at 390px ('Transport', IP:port values). Wide tables scroll inside their focusable region instead. keepWords is kept for compatibility.
  const wrap = 'overflow-wrap:break-word';
  const th = c => '<th scope="col" style="text-align:left;padding:' + pad + ';border-bottom:2px solid var(--line);background:var(--panel-2);vertical-align:bottom;font-weight:700;word-break:normal;' + wrap + '">' + inlineMd(c) + '</th>';
  const td = (c, i) => (i === 0 ? '<th scope="row" style="text-align:' + al(i) + ';font-weight:600;' : '<td style="text-align:' + al(i) + ';') + 'padding:' + pad + ';border-top:1px solid var(--line);vertical-align:top;word-break:normal;' + wrap + '">' + inlineMd(c) + (i === 0 ? '</th>' : '</td>');
  return '<div class="d4-table" role="region" tabindex="0" aria-label="ตาราง: ' + head[0].replace(/[*`]/g, '').replace(/<[^>]+>/g, '').replace(/"/g, '') + '" style="overflow-x:auto;margin-block:var(--space-lg);border:1px solid var(--line);border-radius:8px;background:var(--panel)"><table style="width:100%;border-collapse:collapse;font-size:' + (compact ? '0.875rem' : '0.9375rem') + ';line-height:1.55"><thead><tr>' + head.map(th).join('') + '</tr></thead><tbody>' + body.map(r => '<tr>' + r.map(td).join('') + '</tr>').join('') + '</tbody></table></div>';
}
// Wide prose tables become dimension-first cards whose cells wrap side by side.
function gridTable(head, body) {
  const out = ['<div class="d4-compare" style="margin-block:var(--space-lg)">'];
  body.forEach(r => {
    const cells = r.slice(1).map((c, i) => '<div style="flex:1 1 140px;min-width:0"><span style="display:block;font-size:0.8125rem;line-height:1.5;color:var(--text-dim)">' + inlineMd(head[i + 1]) + '</span><span style="display:block;line-height:1.6">' + inlineMd(c) + '</span></div>').join('');
    out.push('<div style="border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:var(--space-sm) var(--space-md);margin-top:var(--space-xs)"><p style="margin:0;font-weight:700">' + inlineMd(r[0]) + '</p><div style="display:flex;flex-wrap:wrap;gap:var(--space-xs) var(--space-lg);margin-top:var(--space-xs)">' + cells + '</div></div>');
  });
  out.push('</div>');
  return out.join('\n');
}
export function convertTables(text) {
  const lines = text.split('\n'); const out = []; let mode = null;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l === '@@raw' || l === '@@grid' || l === '@@compact' || l === '@@keepwords') { mode = l.slice(2); continue; }
    if (/^\|/.test(l) && i + 1 < lines.length && /^\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const head = splitRow(l); const align = splitRow(lines[i + 1]).map(c => /:$/.test(c) ? 'right' : 'left');
      const body = []; i += 2;
      while (i < lines.length && /^\|/.test(lines[i])) body.push(splitRow(lines[i++]));
      i--;
      const m = mode || (head.length <= 3 ? 'raw' : 'grid');
      out.push(m === 'grid' ? gridTable(head, body) : rawTable(head, align, body, m === 'compact' || m === 'keepwords', m === 'keepwords'));
      mode = null; continue;
    }
    out.push(l);
  }
  return out.join('\n');
}
