import { esc, asset } from './ui.js';

// Product images (concept renders, WebP). Name = file suffix in assets/img/product/.
const FILES = {
  side: ['haizea-render-lateral.webp', 1024, 768],
  bateria: ['haizea-detalle-bateria.webp', 640, 480],
  manillar: ['haizea-detalle-manillar.webp', 640, 480],
  transmision: ['haizea-detalle-transmision.webp', 640, 480],
  'buje-trasero': ['haizea-detalle-buje-trasero.webp', 640, 480],
  portabultos: ['haizea-detalle-portabultos.webp', 640, 480],
  'freno-delantero': ['haizea-detalle-freno-delantero.webp', 640, 480]
};

export function productImg(name, t, { eager = false, cls = '' } = {}) {
  const [file, w, h] = FILES[name];
  const load = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<img class="${cls}" src="${asset(`img/product/${file}`)}" alt="${esc(t.media[name])}" width="${w}" height="${h}" ${load} decoding="async">`;
}

export function productFigure(name, t, opts = {}) {
  return `<figure class="render ${opts.figCls || ''}">${productImg(name, t, opts)}<figcaption>${esc(t.media.caption)}</figcaption></figure>`;
}
