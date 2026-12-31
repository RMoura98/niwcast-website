// The panel illustration. It copies the look of the real app (ui/), with sample data only.
const $ = id => document.getElementById(id);
// Drawings from ui/icons.js, on an 18 x 18 grid.
const SHAPES = {
  search: 'M12 7.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0M11 11l4 4',
  back: 'M11 4 6 9l5 5',
  chevron: 'M5 7l4 4 4-4',
  link: 'M7.5 10.5l3-3M8 5.5l1.5-1.5a3 3 0 0 1 4.5 4.5L12.5 10M10 12.5 8.5 14A3 3 0 0 1 4 9.5L5.5 8',
  document: 'M4.5 2.5h5.5l3.5 3.5v9.5h-9zM10 2.5V6h3.5M7 9.5h4M7 12h4',
  types: 'M7 4.5h8M7 9h8M7 13.5h8M3 4.5v.01M3 9v.01M3 13.5v.01',
  clipboard: 'M6 4H4.5v11h9V4H12M6 2.5h6v3H6z',
  emoji: 'M16 9A7 7 0 1 1 2 9a7 7 0 0 1 14 0M6 11c1.5 2 4.5 2 6 0M6.5 7v.01M11.5 7v.01',
  calculator: 'M4 2.5h10v13H4zM6.5 5h5v2h-5zM6.5 10v.01M9 10v.01M11.5 10v.01M6.5 12.8v.01M9 12.8v.01M11.5 12.8v.01',
  clock: 'M16 9A7 7 0 1 1 2 9a7 7 0 0 1 14 0M9 5v4l3 2',
  folder: 'M2.5 5h5l1.5 2h6.5v7.5h-13z',
  edit: 'M3 15l1-4 7.5-7.5 3 3L7 14z',
  dropper: 'M10.5 5.5l2 2L6 14l-3 1 1-3zM9.5 4.5l4 4M11.5 6.5l2-2a1.4 1.4 0 0 0-2-2l-2 2',
  image: 'M2.5 3.5h13v11h-13zM3 12.5l3.5-4 3 3 2-2 3.5 3.5M11.5 6.5v.01',
  grid: 'M2.5 2.5h13v13h-13zM2.5 7h13M2.5 11h13M7 2.5v13M11 2.5v13',
};
const icon = name => `<svg viewBox="0 0 18 18"><path d="${SHAPES[name]}"/></svg>`;
const tile = name => `<b class="ico ${name}">${icon(name)}</b>`;
const app = (name, c) => `<b class="ico app" style="background:${c}">${icon(name)}</b>`;
const color = (c, letter = '') => `<b class="ico" style="background:${c}">${letter}</b>`;
const row = ([ico, title, sub, kind], selected) =>
  `<div class="row${selected ? ' sel' : ''}">${ico}<span>${title}${sub ? ` <i>${sub}</i>` : ''}</span><em>${kind}</em></div>`;
const use = query => `<small>Use “${query}” with...</small>` +
  ['GitHub', 'Google', 'Wikipedia', 'YouTube'].map(n => row([tile('link'), 'Search ' + n, '', 'Quicklink'])).join('');

const clips = [
  { text: '#1D6BF3', type: 'Color', from: 'Paint', at: '14:32' },
  { text: 'Meeting moved to 15:00, room 2', type: 'Text', from: 'Notepad', at: '14:20' },
  { text: 'https://github.com/abue-ammar/tinycast', type: 'Link', from: 'Microsoft Edge', at: '13:58' },
  { text: '#FF7F62', type: 'Color', from: 'Paint', at: '13:41' },
  { text: 'Thanks, that works for me', type: 'Text', from: 'Notepad', at: '11:06' },
];
const clipIcon = c => c.type === 'Color' ? color(c.text) : tile(c.type === 'Link' ? 'link' : 'document');
const facts = c => Object.entries({ Source: c.from, Type: c.type, Copied: 'Today at ' + c.at })
  .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
const emoji = [
  ['😀', 'grinning face'], ['😃', 'grinning face with big eyes'], ['😄', 'grinning face with smiling eyes'], ['😁', 'beaming face'],
  ['😆', 'grinning squinting face'], ['😅', 'grinning face with sweat'], ['🤣', 'rolling on the floor laughing'], ['😂', 'face with tears of joy'],
  ['🙂', 'slightly smiling face'], ['🙃', 'upside-down face'], ['😉', 'winking face'], ['😊', 'smiling face with smiling eyes'],
  ['😇', 'smiling face with halo'], ['🥰', 'smiling face with hearts'], ['😍', 'smiling face with heart-eyes'], ['🤩', 'star-struck'],
  ['😘', 'face blowing a kiss'], ['😋', 'face savoring food'], ['😜', 'winking face with tongue'], ['🤪', 'zany face'],
  ['🤗', 'smiling face with open hands'], ['🤔', 'thinking face'], ['😎', 'smiling face with sunglasses'], ['🥳', 'partying face'],
];

