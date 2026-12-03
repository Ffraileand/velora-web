import { CONFIG } from '../config.js?v=20261203e';
import { href } from '../router.js?v=20261203e';
import { esc } from './ui.js?v=20261203e';
import { campaignCity } from '../state.js?v=20261203e';

const fld = (id, label, control, { full = false, opt = false, f }) => `
  <div class="fld${full ? ' full' : ''}">
    <label for="${id}">${esc(label)}${opt ? ` <span class="opt">${esc(f.optional)}</span>` : ''}</label>
    ${control}
    <span class="err" id="${id}-err" aria-live="polite"></span>
  </div>`;

const select = (id, name, opts, f, required = true, chosen = '') =>
  `<select id="${id}" name="${name}"${required ? ' required' : ''} aria-describedby="${id}-err"><option value="">${esc(f.choose)}</option>${opts.map(o => `<option${o === chosen ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;

// In-page confirmation: nothing is sent or stored (academic demo).
export function confirmHTML(t) {
  const c = t.confirm, steps = t.contact.after[1];
  return `<div class="confirm" tabindex="-1"><p class="confirm-title">${esc(c.title)}</p><p>${esc(c.lead)}</p>
    <ol class="steps">${steps.map(([ti, p]) => `<li><div><h3>${esc(ti)}</h3><p>${esc(p)}</p></div></li>`).join('')}</ol></div>`;
}

export function formHTML(type, t, lang, prefill = {}) {
  const f = t.forms; const p = `${type}-`;
  const city = campaignCity();
  const input = (n, kind, ac, req = true) => `<input id="${p}${n}" name="${n}" type="${kind}"${ac ? ` autocomplete="${ac}"` : ''}${req ? ' required' : ''} aria-describedby="${p}${n}-err">`;
  let h = `<form class="form" id="form-${type}" novalidate data-type="${type}">`;
  h += fld(`${p}name`, f.name, input('name', 'text', 'name'), { f });
  h += fld(`${p}email`, f.email, input('email', 'email', 'email'), { f });
  if (type === 'test') {
    h += fld(`${p}city`, f.city, select(`${p}city`, 'city', ['Bilbao', 'Madrid', 'Zaragoza', f.cityOther], f, true, city), { f });
    h += fld(`${p}model`, f.model, select(`${p}model`, 'model', ['Haizea', 'Bare', 'Tximista', 'Oinaztu'], f, true, prefill.model || ''), { f });
    h += fld(`${p}phone`, f.phone, input('phone', 'tel', 'tel', false), { f, opt: true });
  }
  if (type === 'biz') {
    h += fld(`${p}company`, f.company, input('company', 'text', 'organization'), { f });
    h += fld(`${p}city`, f.city, select(`${p}city`, 'city', ['Bilbao', 'Madrid', 'Zaragoza', f.cityOther], f, true, city), { f });
    h += fld(`${p}staff`, f.staff, select(`${p}staff`, 'staff', f.staffOpts, f), { f });
    h += fld(`${p}phone`, f.phone, input('phone', 'tel', 'tel', false), { f, opt: true });
  }
  const msgReq = type === 'info';
  h += fld(`${p}message`, f.message, `<textarea id="${p}message" name="message"${msgReq ? ' required' : ''} aria-describedby="${p}message-err"></textarea>`, { f, full: true, opt: !msgReq });
  h += `<div class="fld full"><label class="chk" for="${p}privacy"><input type="checkbox" id="${p}privacy" name="privacy" required aria-describedby="${p}privacy-err"><span>${esc(f.privacy)} <a href="${href('privacy', lang)}">${esc(f.privacyLink)}</a>.</span></label><span class="err" id="${p}privacy-err" aria-live="polite"></span></div>`;
  h += `<div class="full"><button class="btn btn-forest" type="submit">${esc(f.send)} <span class="arrow" aria-hidden="true">→</span></button></div>`;
  h += `<div class="form-status" role="status" hidden></div></form>`;
  return h;
}

export function bindForm(form, t) {
  const f = t.forms;
  const status = form.querySelector('.form-status');
  const check = el => {
    let msg = '';
    if (el.type === 'checkbox') { if (el.required && !el.checked) msg = f.errors.privacy; }
    else if (el.required && !el.value.trim()) msg = f.errors.required;
    else if (el.type === 'email' && el.value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())) msg = f.errors.email;
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    const err = form.querySelector(`#${el.id}-err`); if (err) err.textContent = msg;
    return !msg;
  };
  const fields = [...form.querySelectorAll('input, select, textarea')];
  fields.forEach(el => el.addEventListener('blur', () => { if (el.getAttribute('aria-invalid') !== null) check(el); }));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = fields.filter(el => !check(el));
    if (bad.length) { bad[0].focus(); return; }
    const data = Object.fromEntries(new FormData(form).entries());
    data.form = form.dataset.type;
    const submit = form.querySelector('[type="submit"]');
    const show = (cls, text) => { status.hidden = false; status.className = `form-status ${cls}`; status.textContent = text; };
    if (!CONFIG.formEndpoint) {
      status.hidden = false; status.className = 'form-status ok'; status.innerHTML = confirmHTML(t);
      form.reset(); fields.forEach(el => el.removeAttribute('aria-invalid'));
      status.querySelector('[tabindex]').focus();
      return;
    }
    submit.disabled = true; submit.firstChild.textContent = `${f.sending} `;
    try {
      const res = await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(res.status);
      form.reset(); fields.forEach(el => el.removeAttribute('aria-invalid'));
      show('ok', f.ok);
    } catch { show('bad', f.fail); }
    finally { submit.disabled = false; submit.firstChild.textContent = `${f.send} `; }
  });
}
