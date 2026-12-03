import { esc, pageHead } from '../components/ui.js?v=20261203c';
export default function privacy(t) {
  const p = t.privacy;
  return `${pageHead({ eyebrow: p.eyebrow, title: p.title, lead: p.lead })}
<section class="section"><div class="wrap prose">${p.blocks.map(([h, b]) => `<h2>${esc(h)}</h2><p>${esc(b)}</p>`).join('')}</div></section>`;
}
