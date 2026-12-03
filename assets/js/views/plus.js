import { href } from '../router.js?v=20261203e';
import { esc, head, btn, ticks, pageHead } from '../components/ui.js?v=20261203e';
import { quizHTML, mountQuiz } from '../components/quiz.js?v=20261203e';
import { confirmHTML } from '../components/forms.js?v=20261203e';

const CITIES = ['Bilbao', 'Madrid', 'Zaragoza'];

function waitlist(t) {
  const w = t.waitlist, f = t.forms;
  return `
  <form class="waitlist" novalidate>
    <p class="wl-title">${esc(w.title)}</p>
    <p class="muted">${esc(w.lead)}</p>
    <div class="fld"><label for="wl-email">${esc(f.email)}</label><input id="wl-email" name="email" type="email" autocomplete="email" required aria-describedby="wl-email-err"><span class="err" id="wl-email-err" aria-live="polite"></span></div>
    <div class="fld"><label for="wl-city">${esc(f.city)}</label><select id="wl-city" name="city" required aria-describedby="wl-city-err"><option value="">${esc(f.choose)}</option>${[...CITIES, f.cityOther].map(c => `<option>${esc(c)}</option>`).join('')}</select><span class="err" id="wl-city-err" aria-live="polite"></span></div>
    <button class="btn" type="submit">${esc(w.send)} <span class="arrow" aria-hidden="true">→</span></button>
    <div class="wl-status" hidden></div>
  </form>`;
}

export default function plus(t, lang) {
  const h = t.plus, fq = t.faq;
  return `
${pageHead({ eyebrow: h.eyebrow, title: h.title, lead: h.lead })}
<section class="section">
  <div class="wrap">
    <div class="grid grid-3">
      ${h.plans.map(p => `
      <article class="card reveal${p.featured ? ' featured' : ''}" id="plan-${p.id}">
        <span class="badge">${esc(p.badge)}</span>
        <h2 style="font-size:var(--fs-h3)">${esc(p.title)}</h2>
        <p class="price">${esc(p.price)}<small>${esc(p.small)}</small></p>
        <p class="muted" style="font-size:.95rem">${esc(p.extra)}</p>
        ${ticks(p.ticks)}
        ${p.id === 'free' ? waitlist(t) : ''}
      </article>`).join('')}
    </div>
    <p class="note reveal" style="margin-top:24px">${esc(h.upgrades)}</p>
  </div>
</section>
${quizHTML(t)}
<section class="section dark">
  <div class="wrap split top">
    ${head({ eb: h.stepsEyebrow, n: 1, title: h.stepsTitle })}
    <ol class="steps reveal">${h.steps.map(([ti, p]) => `<li><div><h3>${esc(ti)}</h3><p>${esc(p)}</p></div></li>`).join('')}</ol>
  </div>
</section>
<section class="section sand">
  <div class="wrap split">
    ${head({ eb: h.bizEyebrow, n: 2, title: h.bizTitle, lead: h.bizLead })}
    <div class="reveal btn-row">${btn(h.bizCta, href('contact', lang, 'tipo=empresas'), 'btn-forest')}${btn(t.nav.business, href('business', lang), 'btn-outline')}</div>
  </div>
</section>
<section class="section" aria-labelledby="faq-title">
  <div class="wrap">
    ${head({ eb: fq.eyebrow, n: 3, title: fq.title }).replace('<h2>', '<h2 id="faq-title">')}
    <div class="grid grid-3 faq-groups">
      ${fq.groups.map(([g, items]) => `<div class="faq reveal"><h3 class="faq-group">${esc(g)}</h3>${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`).join('')}
    </div>
  </div>
</section>`;
}

// FAQPage structured data built from the same questions shown on the page.
export function faqJsonLd(t) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: t.faq.groups.flatMap(([, items]) => items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })))
  };
}

export function mount(root, t, lang) {
  mountQuiz(root, t, lang);
  const form = root.querySelector('.waitlist');
  if (!form) return;
  const f = t.forms;
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('input, select').forEach(el => {
      let msg = '';
      if (!el.value.trim()) msg = f.errors.required;
      else if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())) msg = f.errors.email;
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      form.querySelector(`#${el.id}-err`).textContent = msg;
      if (msg && ok) { el.focus(); ok = false; }
    });
    if (!ok) return;
    const st = form.querySelector('.wl-status');
    st.innerHTML = confirmHTML(t); st.hidden = false;
    form.reset();
    st.querySelector('[tabindex]')?.focus();
  });
}
