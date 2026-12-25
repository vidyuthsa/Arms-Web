export const $ = (id) => document.getElementById(id);
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const when = (d) => new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
export const sign = (n) => (n > 0 ? '+' : '') + n;
export const nice = (m) => (/duplicate key/.test(m) ? 'This team has already completed that quest.' : m.charAt(0).toUpperCase() + m.slice(1));
export const flash = (t, ok) => { const m = $('msg'); m.textContent = t; m.className = ok ? 'ok' : 'err'; };
export function tabs(nav) {
  nav.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-t]');
    if (!b) return;
    nav.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
    document.querySelectorAll('.tab').forEach((s) => (s.hidden = s.id !== b.dataset.t));
  });
}
