// Shows the app's real number of stars in the menu. Without an answer from GitHub, the link stays plain.
fetch('https://api.github.com/repos/RMoura98/niwcast').then(r => r.ok ? r.json() : null).then(repo => {
  if (!repo) return;
  const link = document.getElementById('github');
  const stars = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(repo.stargazers_count).toLowerCase();
  link.setAttribute('aria-label', `Niwcast on GitHub, ${stars} stars`);
  link.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/></svg><span class="stars">${stars}</span>`);
}).catch(() => {});

// The theme buttons in the footer. Each page's head applies the saved choice before anything is drawn.
const themes = document.querySelectorAll('.theme button');
const mark = () => themes.forEach(b => b.setAttribute('aria-pressed', b.dataset.set === (document.documentElement.dataset.theme || '')));
themes.forEach(b => b.addEventListener('click', () => {
  if (b.dataset.set) document.documentElement.dataset.theme = b.dataset.set;
  else delete document.documentElement.dataset.theme;
  try { localStorage.theme = b.dataset.set; } catch {}
  mark();
}));
mark();

document.querySelectorAll('.copy').forEach(button => button.addEventListener('click', async () => {
  const label = button.querySelector('span');
  try {
    await navigator.clipboard.writeText(button.previousElementSibling.textContent);
    label.textContent = 'Copied';
    button.classList.add('done');
  } catch { label.textContent = 'Press Ctrl+C'; getSelection().selectAllChildren(button.previousElementSibling); }
  setTimeout(() => { label.textContent = 'Copy'; button.classList.remove('done'); }, 2000);
}));
