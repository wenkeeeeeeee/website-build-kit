// Form controls in the site's own design, never the browser's.
// Native <select>, <input type="date"> and <input list> stay in the form (hidden) so FormData, form.elements,
// .value and the existing 'input'/'change' listeners keep working; a styled button + popover drives them.
// Popovers hang from <body> and read their look from CSS variables set by each variant:
//   --uc-pop-bg --uc-pop-fg --uc-pop-line --uc-pop-radius --uc-pop-shadow --uc-hi-bg --uc-hi-fg
//   --uc-sel-bg --uc-sel-fg --uc-muted --uc-head-font
// Triggers carry .uc-trigger (plus .uc-date for dates); style them next to the variant's own select rules.
// A date input may set data-placeholder and data-note (a line under the calendar). Labels are in Malay by default.

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const fire = (el) => { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
const chevron = '<svg class="uc-chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const calIcon = '<svg class="uc-cal" viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="4" width="15" height="13.5" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M2.5 8.5h15M6.5 2v4M13.5 2v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="10" cy="12.8" r="1.6" fill="currentColor"/></svg>';
let uid = 0;

const css = `
.uc-wrap{display:contents}
.uc-native{position:absolute!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important;clip-path:inset(50%)!important;margin:0!important;padding:0!important;border:0!important}
.uc-trigger{display:inline-flex;align-items:center;justify-content:space-between;gap:12px;text-align:left;cursor:pointer;-webkit-appearance:none;appearance:none}
.uc-trigger .uc-text{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.uc-trigger .uc-text.is-empty{opacity:.55}
.uc-chev,.uc-cal{width:16px;height:16px;flex:none;transition:transform .3s cubic-bezier(.22,1,.36,1)}
.uc-cal{width:18px;height:18px}
.uc-trigger[aria-expanded="true"] .uc-chev{transform:rotate(180deg)}
.uc-pop{position:absolute;z-index:2147483000;min-width:200px;color:var(--uc-pop-fg,#111);background:var(--uc-pop-bg,#fff);border:var(--uc-pop-border,1.5px solid var(--uc-pop-line,rgba(0,0,0,.12)));border-radius:var(--uc-pop-radius,18px);box-shadow:var(--uc-pop-shadow,0 18px 50px rgba(0,0,0,.18));padding:6px;transform-origin:top center;animation:uc-in .22s cubic-bezier(.22,1,.36,1)}
.uc-pop.is-up{transform-origin:bottom center}
@keyframes uc-in{from{opacity:0;transform:translateY(-6px) scale(.97)}}
.uc-pop.is-up{animation-name:uc-in-up}
@keyframes uc-in-up{from{opacity:0;transform:translateY(6px) scale(.97)}}
.uc-list{list-style:none;margin:0;padding:0;max-height:min(320px,46vh);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
.uc-opt{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:11px 14px;border-radius:calc(var(--uc-pop-radius,18px) - 6px);cursor:pointer;font-size:15px;line-height:1.3}
.uc-opt[aria-disabled="true"]{opacity:.4;cursor:default}
.uc-opt.is-active{background:var(--uc-hi-bg,rgba(0,0,0,.06));color:var(--uc-hi-fg,inherit)}
.uc-opt[aria-selected="true"]{background:var(--uc-sel-bg,#111);color:var(--uc-sel-fg,#fff)}
.uc-opt .uc-tick{width:14px;height:14px;flex:none;opacity:0}
.uc-opt[aria-selected="true"] .uc-tick{opacity:1}
.uc-pop.uc-calpop{padding:14px;width:318px}
.uc-calhead{display:flex;align-items:center;justify-content:space-between;margin:2px 2px 10px}
.uc-calhead b{font:600 18px/1.1 var(--uc-head-font,inherit)}
.uc-nav{width:36px;height:36px;border-radius:50%;border:0;background:var(--uc-hi-bg,rgba(0,0,0,.06));color:inherit;cursor:pointer;display:grid;place-items:center;font:inherit}
.uc-nav:hover:not(:disabled){background:var(--uc-sel-bg,#111);color:var(--uc-sel-fg,#fff)}
.uc-nav:disabled{opacity:.3;cursor:default}
.uc-nav svg{width:14px;height:14px}
.uc-quick{display:flex;gap:6px;margin:0 0 10px}
.uc-quick button{flex:1;border:var(--uc-pop-border,1.5px solid var(--uc-pop-line,rgba(0,0,0,.12)));background:none;color:inherit;border-radius:999px;padding:8px 10px;font:600 13px/1 inherit;font-family:inherit;cursor:pointer}
.uc-quick button:hover,.uc-quick button.is-on{background:var(--uc-sel-bg,#111);color:var(--uc-sel-fg,#fff);border-color:transparent}
.uc-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}
.uc-grid .uc-wd{font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--uc-muted,rgba(0,0,0,.5));padding:4px 0 6px}
.uc-day{aspect-ratio:1;border:0;background:none;color:inherit;border-radius:50%;font:500 14px/1 inherit;font-family:inherit;cursor:pointer;position:relative}
.uc-day:hover:not(:disabled),.uc-day:focus-visible{background:var(--uc-hi-bg,rgba(0,0,0,.06));outline:none}
.uc-day.is-today::after{content:"";position:absolute;left:50%;bottom:5px;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:currentColor}
.uc-day[aria-selected="true"]{background:var(--uc-sel-bg,#111);color:var(--uc-sel-fg,#fff)}
.uc-day:disabled{opacity:.28;cursor:default}
.uc-note{margin:10px 2px 0;font-size:12px;color:var(--uc-muted,rgba(0,0,0,.55))}
input[type=number]{-moz-appearance:textfield;appearance:textfield}
input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
input[type=search]::-webkit-search-cancel-button{-webkit-appearance:none}
@media (prefers-reduced-motion: reduce){.uc-pop{animation:none}.uc-chev{transition:none}}
`;
const style = document.createElement('style');
style.textContent = css;
document.head.prepend(style);

// One popover open at a time.
let open = null;
function closeOpen(focusBack = false) {
  if (!open) return;
  const o = open; open = null;
  o.pop.remove();
  o.trigger?.setAttribute('aria-expanded', 'false');
  o.onClose?.();
  if (focusBack) o.trigger?.focus();
}
function place(pop, anchor, minW) {
  document.body.append(pop);
  const r = anchor.getBoundingClientRect();
  pop.style.minWidth = `${Math.max(minW || 0, r.width)}px`;
  const h = pop.offsetHeight, w = pop.offsetWidth;
  // Open upward only when it fits above; otherwise open below and let the page scroll to it.
  const below = innerHeight - r.bottom, up = below < h + 12 && r.top > h + 16;
  pop.classList.toggle('is-up', up);
  const top = up ? r.top - h - 8 : r.bottom + 8;
  const left = Math.min(Math.max(8, r.left), document.documentElement.clientWidth - w - 8);
  pop.style.top = `${top + scrollY}px`;
  pop.style.left = `${left + scrollX}px`;
}
document.addEventListener('pointerdown', (e) => { if (open && !open.pop.contains(e.target) && !open.trigger?.contains(e.target) && e.target !== open.input) closeOpen(); }, true);
addEventListener('resize', () => closeOpen());
addEventListener('scroll', (e) => { if (open && !open.pop.contains(e.target)) closeOpen(); }, { passive: true, capture: true });
addEventListener('wheel', (e) => { if (open && !open.pop.contains(e.target)) closeOpen(); }, { passive: true });

// Keep the visible part in sync when code sets .value directly (presets, query strings).
function watchValue(el, refresh) {
  const proto = Object.getPrototypeOf(el);
  const d = Object.getOwnPropertyDescriptor(proto, 'value');
  Object.defineProperty(el, 'value', { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, v); refresh(); } });
  if (el.tagName === 'SELECT') {
    const di = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'selectedIndex');
    Object.defineProperty(el, 'selectedIndex', { configurable: true, get() { return di.get.call(this); }, set(v) { di.set.call(this, v); refresh(); } });
  }
  el.addEventListener('change', refresh);
  el.form?.addEventListener('reset', () => setTimeout(refresh));
}

