/* =====================================================================
   Puts it together: fills the page from content.js, measures where
   everything landed, and writes the crew their list of jobs.
   ===================================================================== */
(async () => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], C = PAINT, S = Crew.step, root = document.documentElement;
const qs = new URLSearchParams(location.search), esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* ---- populate from content.js --------------------------------------- */
$$('[data-href]').forEach(a => {
  const href = SITE[a.dataset.href];
  if (!href) return;
  a.href = href;
  if (!href.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener'; }
});

$('.wall').innerHTML = WORK.map(w => {
  const tags = (w.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('');
  return `<a class="piece" href="${w.url}" target="_blank" rel="noopener" data-id="${w.id}">
    <div class="shot"></div>
    <div class="cap wash">
      <div><h3>${esc(w.title)}</h3>${w.note ? `<span>${esc(w.note)}</span>` : ''}</div>
      <p>${esc(w.text)}</p>
      ${tags ? `<div class="tag-row">${tags}</div>` : ''}
    </div>
  </a>`;
}).join('');

$('.side-wall').innerHTML = APPS.map(a =>
  `<a class="side-piece" href="${a.url}" target="_blank" rel="noopener" data-id="${a.id}">
    <div class="shot"></div>
    <div class="side-cap wash">
      <div><h4>${esc(a.title)}</h4>${a.note ? `<span>${esc(a.note)}</span>` : ''}</div>
      <p>${esc(a.text)}</p>
    </div>
  </a>`
).join('');

$('.skills-grid').innerHTML = SKILLS.map(cat =>
  `<article class="skill-card${cat.featured ? ' featured' : ''} wash">
    <h3>${esc(cat.title)}</h3>
    <div class="skill-tags">${cat.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
  </article>`
).join('');

$('.bar-list').innerHTML = PROFICIENCY.map(p =>
  `<li>
    <span class="bar-name">${esc(p.name)}</span>
    <span class="bar-track" role="img" aria-label="${esc(p.name)} ${p.percent}%"><span class="bar-fill" style="width:${p.percent}%"></span></span>
    <span class="bar-pct">${p.percent}%</span>
  </li>`
).join('');

$('.story ol').innerHTML = STORY.map(s =>
  `<li>
    <div class="year wash">${esc(s.year)}</div>
    <div class="tale wash">
      <div class="tale-head">
        <div>
          ${s.badge ? `<span class="role-badge">${esc(s.badge)}</span>` : ''}
          <h3>${esc(s.role)}</h3>
        </div>
        <span class="exp-date">${esc(s.date)}</span>
      </div>
      <p class="exp-co">${esc(s.company)}</p>
      <ul class="exp-bullets">${s.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
      ${s.stack ? `<p class="exp-stack"><b>Stack:</b> ${esc(s.stack)}</p>` : ''}
    </div>
  </li>`
).join('');

$('.edu-grid').innerHTML = EDUCATION.map(e => e.featured
  ? `<article class="edu-card edu-spotlight wash">
      <div class="edu-spot-top">
        <span class="edu-spot-yr">${esc(e.year)}</span>
      </div>
      <h4 class="edu-college-big">${esc(e.college)}</h4>
      <p class="edu-spot-deg">${esc(e.degree)}</p>
      <p class="edu-spot-desc">${esc(e.desc)}</p>
      <div class="edu-spot-foot">
        <span class="edu-spot-score">${esc(e.score)}</span>
      </div>
    </article>`
  : `<article class="edu-card wash">
      <div class="edu-year">${esc(e.year)}</div>
      <h4>${esc(e.degree)}</h4>
      <p class="edu-school">${esc(e.college || '')}${e.school ? ' · ' + esc(e.school) : ''}</p>
      <p class="edu-desc">${esc(e.desc)}</p>
      <span class="edu-score">${esc(e.score)}</span>
    </article>`
).join('');

$('.achieve-grid').innerHTML = ACHIEVEMENTS.map(a =>
  `<article class="achieve-card wash">
    <span class="ach-icon" aria-hidden="true">${a.icon}</span>
    <h4>${esc(a.title)}</h4>
    <p>${esc(a.desc)}</p>
  </article>`
).join('');

const BRAND_LOGOS = {
  google: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.56-5.17 3.56-8.65z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.61H1.27a12 12 0 0 0 0 10.78l4-3.1z"/><path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.61l4 3.1c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>`,
  gcloud: `<svg viewBox="0 0 28 24" aria-hidden="true"><path fill="#EA4335" d="M17.8 7.4l2.9-2.9A8.5 8.5 0 0 0 5.9 9.7l3.7 1.1a4.8 4.8 0 0 1 8.2-3.4z"/><path fill="#4285F4" d="M22.2 10.4a6.4 6.4 0 0 0-1.5-5.9l-2.9 2.9a2.7 2.7 0 0 1-.8 4.5h3.5a2.4 2.4 0 0 1 0 4.8h-4.7v3.8h4.7a6.2 6.2 0 0 0 1.7-10.1z"/><path fill="#34A853" d="M9.6 20.5h6.2v-3.8H9.6a2.4 2.4 0 0 1 0-4.8h.8l-3.7-1.1a6.2 6.2 0 0 0 2.9 9.7z"/><path fill="#FBBC05" d="M5.9 9.7A6.2 6.2 0 0 0 3.2 18l3-2.5a2.4 2.4 0 0 1 1-3.9L5.9 9.7z"/></svg>`,
  oracle: `<svg viewBox="0 0 32 20" aria-hidden="true"><rect x="1.5" y="2.5" width="29" height="15" rx="7.5" fill="none" stroke="#C74634" stroke-width="4.2"/></svg>`,
  ibm: `<svg viewBox="0 0 32 16" aria-hidden="true"><g fill="#0F62FE"><rect x="1" y="1" width="5" height="1.6"/><rect x="1" y="4" width="5" height="1.6"/><rect x="2" y="7" width="3" height="1.6"/><rect x="2" y="10" width="3" height="1.6"/><rect x="1" y="13" width="5" height="1.6"/><rect x="8" y="1" width="8.5" height="1.6"/><rect x="8" y="4" width="9.5" height="1.6"/><rect x="9" y="7" width="7" height="1.6"/><rect x="9" y="10" width="8.5" height="1.6"/><rect x="8" y="13" width="8.5" height="1.6"/><rect x="20" y="1" width="4" height="1.6"/><rect x="27" y="1" width="4" height="1.6"/><rect x="20" y="4" width="11" height="1.6"/><rect x="20" y="7" width="11" height="1.6"/><rect x="20" y="10" width="11" height="1.6"/><rect x="20" y="13" width="3.5" height="1.6"/><rect x="27.5" y="13" width="3.5" height="1.6"/></g></svg>`,
  microsoft: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="10.2" height="10.2" fill="#F25022"/><rect x="12.8" y="1" width="10.2" height="10.2" fill="#7FBA00"/><rect x="1" y="12.8" width="10.2" height="10.2" fill="#00A4EF"/><rect x="12.8" y="12.8" width="10.2" height="10.2" fill="#FFB900"/></svg>`,
  ea: `<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16" fill="#0F172A"/><path d="M9.5 13h8.8l-.8 2.2h-5.6l-.5 1.5h4.9l-.8 2.1h-4.9l-.5 1.6h5.7L15 22.6H6.2L9.5 13z" fill="#fff"/><path d="M21 13h2.8l3.7 9.6h-2.6l-.7-2h-4l-.8 2h-2.5L21 13zm.3 5.5h2.4l-1.1-3.2-1.3 3.2z" fill="#fff"/></svg>`,
  tata: `<svg viewBox="0 0 40 24" aria-hidden="true"><ellipse cx="20" cy="12" rx="18.5" ry="10.5" fill="none" stroke="#1B65B8" stroke-width="2"/><text x="20" y="15.3" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-weight="900" font-size="10.2" letter-spacing=".8" fill="#1B65B8">TATA</text></svg>`,
  aws: `<svg viewBox="0 0 36 22" aria-hidden="true"><text x="18" y="11" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="11.5" fill="#232F3E">aws</text><path d="M5 15c7.5 4.8 18.5 4.8 25.5 0" fill="none" stroke="#FF9900" stroke-width="2.2" stroke-linecap="round"/><path d="M27.5 14l3.5.7-1.2 3.3" fill="none" stroke="#FF9900" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  boardinfinity: `<svg viewBox="0 0 32 18" aria-hidden="true"><path d="M7.5 4C4.5 4 2 6.2 2 9s2.5 5 5.5 5c4.2 0 6.5-5 8.5-5s4.3 5 8.5 5C27.5 14 30 11.8 30 9s-2.5-5-5.5-5c-4.2 0-6.5 5-8.5 5S11.7 4 7.5 4z" fill="none" stroke="#2563EB" stroke-width="2.6" stroke-linecap="round"/></svg>`,
};

$('.cert-list').innerHTML = CERTS.map((c, i) =>
  `<button type="button" class="cert-row cert-brand-${esc(c.brand || 'google')} wash" data-cert="${i}">
    <span class="cert-logo" aria-hidden="true">
      <span class="cert-logo-inner">${BRAND_LOGOS[c.brand] || BRAND_LOGOS.google}</span>
      <span class="cert-logo-wipe"></span>
    </span>
    <span class="cert-main">
      <strong>${esc(c.name)}</strong>
      <small>${esc(c.issuer)}</small>
    </span>
    <span class="cert-meta">
      <span class="cert-yr">${esc(c.year)}</span>
      <span class="cert-badge">Verified ✓</span>
    </span>
  </button>`
).join('');

// One-time paintbrush reveal sweep over each company logo when scrolled into view
if ('IntersectionObserver' in window) {
  const logoIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('painted-once');
      logoIO.unobserve(en.target);
    });
  }, { threshold: 0.25 });
  $$('.cert-logo').forEach(el => logoIO.observe(el));
} else {
  $$('.cert-logo').forEach(el => el.classList.add('painted-once'));
}

/* ---- native certificate preview dialog ------------------------------ */
const certDialog = $('#certDialog');
const certFrame = $('#certFrame');
const certTitle = $('#certDialogTitle');
const certMeta = $('#certDialogMeta');
const certCounter = $('#certCounter');
const certOpenPdf = $('#certOpenPdf');
let certIdx = 0;

function showCert(i) {
  certIdx = (i + CERTS.length) % CERTS.length;
  const c = CERTS[certIdx];
  certTitle.textContent = c.name;
  certMeta.textContent = `${c.issuer} · ${c.year}`;
  certCounter.textContent = `${certIdx + 1} / ${CERTS.length}`;
  certOpenPdf.href = c.url;
  certFrame.src = c.url;
}
$$('[data-cert]').forEach(btn => btn.addEventListener('click', () => {
  showCert(+btn.dataset.cert);
  certDialog.showModal();
}));
$('#certPrev').addEventListener('click', () => showCert(certIdx - 1));
$('#certNext').addEventListener('click', () => showCert(certIdx + 1));
certDialog.addEventListener('close', () => {
  certDialog.returnValue = '';
  certFrame.src = 'about:blank';
});
// Light-dismiss fallback for browsers without closedBy support (e.g. Safari)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  let pressedOutside = false;
  const outside = e => {
    const r = certDialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  certDialog.addEventListener('pointerdown', e => { pressedOutside = outside(e); });
  certDialog.addEventListener('pointerup', e => { if (pressedOutside && outside(e)) certDialog.close(); });
}

/* ---- can this browser paint? ---------------------------------------- */
let ok = false;
try { ok = !qs.has('flat') && Paint.init($('#paint')) && Brushes.init($('#brushes')); } catch (e) { console.error(e); }
if (!ok) {
  root.classList.add('flat');
  $$('.piece, .side-piece').forEach(p => {
    const pic = PICTURES[p.dataset.id];
    if (pic && pic.paint) $('.shot', p).style.backgroundImage = `url(${pic.paint})`;
  });
  if (PICTURES.hero && PICTURES.hero.paint) $('.portrait').style.backgroundImage = `url(${PICTURES.hero.paint})`;
  return;
}

root.classList.add('painting');
Crew.state.still = matchMedia('(prefers-reduced-motion: reduce)').matches && !qs.has('motion');
if (qs.has('clean')) document.body.classList.add('clean');
if (qs.has('speed')) Crew.state.speed = Math.max(.25, Math.min(6, +qs.get('speed') || 1));

const heroWord = $$('h1 .paint').map(el => el.textContent).join('');
await Promise.all([
  document.fonts.load('80px "Dela Gothic One"', heroWord + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'),
  document.fonts.load('18px "Instrument Sans"'),
  Paint.decode('hero', 'paint'),
  Paint.decode('hero', 'pencil'),
  ...WORK.flatMap(w => [Paint.decode(w.id, 'paint'), Paint.decode(w.id, 'pencil')]),
  ...APPS.flatMap(a => [Paint.decode(a.id, 'paint'), Paint.decode(a.id, 'pencil')]),
]);

/* ---- helpers for writing jobs --------------------------------------- */
const finished = new Set(); let pages = {};
const at = (pg, el) => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX - pg.x, y: r.top + scrollY - pg.y, w: r.width, h: r.height }; };
function job(pg, key, y0, y1, o) {
  const t = Crew.add(Object.assign({ key, top: pg.y + y0, bottom: pg.y + y1 }, o));
  t.onDone = () => finished.add(key);
  if (finished.has(key)) t.redo = true;
  return t;
}
function scrub(b, angle, width, gap, bow = .06, over = .5) {
  const c = Math.cos(angle), s = Math.sin(angle), cx = b.x + b.w / 2, cy = b.y + b.h / 2, L = Math.abs(b.w * c) + Math.abs(b.h * s) + width * over * 2, D = Math.abs(b.w * s) + Math.abs(b.h * c), n = Math.max(1, Math.ceil(D / (width * gap))), out = [];
  for (let i = 0; i <= n; i++) {
    const d = -D / 2 + D * i / n; let t0 = 1e9, t1 = -1e9;
    for (let k = 0; k <= 60; k++) { const t = -L / 2 + L * k / 60, x = cx + c * t - s * d, y = cy + s * t + c * d; if (x > b.x - width * .5 && x < b.x + b.w + width * .5 && y > b.y - width * .5 && y < b.y + b.h + width * .5) { t0 = Math.min(t0, t); t1 = Math.max(t1, t); } }
    if (t1 - t0 < width * .5) continue; const p = []; for (let k = 0; k <= 4; k++) { const t = t0 + (t1 - t0) * k / 4, w = d + Math.sin(k / 4 * Math.PI) * (t1 - t0) * bow; p.push([cx + c * t - s * w, cy + s * t + c * w]); }
    out.push(i % 2 ? p.reverse() : p);
  }
  return out;
}
const split = (a, n) => { const out = Array.from({ length: Math.min(n, a.length) }, () => []); a.forEach((v, i) => out[Math.min(out.length - 1, Math.floor(i / a.length * out.length))].push(v)); return out; };

function headings(pg, list) {
  const m = document.createElement('canvas').getContext('2d', { willReadFrequently: false }), boxes = list.map(h => at(pg, h.el));
  const x0 = Math.min(...boxes.map(b => b.x)) - 20, y0 = Math.min(...boxes.map(b => b.y)) - 20, x1 = Math.max(...boxes.map(b => b.x + b.w)) + 20, y1 = Math.max(...boxes.map(b => b.y + b.h)) + 20, k = Math.min(2, 4000 / (x1 - x0));
  m.canvas.width = (x1 - x0) * k; m.canvas.height = (y1 - y0) * k; m.scale(k, k); m.translate(-x0, -y0); m.fillStyle = '#fff'; pg.maskRect = [x0, y0, x1 - x0, y1 - y0];
  const tasks = [];
  list.forEach((h, hi) => {
    const cs = getComputedStyle(h.el), node = h.el.firstChild, text = node.data, size = parseFloat(cs.fontSize); m.font = `${size}px "Dela Gothic One"`; m.textBaseline = 'alphabetic';
    const fm = m.measureText('H'), cap = fm.actualBoundingBoxAscent, first = document.createRange(); let gy0 = 1e9, gy1 = 0;
    [...text].forEach((ch, i) => {
      if (ch === ' ' || !LETTERS[ch]) return;
      const need = (typeof h.needs === 'function' ? h.needs(i) : h.needs) || [];
      first.setStart(node, i); first.setEnd(node, i + 1);
      const r = first.getBoundingClientRect(), x = r.left + scrollX - pg.x, base = r.top + scrollY - pg.y + (r.height - fm.fontBoundingBoxAscent - fm.fontBoundingBoxDescent) / 2 + fm.fontBoundingBoxAscent;
      m.fillText(ch, x, base);
      const g = m.measureText(ch), gx = x - g.actualBoundingBoxLeft, gw = g.actualBoundingBoxLeft + g.actualBoundingBoxRight, gy = base - g.actualBoundingBoxAscent, gh = g.actualBoundingBoxAscent + g.actualBoundingBoxDescent;
      gy0 = Math.min(gy0, gy); gy1 = Math.max(gy1, gy + gh);
      const cols = typeof h.colors === 'function' ? h.colors(i, text.length) : h.colors, w = cap * .47;
      tasks.push(job(pg, `${pg.el.id}-h${hi}-${i}`, gy, gy + gh, { x: pg.x + gx, order: h.order ?? 1, needs: need, steps: LETTERS[ch].map(st => S.stroke(pg, st.pts.map(([a, b]) => [gx + a * gw, gy + b * gh]), { width: w, c: cols, smooth: st.smooth, masked: true, body: 1.15, dry: .06, rag: .05 }, cap * 6.6 + 480)) }));
    });
    const b = boxes[hi], ln = y => [[b.x - 26, y + 1], [b.x + b.w * .5, y - 1], [b.x + b.w + 30, y]];
    const rule = job(pg, `${pg.el.id}-r${hi}`, gy0, gy1, { kind: 'pencil', order: 0, needs: (typeof h.needs === 'function' ? [] : h.needs) || [], x: pg.x + b.x, steps: [ln(gy0), ln(gy1).reverse()].map(p => S.stroke(pg, p, { width: 2.4, c: [h.rule || C.graphite], body: .02, dry: .5, rag: .2, alpha: h.rule ? .5 : .55 }, 3600)) });
    tasks.slice(-[...text].filter(c => c !== ' ' && LETTERS[c]).length).forEach(t => t.needs = [...t.needs, rule]);
  });
  pg.mask = Paint.maskFrom(m.canvas); return tasks;
}
const washes = (pg, els, color, o = {}) => els.map((el, i) => {
  if (el.classList.contains('washed')) return null;
  const b = at(pg, el);
  return job(pg, `${pg.el.id}-w-${o.tag || ''}${i}`, b.y, b.y + b.h, Object.assign({ order: 3, x: pg.x + b.x, steps: [S.wash(el, color)] }, o));
}).filter(Boolean);

function framed(pg, id, el, frame, needs, tag) {
  const f = at(pg, frame), b = at(pg, el), rect = [b.x, b.y, b.w, b.h], y0 = f.y, y1 = f.y + f.h, o = { x: pg.x + f.x, order: 2 };
  const shade = job(pg, tag + '-shadow', y0, y1, { needs, time: .5, run: (n, d) => { if (d > 0) Paint.shadow(pg, f.x + 4, f.y + 14, f.w, f.h, 30, 1 - Math.pow(1 - .5, d)); } });
  const prime = split(scrub(f, 0, Math.min(120, f.h / 4), .62, 0, .2), 2).map((p, i) => job(pg, `${tag}-prime${i}`, y0, y1, { ...o, order: 1, needs: [shade], steps: p.map(q => S.stroke(pg, q, { width: Math.min(120, f.h / 4), c: [C.white, '#FFFFFF', '#EEF0F6'], clip: [f.x, f.y, f.w, f.h], body: .2, dry: 0, rag: .1 }, 3600)) }));
  const sketch = split(scrub(b, .5, 90, .62), 2).map((p, i) => job(pg, `${tag}-pencil${i}`, y0, y1, { ...o, kind: 'pencil', needs: prime, steps: p.map(q => S.stroke(pg, q, { mode: 2, src: [id, 'pencil'], rect, width: 110, c: [C.graphite], alpha: .85, clip: rect }, 3400)) }));
  return { f, b, rect, sketch, prime, o, y0, y1 };
}
function picture(pg, id, el, frame, needs) {
  const { b, rect, sketch, o, y0, y1 } = framed(pg, id, el, frame, needs, id), W = Math.max(46, b.w / 8);
  const rough = split(scrub(b, -.42, W, .6), 3).map((p, i) => job(pg, `${id}-rough${i}`, y0, y1, { ...o, needs: sketch, steps: p.map(q => S.stroke(pg, q, { mode: 1, src: [id, 'paint'], rect, lod: 4.6, width: W, clip: rect, clipRag: 9, body: 1, dry: .3, rag: .2, c: ['#8890B8'] }, 3300)) }));
  return split(scrub(b, .16, W * .62, .56, .03), 3).map((p, i) => job(pg, `${id}-fine${i}`, y0, y1, { ...o, needs: rough, steps: p.map(q => S.stroke(pg, q, { mode: 1, src: [id, 'paint'], rect, lod: .2, width: W * .62, clip: rect, clipRag: 9, body: .3, dry: 0, rag: .12, c: ['#F4F0E0'] }, 3600)) }));
}
function flood(pg, c, o = {}) {
  const W = Math.max(150, Math.min(270, pg.w * .19)), n = Math.ceil((pg.h - W * .3) / (W * .72)), rows = []; let prev = [];
  for (let i = 0; i <= n; i++) { const y = Math.min(pg.h - (o.toEdge ? 0 : W * .6), W * .62 + i * W * .72), a = [[-W * .5, y], [pg.w * .3, y + W * .05], [pg.w * .7, y - W * .05], [pg.w + W * .5, y]]; rows.push(i % 2 ? a.reverse() : a); }
  const out = []; split(rows, Math.ceil(rows.length / 2)).forEach((p, i) => { const y0 = p[0][0][1] - W, t = job(pg, `${pg.el.id}-flood${i}`, Math.max(0, y0), p[p.length - 1][0][1], { kind: 'wide', order: 0, needs: prev, steps: p.map(q => S.stroke(pg, q, { width: W, c, body: .5, dry: .08, rag: .13 }, pg.w * 2.5 + 900)) }); prev = [t]; out.push(t); });
  return y => { const k = out.findIndex(t => t.bottom - pg.y > y + 40); return [out[k < 0 ? out.length - 1 : k]]; };
}

/* ---- sections ------------------------------------------------------- */
function hero() {
  const el = $('#home'), pg = pages.home = new Paint.Painting(el, C.canvas), s = at(pg, $('.sun')), cx = s.x + s.w / 2, cy = s.y + s.h / 2, R = s.w / 2, W = R * .27;
  const spiral = [], turns = (R - W * .45) / (W * .66); for (let i = 0; i <= turns * 26; i++) { const a = i / 26 * 6.283 - 1.9, r = i / 26 * W * .66; spiral.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  for (let i = 1; i <= 20; i++) { const a = turns * 6.283 - 1.9 + i / 26 * 6.283; spiral.push([cx + Math.cos(a) * (R - W * .45), cy + Math.sin(a) * (R - W * .45)]); }
  const sun = job(pg, 'sun', s.y, s.y + s.h, { x: cx, order: 0, steps: [S.stroke(pg, spiral, { width: W, c: [C.yellow, C.yellowLight, C.orange], body: 1.5, dry: .03, rag: .14 }, R * 17)] });
  const rays = [], N = 26; for (let i = 0; i < N; i++) { const a = i / N * 6.283 - 1.6, r0 = R * 1.08, r1 = R * (i % 2 ? 1.24 : 1.4), xm = cx + Math.cos(a) * R * 1.24, ym = cy + Math.sin(a) * R * 1.24; if ($$('h1 .paint', el).some(q => { const l = at(pg, q); return xm > l.x - 20 && xm < l.x + l.w + 20 && ym > l.y - 4 && ym < l.y + l.h * 1.04; })) continue; const pb = at(pg, $('.portrait')); if (ym > pb.y + pb.h * .6 && xm > pb.x && xm < pb.x + pb.w) continue; rays.push([[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]]); }
  const beams = split(rays, 3).map((p, i) => job(pg, `rays${i}`, s.y, s.y + s.h, { x: cx, needs: [sun], order: 2, steps: p.map((q, j) => S.stroke(pg, q, { width: R * .072, c: j % 3 ? [C.yellow, C.yellowLight, C.orange] : [C.orange, C.yellow, C.redLight], body: 1.5, dry: .3, rag: .3 }, 900)) }));
  const [leftW, rightW] = $$('.paint', el), blue = [C.blue, C.blueLight, C.blueDeep];
  const letters = headings(pg, [{ el: leftW, colors: blue, order: 0, needs: i => i ? [sun] : [] }, { el: rightW, colors: blue, order: 0, needs: i => i ? [] : [sun] }]);
  const b = at(pg, $('.portrait')), rect = [b.x, b.y, b.w, b.h], fade = [b.y + b.h * .72, b.y + b.h * .99], clip = [b.x - 10, b.y - 20, b.w + 20, b.h + 40], y0 = b.y, y1 = b.y + b.h;
  const base = { src: ['hero', 'paint'], rect, mode: 1, clip, clipRag: 44 }, P = (key, paths, o, speed, needs, order = 1, n = 3) => split(paths, n).map((p, i) => job(pg, key + i, y0, y1, { x: b.x, needs, order, kind: o.mode === 2 ? 'pencil' : 'brush', steps: p.map(q => S.stroke(pg, q, { ...base, ...o }, speed)) }));
  const line = P('p-line', scrub(b, .55, 120, .6), { mode: 2, src: ['hero', 'pencil'], width: 150, c: ['#22222A'], alpha: .92, fade }, 9000, [sun, ...beams, letters[1], letters[2]], 0, 3);
  const block = P('p-block', scrub(b, -.7, 96, .55), { width: 96, lod: 5, body: 1.1, dry: .22, rag: .22, fade, c: ['#8A5236'] }, 5200, line, 0, 5);
  const form = P('p-form', scrub(b, .35, 50, .56), { width: 50, lod: 2.4, body: .8, dry: .22, rag: .18, fade: [fade[0] - b.h * .03, fade[1] - b.h * .06], c: ['#B0714A'] }, 4700, block, 0, 6);
  P('p-fine', scrub({ ...b, h: b.h * .92 }, -.5, 34, .54), { width: 34, lod: 0, body: .24, dry: 0, rag: .1, fade: [fade[0] - b.h * .05, fade[1] - b.h * .09], c: ['#C98A5E'] }, 4800, form, 0, 9);
  washes(pg, $$('.wash', el), C.blue, { order: 1, needs: [sun] });
}

function about() {
  const el = $('#about'), pg = pages.about = new Paint.Painting(el, C.canvas);
  headings(pg, $$('.paint', el).map(h => ({ el: h, colors: [C.red, C.redLight, C.redDeep] })));
  washes(pg, $$('.wash', el), C.blue, { order: 1 });
}

function work() {
  const el = $('#work'), pg = pages.work = new Paint.Painting(el, C.canvas), wet = flood(pg, [C.blue, '#2A44EE', '#1424A8']), hs = $$('.paint', el);
  headings(pg, hs.map(h => ({ el: h, colors: [C.white, '#FFFFFF', '#FFE489'], needs: wet(at(pg, h).y + at(pg, h).h), rule: '#A9B6FF' })));
  $$('.piece', el).forEach(p => { const b = at(pg, p), fine = picture(pg, p.dataset.id, $('.shot', p), p, wet(b.y + b.h * .7)); washes(pg, [$('.cap', p)], C.blue, { tag: p.dataset.id, needs: fine.slice(0, 1) }); });
  washes(pg, $$('.work-top .wash', el), C.yellow, { tag: 'top', needs: wet(at(pg, $('.work-top', el)).y + 200) });
  washes(pg, $$('.apps-head.wash', el), C.yellow, { tag: 'apps-head', needs: wet(at(pg, $('.apps-head', el)).y + 120) });
  $$('.side-piece', el).forEach(p => {
    const b = at(pg, p), fine = picture(pg, p.dataset.id, $('.shot', p), p, wet(b.y + b.h * .7));
    washes(pg, [$('.side-cap', p)], C.blue, { tag: p.dataset.id, needs: fine.slice(0, 1) });
  });
}

function skills() {
  const el = $('#skills'), pg = pages.skills = new Paint.Painting(el, C.canvas), wet = flood(pg, [C.yellow, '#FFD02E', '#FFAE12'], { toEdge: true }), hs = $$('.paint', el);
  headings(pg, hs.map(h => ({ el: h, colors: [C.blue, C.blueLight, C.blueDeep], needs: wet(at(pg, h).y + at(pg, h).h) })));
  washes(pg, $$('.skills-top .wash', el), C.blue, { tag: 'sk-top', needs: wet(at(pg, $('.skills-top', el)).y + 120) });
  $$('.skill-card.wash', el).forEach((card, i) => { const b = at(pg, card); washes(pg, [card], C.blue, { tag: 'sk' + i, needs: wet(b.y + 20) }); });
  const prof = $('.proficiency.wash', el);
  if (prof) { const b = at(pg, prof); washes(pg, [prof], C.blue, { tag: 'prof', needs: wet(b.y + 20) }); }
}

function story() {
  const el = $('#story'), pg = pages.story = new Paint.Painting(el, C.canvas), hs = $$('.paint', el);
  headings(pg, hs.map(h => ({ el: h, colors: [C.red, C.redLight, C.redDeep] })));
  washes(pg, $$('.story-top .wash', el), C.red, { tag: 'st-top', order: 1 });
  const rows = $$('.year', el).map(y => at(pg, y)), H = rows[0].h, w = pg.w, pts = [], far = Math.max(48, w * .04);
  rows.forEach((r, i) => {
    const y = r.y + H / 2, dir = i % 2 ? -1 : 1, a = dir > 0 ? far : w - far, b = w - a, n = Math.max(6, Math.min(24, Math.round(Math.abs(b - a) / 26))), gapX = Math.abs(b - a) / n;
    if (!i) for (let x = -H; x < a - gapX * .5; x += gapX) pts.push([x, y]);
    for (let k = 0; k <= n; k++) { const q = k / n; pts.push([a + (b - a) * q, y + Math.sin(q * 10 + i) * H * .03 * Math.sin(q * Math.PI)]); }
    if (i < rows.length - 1) {
      const nextY = rows[i + 1].y + H / 2, R = (nextY - y) / 2;
      for (let k = 1; k < 18; k++) { const t = k / 18 * Math.PI; pts.push([b + dir * Math.sin(t) * Math.min(R * .42, 68), y + R * (1 - Math.cos(t))]); }
    } else {
      for (let x = gapX; x < far + H + gapX; x += gapX) pts.push([b + dir * x, y]);
    }
  });
  let line; const make = () => line = line || new Paint.Stroke(pg, pts, { mode: 3, width: H * 1.02, body: 1.25, dry: 0, rag: .1, pal: [C.blue, C.green, C.red, C.rose, C.violet, C.blue], c: [C.blue] });
  const totalSpan = rows[rows.length - 1].y - rows[0].y + w;
  const cols = [C.blue, C.green, C.red, C.rose, C.violet, C.blue];
  let prev = [];
  rows.forEach((r, i) => {
    const frac = i === rows.length - 1 ? 1 : Math.min(1, ((r.y - rows[0].y) * 1.05 + w * .92) / (totalSpan * 1.15));
    const col = cols[i % cols.length];
    const t = job(pg, `story-band${i}`, i ? rows[i - 1].y : r.y, r.y + H, { order: 0, needs: prev, x: i % 2 ? pg.w : 0, steps: [S.part(pg, make, frac, 2600, col, H * 1.02)] });
    prev = [t];
    const li = $$('ol > li', el)[i];
    washes(pg, $$('.wash', li), i ? col : C.blue, { tag: 'y' + i, order: 1, needs: [t] });
  });
}

function creds() {
  const el = $('#credentials'), pg = pages.creds = new Paint.Painting(el, C.canvas);
  headings(pg, $$('.paint', el).map(h => ({ el: h, colors: [C.blue, C.blueLight, C.blueDeep] })));
  washes(pg, $$('.wash', el), C.blue, { order: 1 });
}

function hello() {
  const el = $('#hello'), pg = pages.hello = new Paint.Painting(el, C.yellow), plan = sunsetPlan(pg.w, pg.h), keep = [...$$('.paint', el), ...$$('.wash', el)].map(e => at(pg, e)), size = n => Math.ceil(n / (innerWidth < 760 ? 14 : 11));
  const lay = (name, list, n, speed, needs) => split(list, n).map((p, i) => { const ys = p.map(q => q.pts[0][1]); return job(pg, `sunset-${name}${i}`, Math.min(...ys), Math.max(...ys) + 20, { needs, order: 0, x: pg.x + p[0].pts[0][0], swarm: true, steps: p.map(q => S.stroke(pg, q.pts, q.o, speed)) }); });
  plan.top = plan.top.filter(q => !q.pts.some(([x, y]) => keep.some(b => x > b.x - 26 && x < b.x + b.w + 26 && y > b.y - 14 && y < b.y + b.h + 14)));
  const under = lay('under', plan.base[0], size(plan.base[0].length * 6), 4200, []), base = lay('base', plan.base[1], size(plan.base[1].length * 6), 4200, under), mid = lay('mid', plan.mid, size(plan.mid.length), 2700, base);
  lay('top', plan.top, size(plan.top.length), 1100, mid);
  const under2 = e => { const b = at(pg, e); return mid.filter(t => t.top - pg.y < b.y + b.h + 20 && t.bottom - pg.y > b.y - 20); };
  headings(pg, $$('.paint', el).map(h => ({ el: h, colors: [C.white, '#FFFFFF', '#FFE489'], needs: under2(h), order: 1, rule: '#FFFFFF' })));
  $$('.wash', el).forEach((w, i) => washes(pg, [w], C.yellow, { needs: under2(w), order: 1, tag: 'h' + i }));
}

/* ---- build, and rebuild when the window changes ---------------------- */
let width = 0;
function build() {
  width = root.clientWidth; Paint.clear(); Crew.reset(); Paint.resize(); Brushes.resize();
  hero(); about(); work(); skills(); story(); creds(); hello();
  Crew.hire('wide', 1); Crew.hire('pencil', 3); Crew.hire('brush', SITE.brushes - 1); swarmed = false;
  Crew.tasks.filter(t => t.redo).forEach(t => Crew.instant(t)); count();
}
let swarmed = false;
function count() { const [a, b] = Crew.progress(); $('#done').textContent = a; $('#total').textContent = b; }
Crew.changed = count;
let timer; addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(() => { if (root.clientWidth !== width || innerWidth > 820) build(); }, 220); });
$('#paint').addEventListener('webglcontextlost', e => e.preventDefault());
$('#paint').addEventListener('webglcontextrestored', () => { Paint.setup(); build(); });

function again() {
  finished.clear(); $$('.washed').forEach(e => { e.classList.remove('washed'); e.classList.add('wash'); e.style.removeProperty('--w'); });
  $$('.wash').forEach(e => e.style.removeProperty('--w')); root.classList.add('touring'); scrollTo(0, 0); build(); requestAnimationFrame(() => root.classList.remove('touring'));
}

/* ---- controls --------------------------------------------------------- */
const SPEEDS = [1, 2, .5]; let tour = qs.has('tour');
const pause = () => { Crew.state.paused = !Crew.state.paused; $('#pause').textContent = Crew.state.paused ? 'Resume' : 'Pause'; };
const speed = () => { Crew.state.speed = SPEEDS[(SPEEDS.indexOf(Crew.state.speed) + 1) % 3]; $('#speed').textContent = `${Crew.state.speed}×`.replace('0.5', '½'); };
const sound = () => { const on = Sound.toggle(); $('#sound').textContent = on ? 'Sound on' : 'Sound off'; $('#sound').setAttribute('aria-pressed', on); };
$('#pause').onclick = pause; $('#speed').onclick = speed; $('#sound').onclick = sound; $('#again').onclick = again;
addEventListener('keydown', e => {
  if (certDialog.open) {
    if (e.key === 'ArrowLeft') showCert(certIdx - 1);
    else if (e.key === 'ArrowRight') showCert(certIdx + 1);
    return;
  }
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.matches('input, button, a')) return;
  const k = e.key.toLowerCase();
  if (k === ' ' && e.target === document.body) { e.preventDefault(); pause(); } else if (k === 's') speed(); else if (k === 'm') sound(); else if (k === 'r') again(); else if (k === 'h') document.body.classList.toggle('clean'); else if (k === 't') tour = !tour; else if (k === 'f') document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen();
});
for (const n of ['wheel', 'touchstart', 'pointerdown']) addEventListener(n, () => tour = false, { passive: true });
addEventListener('pointermove', e => { Paint.lamp.tx = e.clientX / innerWidth; Paint.lamp.ty = e.clientY / innerHeight * .8 - .1; }, { passive: true });

/* hands-free tour */
let ty = 0, tv = 0;
function drive(dt) {
  if (!tour) { ty = scrollY; tv = 0; root.classList.remove('touring'); return; }
  root.classList.add('touring'); const max = root.scrollHeight - innerHeight; if (Math.abs(ty - scrollY) > 4) ty = scrollY;
  const want = Crew.waiting() ? 0 : innerHeight * .62; tv += (want - tv) * (1 - Math.exp(-dt * 3)); ty = Math.min(max, ty + tv * dt); scrollTo(0, ty);
  if (ty >= max - 1 && !Crew.waiting()) tour = false;
}
const bar = $('.bar'), secs = $$('main section'), links = $$('.bar nav a'); let lastY = 0;

/* ---- 3-pass back-and-forth layered brush-stroke role rotator -------- */
const rotBox = $('#roleRotator'), rotCanvas = $('#rotCanvas'), rotTool = $('#rotTool'), rotTip = $('#brTip'), rotSr = $('#rotSr');
const ROT_COLORS = [
  ['#101A86', '#1C2FD0', '#3352F2'],
  ['#065F46', '#0B7F5C', '#12A679'],
  ['#9A1B10', '#E5391B', '#FF6A3C'],
  ['#4C1D95', '#6432C4', '#8B5CF6'],
  ['#8F1540', '#D22B66', '#EE4B84'],
];
const ROT_HOLD = 2.1, ROT_PASS1 = 0.42, ROT_PASS2 = 0.42, ROT_PASS3 = 0.48;
const ROT_TOTAL = ROT_PASS1 + ROT_PASS2 + ROT_PASS3;
const ROT_W = 360, ROT_H = 56;
let rotCtx = null, rotIdx = 0, rotWait = 1.2, rotElapsed = -1, rotHover = false;

function easeIO(t) { return t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2; }

function setupRotCanvas() {
  if (!rotCanvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  rotCanvas.width = ROT_W * dpr;
  rotCanvas.height = ROT_H * dpr;
  rotCtx = rotCanvas.getContext('2d');
  rotCtx.scale(dpr, dpr);
}

// Draws one thick organic impasto paint swath with visible bristle grooves
function drawSwath(ctx, x0, x1, yMid, thick, color, alpha, seed) {
  const left = Math.min(x0, x1), right = Math.max(x0, x1);
  if (right - left < 2) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  const steps = 18;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, x = left + (right - left) * t;
    const rag = Math.sin(x * .19 + seed) * 2.1 + Math.cos(x * .41 + seed * 1.7) * 1.1;
    const y = yMid - thick / 2 + rag;
    if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  for (let i = steps; i >= 0; i--) {
    const t = i / steps, x = left + (right - left) * t;
    const rag = Math.cos(x * .23 + seed * 2.1) * 2.2 + Math.sin(x * .37 + seed) * 1.2;
    ctx.lineTo(x, yMid + thick / 2 + rag);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  // Bristle ridge highlights & grooves
  ctx.clip();
  for (let i = 0; i < 11; i++) {
    const ly = yMid - thick / 2 + (i + .5) / 11 * thick;
    ctx.beginPath();
    ctx.moveTo(left, ly + Math.sin(seed + i * 2.3) * 1.2);
    ctx.lineTo(right, ly + Math.cos(seed + i * 1.9) * 1.4);
    ctx.strokeStyle = i % 2 ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.16)';
    ctx.lineWidth = i % 3 === 0 ? 1.8 : 1.0;
    ctx.stroke();
  }
  ctx.restore();
}

function drawRotText(ctx, text, color) {
  ctx.save();
  ctx.font = '700 15px "Instrument Sans", system-ui, sans-serif';
  ctx.fillStyle = color;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  const label = text.toUpperCase();
  const maxW = ROT_W - 44;
  ctx.fillText(label, ROT_W / 2, ROT_H / 2 + 1, maxW);
  ctx.restore();
}

function renderRotator(elapsed) {
  if (!rotCtx || !Array.isArray(window.ROLES) || !window.ROLES.length) return;
  const ctx = rotCtx;
  ctx.clearRect(0, 0, ROT_W, ROT_H);
  const curPal = ROT_COLORS[rotIdx % ROT_COLORS.length];
  const nextIdx = (rotIdx + 1) % window.ROLES.length;
  const nextPal = ROT_COLORS[nextIdx % ROT_COLORS.length];
  const curText = window.ROLES[rotIdx];
  const nextText = window.ROLES[nextIdx];

  // Resting base coat (full layered brush plaque + crisp current text)
  drawSwath(ctx, 6, ROT_W - 6, ROT_H * .34, 24, curPal[0], .92, 1.1 + rotIdx);
  drawSwath(ctx, 8, ROT_W - 8, ROT_H * .66, 24, curPal[1], .95, 3.7 + rotIdx);
  drawSwath(ctx, 10, ROT_W - 10, ROT_H * .50, 26, curPal[2], .78, 6.2 + rotIdx);
  drawRotText(ctx, curText, '#FFFFFF');

  if (elapsed < 0) {
    rotTool.style.opacity = '0';
    return;
  }

  let bx = 0, by = ROT_H / 2, dir = 1, tipCol = nextPal[1];

  // Pass 1 (Left -> Right): upper undercoat stroke partially layering over old word
  const p1 = Math.min(1, elapsed / ROT_PASS1);
  if (p1 > 0) {
    const e1 = easeIO(p1);
    const xEnd = 6 + (ROT_W - 12) * e1;
    drawSwath(ctx, 6, xEnd, ROT_H * .33, 27, nextPal[0], .92, 11.4 + nextIdx);
    if (elapsed < ROT_PASS1) { bx = xEnd; by = ROT_H * .33; dir = 1; tipCol = nextPal[0]; }
  }

  // Pass 2 (Right -> Left): lower covering stroke layered back across the old word
  if (elapsed >= ROT_PASS1) {
    const p2 = Math.min(1, (elapsed - ROT_PASS1) / ROT_PASS2);
    const e2 = easeIO(p2);
    const xStart = (ROT_W - 6) - (ROT_W - 12) * e2;
    drawSwath(ctx, xStart, ROT_W - 6, ROT_H * .67, 29, nextPal[1], .98, 22.7 + nextIdx);
    if (elapsed < ROT_PASS1 + ROT_PASS2) { bx = xStart; by = ROT_H * .67; dir = -1; tipCol = nextPal[1]; }
  }

  // Pass 3 (Left -> Right): final thick smoothing coat + NEW WORD painted crisp behind bristles
  if (elapsed >= ROT_PASS1 + ROT_PASS2) {
    const p3 = Math.min(1, (elapsed - ROT_PASS1 - ROT_PASS2) / ROT_PASS3);
    const e3 = easeIO(p3);
    const xEnd = 8 + (ROT_W - 16) * e3;
    drawSwath(ctx, 8, xEnd, ROT_H * .50, 30, nextPal[2], .90, 34.1 + nextIdx);
    // Clip & reveal the new role strictly behind the passing brush tip
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, Math.max(0, xEnd - 4), ROT_H);
    ctx.clip();
    drawRotText(ctx, nextText, '#FFFFFF');
    ctx.restore();
    bx = xEnd; by = ROT_H * .50; dir = 1; tipCol = nextPal[2];
  }

  if (rotTip) rotTip.setAttribute('fill', tipCol);
  rotTool.style.opacity = '1';
  rotTool.style.left = (bx / ROT_W * 100).toFixed(2) + '%';
  rotTool.style.top = (by / ROT_H * 100).toFixed(2) + '%';
  rotTool.style.transform = dir > 0
    ? 'translate(-4px, -50%) rotate(-16deg)'
    : 'translate(-4px, -50%) scaleX(-1) rotate(-16deg)';
}

if (rotBox && rotCanvas && Array.isArray(window.ROLES) && window.ROLES.length > 1) {
  setupRotCanvas();
  renderRotator(-1);
  rotBox.addEventListener('pointerenter', () => { rotHover = true; });
  rotBox.addEventListener('pointerleave', () => { rotHover = false; });
}

function stepRotator(dt) {
  if (!rotCtx || !Array.isArray(window.ROLES) || window.ROLES.length < 2) return;
  if (Crew.state.paused) return;
  if (rotElapsed >= 0) {
    rotElapsed += dt;
    if (rotElapsed >= ROT_TOTAL) {
      rotElapsed = -1;
      rotIdx = (rotIdx + 1) % window.ROLES.length;
      if (rotSr) rotSr.textContent = window.ROLES[rotIdx];
      renderRotator(-1);
      rotWait = ROT_HOLD;
    } else {
      renderRotator(rotElapsed);
    }
    return;
  }
  if (rotHover) return;
  rotWait -= dt;
  if (rotWait <= 0) {
    rotElapsed = 0;
    renderRotator(0);
  }
}

function header() {
  const y = scrollY; let cur = secs[0]; for (const s of secs) if (s.offsetTop <= y + 60) cur = s;
  bar.classList.toggle('light', cur.dataset.ink === 'light'); bar.classList.toggle('moved', y > 60);
  if (Math.abs(y - lastY) > 6) { bar.classList.toggle('away', y > lastY && y > innerHeight * .4); lastY = y; }
  links.forEach(a => a.hash === '#' + cur.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}

build();
let last = performance.now();
function frame(t) {
  const dt = Math.min(.05, Math.max(.001, (t - last) / 1000)); last = t;
  drive(dt); Crew.update(dt);
  stepRotator(dt);
  if (!swarmed && !Crew.state.still && Crew.tasks.some(j => j.swarm && !j.done && j.top < scrollY + innerHeight * .9)) { swarmed = true; Crew.hire('brush', innerWidth < 760 ? 12 : SITE.swarm, { temp: true }); }
  Paint.render();
  const list = Crew.agents.filter(a => a.seen).map(a => ({ ...a, y: a.y - scrollY }));
  list.sort((a, b) => a.y - b.y);
  Brushes.draw(list);
  Sound.update(Crew.state.activity, t / 1000);
  header();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.Studio = { build, again, finished };
})();
