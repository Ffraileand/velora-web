import { esc, asset } from './ui.js?v=20261203c';

// Product images (concept renders, WebP). Name = file suffix in assets/img/product/.
const FILES = {
  side: ['haizea-render-lateral.webp', 1024, 768],
  bateria: ['haizea-detalle-bateria.webp', 640, 480],
  manillar: ['haizea-detalle-manillar.webp', 640, 480],
  transmision: ['haizea-detalle-transmision.webp', 640, 480],
  'buje-trasero': ['haizea-detalle-buje-trasero.webp', 640, 480],
  portabultos: ['haizea-detalle-portabultos.webp', 640, 480],
  'freno-delantero': ['haizea-detalle-freno-delantero.webp', 640, 480],
  montana: ['bici-montana.webp', 640, 640],
  urbana: ['bici-urbana.webp', 640, 640]
};

// Main image of each e-bike model. Models without a render yet show a labelled placeholder.
const MODEL_IMG = { haizea: 'side' };

export function productImg(name, t, { eager = false, cls = '' } = {}) {
  const [file, w, h] = FILES[name];
  const load = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<img class="${cls}" src="${asset(`img/product/${file}`)}" alt="${esc(t.media[name])}" width="${w}" height="${h}" ${load} decoding="async">`;
}

export function productFigure(name, t, opts = {}) {
  return `<figure class="render ${opts.figCls || ''}">${productImg(name, t, opts)}<figcaption>${esc(t.media.caption)}</figcaption></figure>`;
}

export function modelFigure(model, t, opts = {}) {
  if (MODEL_IMG[model]) return productFigure(MODEL_IMG[model], t, opts);
  const m = t.models[model];
  return `<figure class="render pending ${opts.figCls || ''}">
    <div class="pending-art" role="img" aria-label="${esc(t.media.pendingAlt.replace('{name}', m.name))}">
      <span class="pending-plus" aria-hidden="true"></span><span class="pending-name">${esc(m.name)}</span><span class="pending-kind">${esc(m.kind)}</span>
    </div>
    <figcaption>${esc(t.media.pending)}</figcaption></figure>`;
}
