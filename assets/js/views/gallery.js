import { esc, asset, pageHead } from '../components/ui.js?v=20261203e';
import { productImg, captionFor } from '../components/media.js?v=20261203e';

// Gallery items. Bicycle images are concept renders (WebP).
function items(t, lang) {
  const g = t.gallery.items;
  const img = (name, cat, size = '') => ({ cat, size, label: name === 'side' ? g.side : g[name], html: productImg(name, t), caption: captionFor(name, t) });
  return [
    img('side', 'ebike', 'wide'), img('bare', 'ebike'), img('tximista', 'ebike'), img('oinaztu', 'ebike'),
    img('bidea', 'bike'), img('egunero', 'bike'), img('errepide', 'bike'), img('mendi', 'bike'),
    img('urbana', 'bike'), img('montana', 'bike'),
    img('bateria', 'detail'), img('manillar', 'detail'), img('transmision', 'detail'),
    img('buje-trasero', 'detail'), img('portabultos', 'detail'), img('freno-delantero', 'detail'),
    { cat: 'campaign', size: 'tall', label: g.poster, img: asset(`img/campaign/marquesina-haizea-${lang}.jpg`), w: 900, h: 1329, alt: g.poster },
    { cat: 'campaign', size: 'tall', label: g.street, img: asset(`img/campaign/marquesina-instalada-${lang}.jpg`), w: 996, h: 1548, alt: t.home.streetAlt }
  ];
}

export default function gallery(t, lang) {
  const g = t.gallery;
  const list = items(t, lang);
  const media = it => it.html || `<img src="${it.img}" alt="${esc(it.alt)}" width="${it.w}" height="${it.h}" loading="lazy" decoding="async">`;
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
        <figcaption><span>${esc(it.label)}</span>${it.caption ? `<span class="prov">${esc(it.caption)}</span>` : ''}</figcaption>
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