const demos = [
  { name: 'Launcher', icon: 'search', hint: 'Search for apps and commands...', home: true, action: 'Open Application',
    html: () => '<small>Suggestions</small>' + [['Calculator', 'calculator', '#2b88d8'], ['Clock', 'clock', '#5b6270'], ['File Explorer', 'folder', '#d99a06'],
      ['Notepad', 'edit', '#1d9bb8'], ['Paint', 'dropper', '#d6577c'], ['Photos', 'image', '#1f6fe0']]
      .map(([name, drawing, c], i) => row([app(drawing, c), name, '', 'Application'], !i)).join('') +
      '<small>Commands</small>' + row([tile('clipboard'), 'Clipboard History', '', 'Command']) },
  { name: 'Calculator', icon: 'calculator', query: '12eur to nok', action: 'Copy Answer',
    html: () => '<small>Calculator · European Central Bank reference rates</small><div class="calc"><span>12 EUR<small>Euro</small></span><i></i><span>127.47 NOK<small>Norwegian Krone</small></span></div>' + use('12eur to nok') },
  { name: 'Clipboard', icon: 'clipboard', hint: 'Type to filter entries...', filter: ['types', 'All Types'], action: 'Paste to Active App',
    html: at => { const c = clips[at]; return `<div class="split"><div><small>Today</small>${clips.map((c, i) =>
      `<button type="button" class="row${i === at ? ' sel' : ''}" data-at="${i}" aria-pressed="${i === at}">${clipIcon(c)}<span>${c.text}</span></button>`).join('')}</div>
      <div class="look">${c.type === 'Color' ? `<div class="swatch"><i style="background:${c.text}"></i>${c.text}</div>` : `<pre>${c.text}</pre>`}<small>Information</small><dl>${facts(c)}</dl></div></div>`; } },
  { name: 'Emoji', icon: 'emoji', hint: 'Search emoji and symbols...', filter: ['grid', 'All Categories'], action: 'Paste to Active App',
    status: at => emoji[at][1],
    html: at => `<small>Smileys &amp; People</small><div class="grid">${emoji.map(([e, name], i) =>
      `<button type="button" class="${i === at ? 'sel' : ''}" data-at="${i}" aria-pressed="${i === at}" aria-label="${name}">${e}</button>`).join('')}</div>` },
  { name: 'Quicklinks', icon: 'link', query: 'g rust traits', action: 'Open',
    html: () => '<small>Results</small>' + row([tile('link'), 'Search Google', 'rust traits', 'Quicklink'], true) + use('g rust traits') },
];

let current = 0;
const show = (i, at = 0) => {
  const d = demos[current = i];
  $('lead').innerHTML = d.hint && !d.home ? `<b class="back">${icon('back')}</b>` : icon('search');
  $('query').textContent = d.query || '';
  $('hint').textContent = d.hint || '';
  $('filter').innerHTML = d.filter ? icon(d.filter[0]) + `<span>${d.filter[1]}</span>` + icon('chevron') : '';
  $('action').textContent = d.action;
  $('state').textContent = d.status ? d.status(at) : '';
  $('list').innerHTML = d.html(at);
  [...$('dock').children].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
};
$('dock').innerHTML = demos.map((d, i) => `<button type="button" id="demo-${i}">${icon(d.icon)}<span>${d.name}</span></button>`).join('');
[...$('dock').children].forEach((b, i) => b.addEventListener('click', () => show(i)));
$('list').addEventListener('click', e => {
  const item = e.target.closest('[data-at]');
  if (!item) return;
  show(current, +item.dataset.at);
  $('list').querySelector(`[data-at="${item.dataset.at}"]`).focus({ preventScroll: true });
});
show(0);

const tick = () => {
  const now = new Date();
  $('clock').innerHTML = [now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), now.toLocaleDateString()].join('<br>');
};
tick();
setInterval(tick, 10000);

const zoom = $('zoom');
document.querySelectorAll('.shot').forEach(shot => shot.addEventListener('click', () => {
  const { src, alt } = shot.firstElementChild;
  Object.assign(zoom.firstElementChild, { src, alt });
  zoom.showModal();
}));
zoom.addEventListener('click', () => zoom.close());
