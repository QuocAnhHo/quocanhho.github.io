document.querySelectorAll('[data-catalogue]').forEach(catalogue => {
  const input = catalogue.querySelector('[data-search-input]');
  const items = [...catalogue.querySelectorAll('[data-search-item]')];
  const buttons = [...catalogue.querySelectorAll('[data-filter]')];
  const count = catalogue.querySelector('[data-results-count]');
  const empty = catalogue.querySelector('[data-empty]');
  let selected = 'All';
  const update = () => {
    const query = input.value.trim().toLowerCase();
    let visible = 0;
    items.forEach(item => {
      const matches = (selected === 'All' || item.dataset.type === selected) && item.dataset.search.includes(query);
      item.hidden = !matches;
      if (matches) visible++;
    });
    const noun = buttons.length ? (visible === 1 ? 'work' : 'works') : (visible === 1 ? 'post' : 'posts');
    count.textContent = `${visible} ${noun}${query ? ` matching “${input.value.trim()}”` : ''}`;
    empty.hidden = visible !== 0;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selected)));
  };
  input.addEventListener('input', update);
  buttons.forEach(button => button.addEventListener('click', () => { selected = button.dataset.filter; update(); }));
  catalogue.querySelector('[data-reset]')?.addEventListener('click', () => { input.value = ''; selected = 'All'; update(); input.focus(); });
});

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('is-open');
}
menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(expanded));
  menu.setAttribute('aria-label', expanded ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('is-open', expanded);
});
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
document.addEventListener('click', event => { if (!event.target.closest('.header-inner')) closeMenu(); });
window.matchMedia('(min-width: 701px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

document.querySelectorAll('[data-citation]').forEach(button => button.addEventListener('click', async () => {
  const original = button.textContent;
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(button.dataset.citation);
    button.textContent = 'Citation copied';
    status.textContent = 'Citation copied to clipboard.';
  } catch {
    // A selectable text fallback also works on insecure local HTTP previews.
    let text = button.parentElement.querySelector('.citation-fallback');
    if (!text) {
      text = document.createElement('textarea');
      text.className = 'citation-fallback';
      text.setAttribute('aria-label', 'Citation text: select and copy');
      text.readOnly = true;
      text.value = button.dataset.citation;
      button.parentElement.append(text);
    }
    text.focus();
    text.select();
    status.textContent = 'Citation selected. Copy the selected text.';
  }
  setTimeout(() => { button.textContent = original; }, 2500);
}));
