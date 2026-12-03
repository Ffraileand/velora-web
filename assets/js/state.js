// Visit-only memory (sessionStorage): chosen home path and campaign source.
// Nothing is sent anywhere; storage may be unavailable, so every call is guarded.
const get = k => { try { return sessionStorage.getItem(k); } catch { return null; } };
const set = (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* unavailable */ } };

export const getPath = () => get('velora-path');            // 'individual' | 'business' | null
export const setPath = v => set('velora-path', v);

// Keeps utm_* parameters from a campaign link such as
// #es-inicio?utm_source=marquesina&utm_campaign=haizea_lanzamiento&utm_content=bilbao
export function captureUtm(query) {
  const utm = {};
  for (const [k, v] of query) if (k.startsWith('utm_')) utm[k] = v.slice(0, 60);
  if (Object.keys(utm).length) set('velora-utm', JSON.stringify(utm));
}
export function getUtm() {
  try { return JSON.parse(get('velora-utm') || '{}'); } catch { return {}; }
}
// City from the QR code (utm_content), formatted like the form options.
export function campaignCity() {
  const c = (getUtm().utm_content || '').toLowerCase();
  return ['bilbao', 'madrid', 'zaragoza'].includes(c) ? c[0].toUpperCase() + c.slice(1) : '';
}
