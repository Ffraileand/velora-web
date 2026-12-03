import { href } from '../router.js?v=20261203c';
import { esc, eyebrow, btn } from './ui.js?v=20261203c';

// "Which Velora is right for me?" — answers stay in the page; nothing is stored.
export function quizHTML(t) {
  const q = t.quiz;
  return `
<section class="section paper" aria-labelledby="quiz-title">
  <div class="wrap split top">
    <div class="reveal" style="display:grid;gap:18px">
      ${eyebrow(q.eyebrow)}
      <h2 id="quiz-title">${esc(q.title)}</h2>
      <form class="quiz" id="quiz">
        ${q.questions.map((qu, i) => `
        <fieldset>
          <legend><span class="qn">${i + 1}</span>${esc(qu.t)}</legend>
          <div class="opts">${qu.o.map(([v, l]) => `<label class="opt"><input type="radio" name="${qu.id}" value="${v}"><span>${esc(l)}</span></label>`).join('')}</div>
        </fieldset>`).join('')}
      </form>
    </div>
    <div class="quiz-result reveal" aria-live="polite"><p class="lead">${esc(q.pending)}</p></div>
  </div>
</section>`;
}

export function mountQuiz(root, t, lang) {
  const form = root.querySelector('#quiz');
  if (!form) return;
  const out = root.querySelector('.quiz-result');
  const q = t.quiz;
  form.addEventListener('change', () => {
    const a = Object.fromEntries(new FormData(form).entries());
    if (!a.commute || !a.own || !a.train) { out.innerHTML = `<p class="lead">${esc(q.pending)}</p>`; return; }
    const bike = a.train === 'yes' ? 'Tximista' : 'Haizea';
    const price = a.own === 'own' ? q.price.own[bike] : q.price[a.own];
    const reasons = [q.reasons.commute[a.commute], q.reasons.bike[bike], q.reasons.service[a.own]];
    out.innerHTML = `
      <article class="card featured result-card">
        <span class="badge">${esc(q.resultEyebrow)}</span>
        <h3>${esc(bike)} + ${esc(q.services[a.own])}</h3>
        <p class="price">${esc(price)}</p>
        <ul class="ticks">${reasons.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        <p class="foot">${btn(q.cta, href('contact', lang, `tipo=prueba&modelo=${bike}`))}</p>
      </article>`;
  });
}