/* ---------- select ---------- */
function enhanceSelect(sel) {
  if (sel.dataset.uc || sel.multiple || sel.size > 1) return;
  sel.dataset.uc = '1';
  const id = `uc${++uid}`;
  const wrap = document.createElement('span'); wrap.className = 'uc-wrap';
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = `uc-trigger ${sel.className}`.trim();
  btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
  if (sel.getAttribute('aria-label')) btn.setAttribute('aria-label', sel.getAttribute('aria-label'));
  for (const a of sel.attributes) if (a.name.startsWith('data-') && a.name !== 'data-uc') btn.setAttribute(`data-uc-${a.name.slice(5)}`, a.value);
  btn.innerHTML = `<span class="uc-text"></span>${chevron}`;
  sel.before(wrap); wrap.append(btn, sel);
  sel.classList.add('uc-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
  const text = btn.querySelector('.uc-text');
  const refresh = () => {
    const o = sel.options[sel.selectedIndex];
    text.textContent = o ? o.textContent : '';
    // Only a disabled placeholder option reads as empty; "Featured" or "Not sure yet" are real choices.
    text.classList.toggle('is-empty', !o || (o.value === '' && o.disabled));
    btn.disabled = sel.disabled;
  };
  watchValue(sel, refresh);
  new MutationObserver(refresh).observe(sel, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['disabled'] });
  refresh();

  let active = -1, list, typed = '', typedT;
  const opts = () => [...sel.options];
  const setActive = (i) => {
    const items = list.children;
    if (!items.length) return;
    i = Math.max(0, Math.min(items.length - 1, i));
    [...items].forEach((li, n) => li.classList.toggle('is-active', n === i));
    active = i; items[i].scrollIntoView({ block: 'nearest' });
    list.setAttribute('aria-activedescendant', items[i].id);
  };
  const choose = (i) => {
    const o = opts()[i];
    if (!o || o.disabled) return;
    if (sel.selectedIndex !== i) { sel.selectedIndex = i; fire(sel); }
    closeOpen(true);
  };
  const openList = () => {
    if (open?.trigger === btn) return closeOpen();
    closeOpen();
    const pop = document.createElement('div'); pop.className = 'uc-pop uc-selectpop';
    list = document.createElement('ul'); list.className = 'uc-list'; list.id = id; list.setAttribute('role', 'listbox'); list.tabIndex = -1;
    const lab = sel.closest('label')?.querySelector('span,legend')?.textContent || sel.getAttribute('aria-label') || '';
    if (lab) list.setAttribute('aria-label', lab.trim());
    list.innerHTML = opts().map((o, i) => `<li class="uc-opt" id="${id}-${i}" role="option" aria-selected="${i === sel.selectedIndex}"${o.disabled ? ' aria-disabled="true"' : ''}><span></span><svg class="uc-tick" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></li>`).join('');
    [...list.children].forEach((li, i) => { li.firstChild.textContent = opts()[i].textContent; });
    pop.append(list);
    btn.setAttribute('aria-controls', id); btn.setAttribute('aria-expanded', 'true');
    open = { pop, trigger: btn };
    place(pop, btn);
    list.addEventListener('click', (e) => { const li = e.target.closest('.uc-opt'); if (li) choose([...list.children].indexOf(li)); });
    list.addEventListener('pointermove', (e) => { const li = e.target.closest('.uc-opt'); if (li) setActive([...list.children].indexOf(li)); });
    list.addEventListener('keydown', onKey);
    setActive(Math.max(0, sel.selectedIndex));
    list.focus({ preventScroll: true });
  };
  const onKey = (e) => {
    const n = list.children.length;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
    else if (e.key === 'End') { e.preventDefault(); setActive(n - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(active); }
    else if (e.key === 'Escape') { e.preventDefault(); closeOpen(true); }
    else if (e.key === 'Tab') closeOpen();
    else if (e.key.length === 1 && /\S/.test(e.key)) {
      clearTimeout(typedT); typed += e.key.toLowerCase(); typedT = setTimeout(() => { typed = ''; }, 700);
      const i = opts().findIndex((o) => o.textContent.trim().toLowerCase().startsWith(typed));
      if (i >= 0) setActive(i);
    }
  };
  btn.addEventListener('click', openList);
  btn.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); openList(); } });
}

