import { href } from '../router.js?v=20261203c';
import { esc, eyebrow, btn } from './ui.js?v=20261203c';

// Starting values are team assumptions and are labelled as such on the page.
const FIELDS = [
  { id: 'km', min: 2, max: 60, step: 1, value: 14 },
  { id: 'days', min: 1, max: 23, step: 1, value: 18 },
  { id: 'fuel', min: 1, max: 2.5, step: 0.01, value: 1.8 },
  { id: 'cons', min: 3, max: 12, step: 0.1, value: 6 },
  { id: 'park', min: 0, max: 30, step: 0.5, value: 0 }
];
const FREE = 74.9;
const HAIZEA_CARE = 2099 / 36 + 29.9; // 88.21 €/month

export function calculatorHTML(t, lang) {
  const c = t.calc;
  return `
<section class="section paper" aria-labelledby="calc-title">
  <div class="wrap split top">
    <div class="reveal" style="display:grid;gap:18px">
      ${eyebrow(c.eyebrow)}
      <h2 id="calc-title">${esc(c.title)}</h2>
      <p class="lead">${esc(c.lead)}</p>
      <form class="calc" id="calc" novalidate>
        ${FIELDS.map(f => `
        <div class="calc-row">
          <label for="calc-${f.id}">${esc(c.fields[f.id])} <span class="assume">${esc(c.assumption)}: ${fmtNum(f.value, lang)}</span></label>
          <div class="calc-ctrl">
            <input type="range" id="calc-${f.id}" min="${f.min}" max="${f.max}" step="${f.step}" value="${f.value}" aria-describedby="calc-${f.id}-n">
            <input type="number" id="calc-${f.id}-n" min="${f.min}" max="${f.max}" step="${f.step}" value="${f.value}" aria-label="${esc(c.fields[f.id])}">
          </div>
        </div>`).join('')}
      </form>
    </div>
    <div class="reveal calc-out" aria-live="polite">
      <div class="calc-bars">
        <div class="calc-bar" data-k="car"><span class="lbl">${esc(c.car)}</span><span class="track"><span class="fill"></span></span><strong class="val"></strong></div>
        <div class="calc-bar" data-k="free"><span class="lbl">${esc(c.free)} <small>(${esc(c.soon)})</small></span><span class="track"><span class="fill"></span></span><strong class="val"></strong></div>
        <div class="calc-bar" data-k="haizea"><span class="lbl">${esc(c.haizea)}</span><span class="track"><span class="fill"></span></span><strong class="val"></strong></div>
      </div>
      <details class="formulas" open><summary>${esc(c.formulasTitle)}</summary>
        <ul>${c.formulas.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
        <p class="car-detail"></p>
      </details>
      <p class="footnote">${esc(c.note)}</p>
      <div>${btn(c.cta, href('contact', lang, 'tipo=prueba'), 'btn-forest')}</div>
    </div>
  </div>
</section>`;
}

const fmtNum = (n, lang) => new Intl.NumberFormat(lang === 'es' ? 'es-ES' : 'en-GB', { maximumFractionDigits: 2 }).format(n);
const fmtEur = (n, lang) => new Intl.NumberFormat(lang === 'es' ? 'es-ES' : 'en-GB', { style: 'currency', currency: 'EUR' }).format(n);

export function mountCalculator(root, t, lang) {
  const form = root.querySelector('#calc');
  if (!form) return;
  const val = id => {
    const n = parseFloat(form.querySelector(`#calc-${id}`).value);
    return Number.isFinite(n) ? n : 0;
  };
  const update = () => {
    const km = val('km'), days = val('days'), fuel = val('fuel'), cons = val('cons'), park = val('park');
    const car = km * days * cons / 100 * fuel + park * days;
    const vals = { car, free: FREE, haizea: HAIZEA_CARE };
    const max = Math.max(car, FREE, HAIZEA_CARE) || 1;
    root.querySelectorAll('.calc-bar').forEach(b => {
      const v = vals[b.dataset.k];
      b.querySelector('.fill').style.width = `${Math.max(2, v / max * 100)}%`;
      b.querySelector('.val').textContent = `${fmtEur(v, lang)}${t.calc.perMonth}`;
    });
    root.querySelector('.car-detail').textContent =
      `${fmtNum(km, lang)} × ${fmtNum(days, lang)} × ${fmtNum(cons, lang)} ÷ 100 × ${fmtEur(fuel, lang)} + ${fmtEur(park, lang)} × ${fmtNum(days, lang)} = ${fmtEur(car, lang)}`;
  };
  FIELDS.forEach(f => {
    const r = form.querySelector(`#calc-${f.id}`), n = form.querySelector(`#calc-${f.id}-n`);
    r.addEventListener('input', () => { n.value = r.value; update(); });
    n.addEventListener('input', () => {
      const v = Math.min(f.max, Math.max(f.min, parseFloat(n.value)));
      if (Number.isFinite(v)) r.value = v;
      update();
    });
  });
  update();
}
