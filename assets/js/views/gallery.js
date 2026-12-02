import { esc, asset, pageHead } from '../components/ui.js';
import { bikeSVG } from '../art/bike.js';

// Gallery items. Bicycle images are provisional illustrations.
function items(t, lang) {
  const g = t.gallery.items;
  const bike = (view, scheme = 'light') => ({ svg: bikeSVG({ scheme, view, label: t.common.provAlt }), prov: true });
  return [
    { cat: 'bike', size: 'wide', label: g.side, ...bike('full') },
    { cat: 'bike', size: '', dark: true, label: g.sideDark, ...bike('full', 'dark') },
    { cat: 'detail', label: g.hub, ...bike('hub') },
    { cat: 'detail', label: g.battery, ...bike('battery') },
    { cat: 'detail', label: g.drivetrain, ...bike('drivetrain') },
    { cat: 'detail', label: g.cockpit, ...bike('cockpit') },
    { cat: 'detail', label: g.rack, ...bike('rack') },
    { cat: 'campaign', size: 'tall', label: g.poster, img: asset(`img/campaign/marquesina-haizea-${lang}.jpg`), w: 900, h: 1329, alt: g.poster },
    { cat: 'campaign', size: 'tall', label: g.street, img: asset(`img/campaign/marquesina-instalada-${lang}.jpg`), w: 996, h: 1548, alt: t.home.streetAlt },
    { cat: 'brand', dark: true, contain: true, label: g.wordmark, img: asset('img/brand/velora-wordmark.svg'), w: 580, h: 112, alt: 'Velora+' },
    { cat: 'brand', contain: true, label: g.icon, img: asset('img/brand/velora-icon.svg'), w: 142, h: 142, alt: 'Velora+' },
    { cat: 'brand', dark: true, contain: true, label: g.app, img: asset('img/brand/velora-app-icon.svg'), w: 150, h: 150, alt: 'Velora+' }
  ];
}

export default function gallery(t, lang) {
  const g = t.gallery;
  const list = items(t, lang);
  const media = it => it.svg || `<img src="${it.img}" alt="${esc(it.alt)}" width="${it.w}" height="${it.h}" loading="lazy" decoding="async">`;
  return `
${pageHead({ eyebrow: g.eyebrow, title: g.title, lead: g.lead })}
<section class="section">
  <div class="wrap">
    <div class="filters" role="group" aria-label="${esc(g.eyebrow)}">
      ${Object.entries(g.filters).map(([k, v], i) => `<button type="button" data-filter="${k}" aria-pressed="${i === 0}">${esc(v)}</button>`).join('')}
    </div>
    <div class="gallery">
      ${list.map((it, i) => `
      <figure class="tile ${it.size || ''}${it.dark ? ' dark-bg' : ''}${it.contain ? ' contain' : ''}" data-cat="${it.cat}">
        <button type="button" data-index="${i}" aria-label="${esc(it.label)}">${media(it)}</button>
        <figcaption><span>${esc(it.label)}</span>${it.prov ? `<span class="prov">${esc(t.common.prov)}</span>` : ''}</figcaption>
      </figure>`).join('')}
    </div>
  </div>
</section>
<dialog class="lightbox" aria-label="${esc(g.eyebrow)}">
  <div class="frame"></div>
  <div class="bar2"><span class="cap"></span>
    <div class="ctrls">
      <button type="button" class="icon-btn" data-step="-1" aria-label="${esc(t.common.prev)}">←</button>
      <button type="button" class="icon-btn" data-step="1" aria-label="${esc(t.common.next)}">→</button>
      <button type="button" class="icon-btn" data-close aria-label="${esc(t.common.close)}">✕</button>
    </div>
  </div>
</dialog>`;
}

export function mount(root) {
  const tiles = [...root.querySelectorAll('.tile')];
  const dlg = root.querySelector('.lightbox');
  const frame = dlg.querySelector('.frame');
  const cap = dlg.querySelector('.cap');
  let current = 0;

  root.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
    root.querySelectorAll('[data-filter]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const f = b.dataset.filter;
    tiles.forEach(tl => { tl.hidden = f !== 'all' && tl.dataset.cat !== f; });
  }));

  const visible = () => tiles.filter(tl => !tl.hidden);
  const show = tile => {
    current = visible().indexOf(tile);
    const btnEl = tile.querySelector('button');
    frame.innerHTML = btnEl.innerHTML;
    frame.classList.toggle('dark-bg', tile.classList.contains('dark-bg'));
    cap.textContent = [...tile.querySelectorAll('figcaption span')].map(s => s.textContent).join(' · ');
  };
  tiles.forEach(tl => tl.querySelector('button').addEventListener('click', () => {
    show(tl);
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }));
  const step = d => { const v = visible(); show(v[(current + d + v.length) % v.length]); };
  dlg.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => step(+b.dataset.step)));
  dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
}
