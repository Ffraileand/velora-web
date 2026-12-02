// Small reusable UI builders that return HTML strings.
export const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const pad = n => String(n).padStart(2, '0');

export const eyebrow = (text, n) =>
  `<span class="eyebrow">${n ? `<span class="num">${pad(n)}</span><span aria-hidden="true">·</span>` : ''}${esc(text)}</span>`;

export const head = ({ eb, n, title, lead, center = false, level = 2 }) => `
  <div class="head${center ? ' center' : ''} reveal">
    ${eb ? eyebrow(eb, n) : ''}
    <h${level}>${esc(title)}</h${level}>
    ${lead ? `<p>${esc(lead)}</p>` : ''}
  </div>`;

export const btn = (label, to, variant = '', extra = '') =>
  `<a class="btn ${variant}" href="${to}" ${extra}>${esc(label)} <span class="arrow" aria-hidden="true">→</span></a>`;

export const ticks = items => `<ul class="ticks">${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;

export const provTag = text => `<span class="prov-tag">${esc(text)}</span>`;

export const pageHead = ({ eyebrow: eb, title, lead }) => `
  <section class="page-head">
    <div class="wrap">
      ${eyebrow(eb)}
      <h1 tabindex="-1">${esc(title)}</h1>
      ${lead ? `<p>${esc(lead)}</p>` : ''}
    </div>
  </section>`;

// Resolve a file inside /assets regardless of where the site is hosted (e.g. /velora-web/).
export const asset = path => new URL(`../../${path}`, import.meta.url).href;
