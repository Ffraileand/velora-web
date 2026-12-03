import { esc, pageHead } from '../components/ui.js?v=20261203c';
import { formHTML, bindForm } from '../components/forms.js?v=20261203c';

const TYPES = ['test', 'biz', 'info'];
// Query values accepted in the URL: ?tipo=prueba|empresas|info (or test|biz|info).
const ALIAS = { prueba: 'test', empresas: 'biz', informacion: 'info', test: 'test', biz: 'biz', info: 'info' };

export default function contact(t, lang, route) {
  const c = t.contact;
  const active = ALIAS[route.query.get('tipo')] || 'test';
  return `
${pageHead({ eyebrow: c.eyebrow, title: c.title, lead: c.lead })}
<section class="section">
  <div class="wrap split top contact-split">
    <div>
      <div class="tabs" role="tablist" aria-label="${esc(c.eyebrow)}">
        ${TYPES.map(k => `<button type="button" role="tab" id="tab-${k}" aria-controls="panel-${k}" aria-selected="${k === active}" tabindex="${k === active ? 0 : -1}">${esc(c.tabs[k])}</button>`).join('')}
      </div>
      ${TYPES.map(k => `<div role="tabpanel" id="panel-${k}" aria-labelledby="tab-${k}"${k === active ? '' : ' hidden'}>${formHTML(k, t, lang, { model: route.query.get('modelo') || '' })}</div>`).join('')}
    </div>
    <aside class="reveal" style="display:grid;gap:18px">
      <h2 style="font-size:var(--fs-h3)">${esc(c.after[0])}</h2>
      <ol class="steps">${c.after[1].map(([ti, p]) => `<li><div><h3>${esc(ti)}</h3><p>${esc(p)}</p></div></li>`).join('')}</ol>
    </aside>
  </div>
</section>`;
}

export function mount(root, t) {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const select = tab => {
    tabs.forEach(x => {
      const on = x === tab;
      x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
      root.querySelector(`#${x.getAttribute('aria-controls')}`).hidden = !on;
    });
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; select(n); n.focus(); }
    });
  });
  root.querySelectorAll('form').forEach(f => bindForm(f, t));
}
