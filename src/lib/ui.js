export const $ = (id) => document.getElementById(id);
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const when = (d) => new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
export const sign = (n) => (n > 0 ? '+' : '') + n;
export const nice = (m) => (/duplicate key/.test(m) ? 'This team has already completed that quest.' : /foreign key/.test(m) ? 'This is still in use, so it cannot be deleted.' : m.charAt(0).toUpperCase() + m.slice(1));
export const flash = (t, ok) => { const m = $('msg'); m.textContent = t; m.className = ok ? 'ok' : 'err'; };
export function tabs(nav) {
  const buttons = [...nav.querySelectorAll('button')];
  buttons.forEach((b) => b.setAttribute('aria-pressed', b.classList.contains('on')));
  nav.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-t]');
    if (!b) return;
    buttons.forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    document.querySelectorAll('.tab').forEach((s) => (s.hidden = s.id !== b.dataset.t));
  });
}

// Credits as slot-machine reels: when the number goes up, each digit spins and settles, the border flashes gold and a "+N" floats up.
const REEL = Array.from({ length: 30 }, (_, i) => i % 10).join('\n');
export function slot(el, value, prev = el.dataset.v == null ? null : +el.dataset.v) {
  const text = String(value), old = prev == null ? '' : String(prev);
  if (el.dataset.v === text && el.firstChild) return;
  const spin = prev != null && value > prev && !matchMedia('(prefers-reduced-motion:reduce)').matches;
  el.dataset.v = text;
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', text);
  el.innerHTML = [...text].map((d, i) => {
    const o = old[old.length - text.length + i];
    const from = spin && o >= '0' && o <= '9' ? +o : +d;
    return `<span class="reel" aria-hidden="true"><span class="strip" data-to="${(spin ? 20 : 0) + +d}" style="transform:translateY(-${spin ? (o >= '0' && o <= '9' ? +o : 0) : +d}em)">${REEL}</span></span>`;
  }).join('');
  if (!spin) return;
  const strips = [...el.querySelectorAll('.strip')];
  requestAnimationFrame(() => requestAnimationFrame(() => strips.forEach((s, i) => {
    s.style.transition = `transform ${(0.9 + i * 0.22).toFixed(2)}s cubic-bezier(.12,.8,.2,1.04)`;
    s.style.transform = `translateY(-${s.dataset.to}em)`;
  })));
  const box = el.closest('.cr, .credits');
  if (box) {
    box.classList.remove('win'); void box.offsetWidth; box.classList.add('win');
    setTimeout(() => box.classList.remove('win'), 2000);
    const g = document.createElement('span');
    g.className = 'gain';
    g.textContent = '+' + (value - prev);
    box.appendChild(g);
    setTimeout(() => g.remove(), 1500);
  }
}

// Store view: search, sort and "only what I can afford". In-stock items always come before sold-out ones.
export function shop(list, { q = '', sort = 'az', afford = false, bal = 0 } = {}) {
  const t = q.trim().toLowerCase();
  const cmp = { lo: (a, b) => a.price - b.price, hi: (a, b) => b.price - a.price, az: (a, b) => a.name.localeCompare(b.name) }[sort] ?? ((a, b) => a.name.localeCompare(b.name));
  return list
    .filter((c) => (!t || `${c.name} ${c.description ?? ''}`.toLowerCase().includes(t)) && (!afford || c.price <= bal))
    .sort((a, b) => (b.stock > 0) - (a.stock > 0) || cmp(a, b));
}