/* ---------- date ---------- */
const arrow = (d) => `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function enhanceDate(inp) {
  if (inp.dataset.uc) return;
  inp.dataset.uc = '1';
  const placeholder = inp.dataset.placeholder || 'Pilih tarikh';
  const wrap = document.createElement('span'); wrap.className = 'uc-wrap';
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = `uc-trigger uc-date ${inp.className}`.trim();
  btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = `<span class="uc-text"></span>${calIcon}`;
  inp.before(wrap); wrap.append(btn, inp);
  inp.classList.add('uc-native'); inp.tabIndex = -1; inp.setAttribute('aria-hidden', 'true');
  const text = btn.querySelector('.uc-text');
  const minDate = () => parse(inp.min) || today();
  const fmt = (d) => `${['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'][d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;
  const refresh = () => {
    const d = parse(inp.value);
    const t = today();
    const rel = d && +d === +t ? ' · Hari ini' : d && +d === +t + 864e5 ? ' · Esok' : '';
    text.textContent = d ? fmt(d) + rel : placeholder;
    text.classList.toggle('is-empty', !d);
  };
  watchValue(inp, refresh);
  refresh();

  const set = (d) => { inp.value = iso(d); fire(inp); closeOpen(true); };
  const openCal = () => {
    if (open?.trigger === btn) return closeOpen();
    closeOpen();
    const sel = parse(inp.value), min = minDate();
    let view = new Date((sel || min).getFullYear(), (sel || min).getMonth(), 1);
    let focusDay = sel || min;
    const pop = document.createElement('div'); pop.className = 'uc-pop uc-calpop';
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', placeholder);
    const draw = (focus) => {
      const first = (view.getDay() + 6) % 7, days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
      const t = today(), cur = parse(inp.value);
      const prevOff = view.getFullYear() * 12 + view.getMonth() <= min.getFullYear() * 12 + min.getMonth();
      let cells = '';
      for (let i = 0; i < first; i++) cells += '<span></span>';
      for (let d = 1; d <= days; d++) {
        const dt = new Date(view.getFullYear(), view.getMonth(), d);
        cells += `<button type="button" class="uc-day${+dt === +t ? ' is-today' : ''}" data-d="${iso(dt)}" aria-label="${fmt(dt)}" aria-selected="${!!cur && +dt === +cur}"${dt < min ? ' disabled' : ''} tabindex="${+dt === +focusDay ? 0 : -1}">${d}</button>`;
      }
      const tom = new Date(t); tom.setDate(t.getDate() + 1);
      pop.innerHTML = `<div class="uc-quick"><button type="button" data-q="${iso(t)}"${cur && +cur === +t ? ' class="is-on"' : ''}${t < min ? ' disabled' : ''}>Hari ini</button><button type="button" data-q="${iso(tom)}"${cur && +cur === +tom ? ' class="is-on"' : ''}>Esok</button></div>
        <div class="uc-calhead"><button type="button" class="uc-nav" data-m="-1" aria-label="Bulan sebelum"${prevOff ? ' disabled' : ''}>${arrow('M10 3.5L5.5 8l4.5 4.5')}</button><b aria-live="polite">${MONTHS[view.getMonth()]} ${view.getFullYear()}</b><button type="button" class="uc-nav" data-m="1" aria-label="Bulan seterusnya">${arrow('M6 3.5L10.5 8 6 12.5')}</button></div>
        <div class="uc-grid" role="grid">${DAYS.map((w) => `<span class="uc-wd" aria-hidden="true">${w}</span>`).join('')}${cells}</div>
        ${inp.dataset.note ? `<p class="uc-note">${inp.dataset.note}</p>` : ''}`;
      if (focus) pop.querySelector(`[data-d="${iso(focusDay)}"]`)?.focus({ preventScroll: true });
    };
    const move = (days) => {
      const n = new Date(focusDay); n.setDate(n.getDate() + days);
      if (n < min) return;
      focusDay = n;
      if (n.getMonth() !== view.getMonth() || n.getFullYear() !== view.getFullYear()) view = new Date(n.getFullYear(), n.getMonth(), 1);
      draw(true);
    };
    pop.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.d || b.dataset.q) set(parse(b.dataset.d || b.dataset.q));
      else if (b.dataset.m) { view = new Date(view.getFullYear(), view.getMonth() + +b.dataset.m, 1); focusDay = new Date(Math.max(+min, +view)); draw(false); }
    });
    pop.addEventListener('keydown', (e) => {
      const onDay = e.target.classList?.contains('uc-day');
      if (e.key === 'Escape') { e.preventDefault(); closeOpen(true); }
      else if (onDay && e.key === 'ArrowRight') { e.preventDefault(); move(1); }
      else if (onDay && e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
      else if (onDay && e.key === 'ArrowDown') { e.preventDefault(); move(7); }
      else if (onDay && e.key === 'ArrowUp') { e.preventDefault(); move(-7); }
      else if (e.key === 'PageDown') { e.preventDefault(); const n = new Date(focusDay); n.setMonth(n.getMonth() + 1); move(Math.round((n - focusDay) / 864e5)); }
      else if (e.key === 'PageUp') { e.preventDefault(); const n = new Date(focusDay); n.setMonth(n.getMonth() - 1); move(Math.round((n - focusDay) / 864e5)); }
    });
    draw(false);
    btn.setAttribute('aria-expanded', 'true');
    open = { pop, trigger: btn };
    place(pop, btn, 318);
    (pop.querySelector('.uc-day[tabindex="0"]') || pop.querySelector('.uc-day:not(:disabled)'))?.focus({ preventScroll: true });
  };
  btn.addEventListener('click', openCal);
}

