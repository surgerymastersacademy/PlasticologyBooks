// script.js — Plasticology 2nd Edition 2026
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};
let lang = new URLSearchParams(location.search).get('lang') || store.get('pb-lang') || (/^ar/i.test(navigator.language) ? 'ar' : 'en');
if (lang !== 'ar') lang = 'en';
const L = (en, ar) => (lang === 'ar' ? ar : en);
const color = v => `--c:var(--v${v})`;
const volOf = ch => (ch < BOOKS[1].first ? 1 : ch < BOOKS[2].first ? 2 : 3);
const chTitle = ch => { const b = BOOKS[volOf(ch) - 1]; return b.chapters[ch - b.first]; };
const isPhone = () => innerWidth < 700;

// ── Order links ──────────────────────────────────────────────────────────────
const orderUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(buildOrderMessage());
document.querySelectorAll('.js-order').forEach(a => { a.href = orderUrl; });
$('intro-pdf').addEventListener('click', () => openViewer(1, 'intro', 1, SERIES_INTRO_URL));

// ── Index explorer ───────────────────────────────────────────────────────────
let vol = 1;
let openCh = isPhone() ? null : BOOKS[0].show; // tablet and computer open on a rich chapter
const topicList = ch => '<ul class="tl">' + BOOK_INDEX[ch].map(([t, p]) => `<li><span>${esc(t)}</span><em>${p}</em></li>`).join('') + '</ul>'
  + `<button class="tl-more" type="button" data-samples="${volOf(ch)}">${L('See real pages from Volume ', 'شاهد صفحات حقيقية من الجزء ')}${volOf(ch)}</button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-samples]'); if (b) openViewer(+b.dataset.samples, 'samples', 1); });

function renderExplorer() {
  $('vols').innerHTML = BOOKS.map((b, i) => `
    <button class="vol" role="tab" type="button" data-v="${i + 1}" aria-selected="${vol === i + 1}" style="${color(i + 1)}">
      <img src="${b.cover}" alt="" width="66" height="95" loading="lazy">
      <span><b>${L('Volume', 'الجزء')} ${i + 1}</b><small dir="ltr">${esc(b.subtitle)}</small></span>
    </button>`).join('');
  const b = BOOKS[vol - 1];
  $('chapters').innerHTML = b.chapters.map((t, i) => {
    const ch = b.first + i, on = ch === openCh;
    return `<div class="ch" style="${color(vol)}">
      <button type="button" data-ch="${ch}" aria-expanded="${on}"><span>${ch}</span><span>${esc(t)}</span><em>p. ${CHAPTER_START[ch]}</em></button>
      ${on ? topicList(ch) : ''}</div>`;
  }).join('');
  $('topics').innerHTML = openCh ? `<h3 style="${color(vol)}">${openCh}. ${esc(chTitle(openCh))}</h3>${topicList(openCh)}` : '';
  $('topics').scrollTop = 0;
}
function showVolume(v, ch) {
  vol = v;
  openCh = ch ?? (isPhone() ? null : BOOKS[v - 1].show);
  renderExplorer();
  scrollToOpen();
}
// keep the open chapter visible inside the list (tablet and computer)
function scrollToOpen() {
  const n = openCh && $('chapters').querySelector(`[data-ch="${openCh}"]`);
  $('chapters').scrollTop = n ? n.offsetTop - $('chapters').offsetTop - 60 : 0;
}
$('vols').addEventListener('click', e => {
  const b = e.target.closest('[data-v]');
  if (!b) return;
  showVolume(+b.dataset.v);
  $('vols').querySelector(`[data-v="${vol}"]`).focus({ preventScroll: true });
});
$('chapters').addEventListener('click', e => {
  const b = e.target.closest('[data-ch]');
  if (!b) return;
  const ch = +b.dataset.ch, y = $('chapters').scrollTop;
  openCh = isPhone() && ch === openCh ? null : ch;
  renderExplorer();
  $('chapters').scrollTop = y;
  const n = $('chapters').querySelector(`[data-ch="${ch}"]`);
  n.focus({ preventScroll: true });
  if (isPhone() && n.getBoundingClientRect().top < 60) n.scrollIntoView();
});
$('fan').addEventListener('click', e => {
  const a = e.target.closest('[data-vol]');
  if (a) { clearSearch(); showVolume(+a.dataset.vol); }
});

// ── Search ───────────────────────────────────────────────────────────────────
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, '');
const wordsOf = s => s.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const ENTRIES = [];
BOOKS.forEach(b => b.chapters.forEach((t, j) => {
  const ch = b.first + j;
  ENTRIES.push({ t, ch, p: CHAPTER_START[ch], chapter: true, k: norm(t), kc: '' });
  BOOK_INDEX[ch].forEach(([topic, p]) => { if (topic !== t) ENTRIES.push({ t: topic, ch, p, k: norm(topic), kc: norm(t) }); });
}));
function search(q) {
  const words = wordsOf(norm(q)), out = [];
  if (!words.length) return out;
  for (const e of ENTRIES) {
    let score = 0;
    for (const w of words) {
      const i = e.k.indexOf(w);
      if (i >= 0) score += i === 0 || /[^a-z0-9]/.test(e.k[i - 1]) ? 3 : 1;
      else if (words.length > 1 && e.kc.includes(w)) score += 0.5; // matched through its chapter
      else { score = 0; break; }
    }
    if (score >= 1) out.push([score + (e.chapter ? 2 : 0) + (e.k.startsWith(words[0]) ? 1 : 0), e]);
  }
  return out.sort((a, b) => b[0] - a[0] || a[1].p - b[1].p).map(x => x[1]);
}
// typo tolerance: when nothing matches, swap each unknown word for the closest index word
let VOCAB;
function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      best = Math.min(best, cur[j]);
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}
function correct(q) {
  VOCAB ??= [...new Set(ENTRIES.flatMap(e => wordsOf(e.k)).filter(w => w.length > 3))];
  let changed = false;
  const fixed = wordsOf(norm(q)).map(w => {
    if (w.length < 4 || VOCAB.some(v => v.startsWith(w))) return w;
    const max = w.length >= 8 ? 2 : 1;
    let best = null, bd = max + 1;
    for (const v of VOCAB) { const d = lev(w, v, max); if (d < bd) { bd = d; best = v; } }
    if (best) { changed = true; return best; }
    return w;
  });
  return changed ? fixed.join(' ') : null;
}
function highlight(t, q) {
  const ws = wordsOf(q).filter(w => w.length > 1);
  if (!ws.length) return esc(t);
  return t.split(new RegExp('(' + ws.join('|') + ')', 'i')).map((x, i) => (i % 2 ? `<mark>${esc(x)}</mark>` : esc(x))).join('');
}
function runSearch() {
  const q = $('q').value.trim(), on = q.length > 1, box = $('results');
  box.hidden = !on;
  $('explorer').hidden = on;
  if (!on) { $('q-status').textContent = ''; return; }
  let r = search(q), hl = q;
  const fix = r.length ? null : correct(q);
  if (fix) { r = search(fix); hl = fix; }
  $('q-status').textContent = fix && r.length
    ? L(`Showing results for “${fix}”: ${r.length}`, `عرض نتائج «${fix}»: ${r.length}`)
    : r.length
    ? L(`${r.length} ${r.length === 1 ? 'entry' : 'entries'} in the index`, `عدد النتائج في الفهرس: ${r.length}`)
    : L('Not in the index under this name. Try another term or a shorter word.', 'لم نجد هذا الاسم في الفهرس. جرّب مصطلحًا آخر أو كلمة أقصر بالإنجليزية.');
  box.innerHTML = r.slice(0, 60).map(e => {
    const v = volOf(e.ch);
    return `<button class="res" type="button" data-go="${e.ch}" style="${color(v)}"><i></i>
      <span><b>${highlight(e.t, hl)}</b><small>Volume ${v}, chapter ${e.ch}${e.chapter ? '' : ': ' + esc(chTitle(e.ch))}</small></span>
      <em>p. ${e.p}</em></button>`;
  }).join('');
  box.scrollTop = 0;
}
function clearSearch() { $('q').value = ''; runSearch(); }
$('q').addEventListener('input', runSearch);
$('results').addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (!b) return;
  const ch = +b.dataset.go;
  clearSearch();
  showVolume(volOf(ch), ch);
  const n = $('chapters').querySelector(`[data-ch="${ch}"]`);
  n.focus({ preventScroll: true });
  if (isPhone()) n.scrollIntoView();
});
$('chips').innerHTML = POPULAR.map(p => `<button type="button">${p}</button>`).join('');
$('chips').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) { $('q').value = b.textContent; runSearch(); }
});
$('dock-search').addEventListener('click', () => $('q').focus({ preventScroll: true }));
document.addEventListener('keydown', e => {
  if (e.key === '/' && !$('viewer').open && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $('q').focus(); }
  if (e.key === 'Escape' && document.activeElement === $('q')) clearSearch();
});

// ── Loupe ────────────────────────────────────────────────────────────────────
const page = $('page'), lens = $('lens'), LENS_ZOOM = 2.1;
let cur = 0;
const pageSrc = p => `assets/page-v${p.vol}-${p.n}.webp`;
function showPage(i) {
  cur = i;
  const p = PAGES[i];
  $('page-img').src = pageSrc(p);
  $('page-img').alt = p.en;
  lens.style.backgroundImage = `url(${pageSrc(p)})`;
  $('page-title').textContent = L(p.en, p.ar);
  $('page-sub').textContent = L('From Volume ', 'من الجزء ') + p.vol;
  document.querySelectorAll('#thumbs button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
}
const hideLens = () => lens.classList.remove('on');
// lift: on touch the lens sits above the finger so it is not covered
function moveLens(x, y, lift) {
  const r = page.getBoundingClientRect(), px = x - r.left, py = y - r.top, d = lens.offsetWidth / 2 - 5;
  if (px < 0 || py < 0 || px > r.width || py > r.height) return hideLens();
  lens.style.left = px + 'px';
  lens.style.top = Math.max(d * 0.7, py - lift) + 'px';
  lens.style.backgroundSize = `${r.width * LENS_ZOOM}px ${$('page-img').offsetHeight * LENS_ZOOM}px`;
  lens.style.backgroundPosition = `${d - px * LENS_ZOOM}px ${d - py * LENS_ZOOM}px`;
  lens.classList.add('on');
}
page.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') moveLens(e.clientX, e.clientY, 0); });
page.addEventListener('pointerleave', hideLens);
let touch = null;
page.addEventListener('touchstart', e => {
  const t = e.touches[0];
  touch = { x: t.clientX, y: t.clientY, drag: false };
  moveLens(t.clientX, t.clientY, 70);
}, { passive: true });
page.addEventListener('touchmove', e => {
  if (!touch) return;
  const t = e.touches[0];
  if (!touch.drag) { // a vertical swipe still scrolls the page
    const dx = Math.abs(t.clientX - touch.x), dy = Math.abs(t.clientY - touch.y);
    if (dy > dx && dy > 8) { touch = null; hideLens(); return; }
    if (dx > 6) touch.drag = true;
  }
  if (touch.drag) { if (e.cancelable) e.preventDefault(); moveLens(t.clientX, t.clientY, 70); }
}, { passive: false });
page.addEventListener('touchend', e => { if (touch?.drag && e.cancelable) e.preventDefault(); touch = null; hideLens(); });
page.addEventListener('touchcancel', () => { touch = null; hideLens(); });
const openCurrent = () => openViewer(PAGES[cur].vol, 'samples', PAGES[cur].n);
page.addEventListener('click', openCurrent);
$('page-open').addEventListener('click', openCurrent);
$('thumbs').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) showPage(+b.dataset.i); });
$('pdfs').addEventListener('click', e => { const b = e.target.closest('[data-pdf]'); if (b) openViewer(+b.dataset.vol, b.dataset.pdf, 1); });

// ── Full-screen viewer (pdf.js loads only when opened) ───────────────────────
const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const TABS = { samples: ['samplesUrl', 'Samples', 'عينات'], index: ['indexUrl', 'Index', 'الفهرس'], intro: ['introUrl', 'Intro', 'المقدمة'] };
let libPromise = null, doc = null, pg = 1, zoomed = false, curVol = 1, job = 0;
function loadLib() {
  libPromise ||= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = PDFJS + 'pdf.min.js';
    s.onload = () => { pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; resolve(pdfjsLib); };
    s.onerror = () => { libPromise = null; reject(new Error('pdf.js did not load')); };
    document.head.append(s);
  });
  return libPromise;
}
// Two facing pages on wide landscape screens, one page on phones and portrait tablets
const span = () => (!zoomed && innerWidth >= 1000 && innerWidth > innerHeight ? 2 : 1);

async function openViewer(v, tab, n, src) {
  const me = ++job, url = src || BOOKS[v - 1][TABS[tab][0]];
  curVol = v; pg = n; zoomed = false; doc = null;
  $('v-title').textContent = L('Volume ', 'الجزء ') + v;
  $('v-pages').innerHTML = '';
  $('v-count').textContent = '';
  $('v-prev').disabled = $('v-next').disabled = true;
  $('v-tabs').innerHTML = Object.entries(TABS).map(([k, x]) => `<button type="button" data-tab="${k}" aria-pressed="${k === tab}">${L(x[1], x[2])}</button>`).join('');
  if (!$('viewer').open) { $('viewer').showModal(); document.body.style.overflow = 'hidden'; }
  const progress = p => { if (me === job) $('v-msg').textContent = L('Loading pages', 'جارٍ تحميل الصفحات') + (p ? ` ${p}%` : '…'); };
  progress();
  try {
    const lib = await loadLib(), task = lib.getDocument(url);
    task.onProgress = x => { if (x.total && !doc) progress(Math.min(100, Math.round(x.loaded / x.total * 100))); };
    const d = await task.promise;
    if (me !== job) return;
    doc = d;
    await draw();
  } catch (err) {
    console.error(err);
    if ($('viewer').open && !$('v-pages').children.length) $('v-msg').textContent = L('These pages did not load. Please try again in a moment.', 'تعذّر تحميل الصفحات. حاول مرة أخرى بعد قليل.');
  }
}
async function draw() {
  if (!doc) return;
  const me = ++job, d = doc, box = $('v-body'), s = span(), out = [];
  pg = Math.max(1, Math.min(pg, d.numPages));
  for (let i = pg; i < pg + s && i <= d.numPages; i++) {
    const p = await d.getPage(i), base = p.getViewport({ scale: 1 });
    const w = (box.clientWidth - 20) / s - 6, h = box.clientHeight - 20;
    let scale = innerWidth < innerHeight ? w / base.width : Math.min(w / base.width, h / base.height);
    if (zoomed) scale = Math.max(scale * 1.9, innerWidth < innerHeight ? 0 : w * 0.8 / base.width);
    const dpr = Math.min(devicePixelRatio || 1, 2), vp = p.getViewport({ scale: scale * dpr }), c = document.createElement('canvas');
    c.width = vp.width; c.height = vp.height;
    c.style.width = vp.width / dpr + 'px'; c.style.height = vp.height / dpr + 'px';
    await p.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
    stamp(c);
    if (me !== job) return;
    out.push(c);
  }
  $('v-msg').textContent = '';
  $('v-pages').replaceChildren(...out);
  box.scrollTop = 0; box.scrollLeft = 0;
  const last = pg + out.length - 1;
  $('v-count').textContent = (last > pg ? `${pg}–${last}` : pg) + ' / ' + d.numPages;
  $('v-prev').disabled = pg <= 1;
  $('v-next').disabled = last >= d.numPages;
  $('v-zoom').textContent = zoomed ? '－' : '＋';
  $('v-zoom').setAttribute('aria-pressed', zoomed);
}
function turn(dir) {
  if (!doc) return;
  const n = pg + dir * span();
  if (n > doc.numPages || (dir < 0 && pg === 1)) return;
  pg = Math.max(1, n);
  draw();
}
$('v-prev').onclick = () => turn(-1);
$('v-next').onclick = () => turn(1);
$('v-zoom').onclick = () => { zoomed = !zoomed; draw(); };
$('v-close').onclick = () => $('viewer').close();
$('viewer').addEventListener('close', () => { document.body.style.overflow = ''; job++; doc = null; });
$('v-tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) openViewer(curVol, b.dataset.tab, 1); });
$('viewer').addEventListener('keydown', e => { if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); });
let swipe = null;
$('v-body').addEventListener('touchstart', e => { swipe = e.touches.length === 1 && !zoomed ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
$('v-body').addEventListener('touchend', e => {
  if (!swipe) return;
  const dx = e.changedTouches[0].clientX - swipe[0], dy = e.changedTouches[0].clientY - swipe[1];
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) turn(dx < 0 ? 1 : -1);
});
let resizeTimer, lastW = innerWidth;
addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if ($('viewer').open) draw();
    if ((lastW < 700) !== isPhone()) { if (!isPhone() && !openCh) openCh = BOOKS[vol - 1].show; renderExplorer(); }
    lastW = innerWidth;
  }, 200);
});

// ── Videos: YouTube loads only after a tap ───────────────────────────────────
$('vids').addEventListener('click', e => {
  const b = e.target.closest('.fr:not(.on)');
  if (!b) return;
  const v = VIDEOS[b.dataset.i], d = document.createElement('div');
  d.className = 'fr on';
  d.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1" title="${esc(v.ar)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  b.replaceWith(d);
});

// ── Language ─────────────────────────────────────────────────────────────────
const english = new Map();
document.querySelectorAll('[data-ar]').forEach(n => english.set(n, n.textContent));
const linkList = a => a.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener"><bdi>${esc(t)}</bdi></a>`).join('');
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = L('ltr', 'rtl');
  english.forEach((t, n) => { n.textContent = L(t, n.dataset.ar); });
  document.querySelectorAll('[data-href-ar]').forEach(a => { a.dataset.hrefEn ||= a.href; a.href = L(a.dataset.hrefEn, a.dataset.hrefAr); });
  $('lang').textContent = L('عربي', 'English');
  $('lang').lang = L('ar', 'en');
  $('thumbs').innerHTML = PAGES.map((p, i) => `<button type="button" data-i="${i}" aria-label="${esc(L(p.en, p.ar))}"><img src="${pageSrc(p)}" alt="" loading="lazy"></button>`).join('');
  $('pdfs').innerHTML = BOOKS.map((b, i) => `<div><b>${L('Volume', 'الجزء')} ${i + 1}</b>${Object.entries(TABS).map(([k, x]) => `<button type="button" data-vol="${i + 1}" data-pdf="${k}">${L(x[1], x[2])}</button>`).join('')}</div>`).join('');
  $('newlist').innerHTML = NEW_TOPICS.map(t => `<li>${esc(t)}</li>`).join('');
  $('feats').innerHTML = FEATURES.map(f => `<li><b>${f.n}</b><span>${L(f.en, f.ar)}</span></li>`).join('');
  $('vids').innerHTML = VIDEOS.map((v, i) => `<div class="vid"><button class="fr" type="button" data-i="${i}" aria-label="${esc(L(v.en, v.ar))}"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy"></button><h3>${L(v.en, v.ar)}</h3></div>`).join('');
  $('revs').innerHTML = REVIEWS.map(r => `<article class="rev" lang="ar" dir="rtl"><p>${esc(r.quote)}</p><footer><b>${esc(r.name)}</b> ${esc(r.from)}</footer></article>`).join('');
  $('faqs').innerHTML = FAQ.map(f => `<details><summary>${esc(L(f.q, f.qa))}</summary><p>${esc(L(f.a, f.aa))}</p></details>`).join('');
  $('community').innerHTML = linkList(COMMUNITY);
  $('platforms').innerHTML = linkList(PLATFORMS);
  renderExplorer();
  showPage(cur);
  runSearch();
}
$('lang').addEventListener('click', () => { lang = L('ar', 'en'); store.set('pb-lang', lang); applyLang(); });
applyLang();

// Protection: pages are for reading here, not for saving. A logo is drawn into every rendered page,
// and right-click, drag and printing are blocked on book pages. The study material lives on our platforms.
const MARK = new Image(); MARK.src = 'assets/logo.webp';
function stamp(c) {
  if (!MARK.complete || !MARK.naturalWidth) return;
  const x = c.getContext('2d'), w = c.width * 0.42, h = w * MARK.naturalHeight / MARK.naturalWidth;
  x.save(); x.globalAlpha = 0.1; x.drawImage(MARK, (c.width - w) / 2, (c.height - h) / 2, w, h);
  x.globalAlpha = 0.5; x.font = `700 ${Math.round(c.width / 46)}px sans-serif`; x.fillStyle = '#1B2A4A'; x.textAlign = 'center';
  x.fillText('plasticologybooks.surgerymastersacademy.com', c.width / 2, c.height - c.width / 40); x.restore();
}
const guarded = e => e.target.closest('#viewer, #page, #thumbs, .look');
document.addEventListener('contextmenu', e => { if (guarded(e)) e.preventDefault(); });
document.addEventListener('dragstart', e => { if (guarded(e)) e.preventDefault(); });
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && /^[sp]$/i.test(e.key) && $('viewer').open) e.preventDefault();
});
