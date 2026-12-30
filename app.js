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
  grid: 'M2.5 2.5h13v13h-13zM2.5 7h13M2.5 11h13M7 2.5v13M11 2.5v13',
};
const icon = name => `<svg viewBox="0 0 18 18"><path d="${SHAPES[name]}"/></svg>`;
const tile = name => `<b class="ico ${name}">${icon(name)}</b>`;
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
  { name: 'Apps', query: 'calc', action: 'Open Application',
    html: () => '<small>Results</small>' + row([color('#2b88d8', '='), 'Calculator', '', 'Application'], true) + use('calc') },
  { name: 'Calculator', query: '12eur to nok', action: 'Copy Answer',
    html: () => '<small>Calculator · European Central Bank reference rates</small><div class="calc"><span>12 EUR<small>Euro</small></span><i></i><span>127.47 NOK<small>Norwegian Krone</small></span></div>' + use('12eur to nok') },
  { name: 'Clipboard', hint: 'Type to filter entries...', filter: ['types', 'All Types'], action: 'Paste to Active App',
    html: at => { const c = clips[at]; return `<div class="split"><div><small>Today</small>${clips.map((c, i) =>
      `<button type="button" class="row${i === at ? ' sel' : ''}" data-at="${i}" aria-pressed="${i === at}">${clipIcon(c)}<span>${c.text}</span></button>`).join('')}</div>
      <div class="look">${c.type === 'Color' ? `<div class="swatch"><i style="background:${c.text}"></i>${c.text}</div>` : `<pre>${c.text}</pre>`}<small>Information</small><dl>${facts(c)}</dl></div></div>`; } },
  { name: 'Emoji', hint: 'Search emoji and symbols...', filter: ['grid', 'All Categories'], action: 'Paste to Active App',
    status: at => emoji[at][1],
    html: at => `<small>Smileys &amp; People</small><div class="grid">${emoji.map(([e, name], i) =>
      `<button type="button" class="${i === at ? 'sel' : ''}" data-at="${i}" aria-pressed="${i === at}" aria-label="${name}">${e}</button>`).join('')}</div>` },
  { name: 'Quicklinks', query: 'g rust traits', action: 'Open',
    html: () => '<small>Results</small>' + row([tile('link'), 'Search Google', 'rust traits', 'Quicklink'], true) + use('g rust traits') },
];

let current = 0;
const show = (i, at = 0) => {
  const d = demos[current = i];
  $('lead').innerHTML = d.hint ? `<b class="back">${icon('back')}</b>` : icon('search');
  $('query').textContent = d.query || '';
  $('hint').textContent = d.hint || '';
  $('filter').innerHTML = d.filter ? icon(d.filter[0]) + `<span>${d.filter[1]}</span>` + icon('chevron') : '';
  $('action').textContent = d.action;
  $('state').textContent = d.status ? d.status(at) : '';
  $('list').innerHTML = d.html(at);
  [...$('dock').children].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
};
$('dock').innerHTML = demos.map((d, i) => `<button type="button" id="demo-${i}">${d.name}</button>`).join('');
[...$('dock').children].forEach((b, i) => b.addEventListener('click', () => show(i)));
$('list').addEventListener('click', e => {
  const item = e.target.closest('[data-at]');
  if (!item) return;
  show(current, +item.dataset.at);
  $('list').querySelector(`[data-at="${item.dataset.at}"]`).focus({ preventScroll: true });
});
show(0);