/* ---------- text input with a suggestion list (replaces <datalist>) ---------- */
function enhanceSuggest(inp) {
  if (inp.dataset.uc) return;
  const dl = document.getElementById(inp.getAttribute('list'));
  if (!dl) return;
  inp.dataset.uc = '1';
  const all = [...dl.options].map((o) => o.value).filter(Boolean);
  inp.removeAttribute('list');
  inp.setAttribute('autocomplete', 'off');
  inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-autocomplete', 'list'); inp.setAttribute('aria-expanded', 'false');
  const id = `uc${++uid}`;
  let list, active = -1;
  const show = () => {
    const q = inp.value.trim().toLowerCase();
    const hits = all.filter((v) => !q || v.toLowerCase().includes(q)).filter((v) => v.toLowerCase() !== q);
    if (!hits.length) { if (open?.input === inp) closeOpen(); return; }
    if (open?.input !== inp) {
      closeOpen();
      const pop = document.createElement('div'); pop.className = 'uc-pop uc-suggest';
      list = document.createElement('ul'); list.className = 'uc-list'; list.id = id; list.setAttribute('role', 'listbox');
      pop.append(list);
      open = { pop, input: inp, onClose: () => inp.setAttribute('aria-expanded', 'false') };
      list.addEventListener('pointerdown', (e) => { const li = e.target.closest('.uc-opt'); if (li) { e.preventDefault(); pick(li.textContent); } });
      inp.setAttribute('aria-controls', id); inp.setAttribute('aria-expanded', 'true');
      list.innerHTML = hits.map((v, i) => `<li class="uc-opt" id="${id}-${i}" role="option"></li>`).join('');
      [...list.children].forEach((li, i) => { li.textContent = hits[i]; });
      place(pop, inp);
    } else {
      list.innerHTML = hits.map((v, i) => `<li class="uc-opt" id="${id}-${i}" role="option"></li>`).join('');
      [...list.children].forEach((li, i) => { li.textContent = hits[i]; });
      place(open.pop, inp);
    }
    active = -1;
  };
  const pick = (v) => { inp.value = v; fire(inp); closeOpen(); };
  const setActive = (i) => {
    const items = list.children; if (!items.length) return;
    active = (i + items.length) % items.length;
    [...items].forEach((li, n) => li.classList.toggle('is-active', n === active));
    inp.setAttribute('aria-activedescendant', items[active].id);
    items[active].scrollIntoView({ block: 'nearest' });
  };
  inp.addEventListener('focus', show);
  inp.addEventListener('input', (e) => { if (e.isTrusted) show(); });
  inp.addEventListener('blur', () => setTimeout(() => { if (open?.input === inp) closeOpen(); }, 120));
  inp.addEventListener('keydown', (e) => {
    if (open?.input !== inp) { if (e.key === 'ArrowDown') { e.preventDefault(); show(); } return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); pick(list.children[active].textContent); }
    else if (e.key === 'Escape') { e.preventDefault(); closeOpen(); }
  });
}

export function enhance(root = document) {
  root.querySelectorAll('select').forEach(enhanceSelect);
  root.querySelectorAll('input[type=date]').forEach(enhanceDate);
  root.querySelectorAll('input[list]').forEach(enhanceSuggest);
}
enhance();
// Forms rendered later by page scripts get the same controls.
let t;
new MutationObserver((muts) => {
  if (!muts.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1 && (n.matches?.('select,input[type=date],input[list]') || n.querySelector?.('select,input[type=date],input[list]'))))) return;
  clearTimeout(t); t = setTimeout(() => enhance(), 0);
}).observe(document.documentElement, { childList: true, subtree: true });
