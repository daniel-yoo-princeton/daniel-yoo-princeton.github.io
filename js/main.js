'use strict';

/* =====================================================================
   DATA: edit these arrays; the layout follows.
   ===================================================================== */

/* Astrophotography. One source for the gallery, the lightbox and every
   place an integration time is quoted on the page (data-astro-time="id").
   filters: null = not stated yet, the row is left out of the lightbox. */
const ASTRO = [
  // TODO(Daniel): confirm the true Western Veil integration time. The site used to say both "5–6 hours" and "7 h".
  // TODO(Daniel): filters for Western Veil.
  { id: 'veilw', file: 'a_veilw', w: 2200, h: 1192, target: 'Western Veil Nebula', scope: 'DBS-114 V2', filters: null, time: '7 h',
    alt: 'Western Veil Nebula: red and teal filaments of a supernova remnant arcing across a dense star field, imaged with DBS-114 V2' },
  { id: 'sh2124', file: 'a_sh2124', w: 1200, h: 667, target: 'Sh2-124', scope: 'DBS-150', filters: 'SHO', time: '72 h',
    alt: 'Sh2-124 emission nebula: a gold and green core crossed by dark dust lanes inside blue gas, imaged with DBS-150' },
  { id: 'wolf', file: 'a_wolf', w: 1200, h: 630, target: 'vdB 152', scope: 'DBS-150', filters: 'HaLRGB', time: '56 h',
    alt: 'vdB 152 Wolf\'s Cave Nebula: a tan dust column tipped with a blue reflection nebula, with a faint red filament beside it, imaged with DBS-150' },
  { id: 'leo', file: 'a_leo', w: 1200, h: 666, target: 'Leo Triplet', scope: 'DBS-150', filters: 'HaLRGB', time: '54 h',
    alt: 'Leo Triplet: three spiral galaxies, one edge-on with a dark dust lane, and a faint tidal tail, imaged with DBS-150' },
  { id: 'simeis', file: 'a_simeis', w: 1200, h: 654, target: 'Simeis 147', scope: 'DBS-150', filters: 'HOO', time: '35 h',
    alt: 'Simeis 147 supernova remnant: a web of thin red and blue filaments across the frame, imaged with DBS-150' },
  // TODO(Daniel): filters for Gecko Nebula.
  { id: 'gecko', file: 'a_red114', w: 1200, h: 691, target: 'Gecko Nebula', scope: 'DBS-114', filters: null, time: '33 h',
    alt: 'Gecko Nebula: a small bright-rimmed dark cloud at the edge of a broad red hydrogen glow, imaged with DBS-114' },
  { id: 'sh291', file: 'a_sh291', w: 1200, h: 664, target: 'Sh2-91', scope: 'DBS-150', filters: 'HOO', time: '32 h',
    alt: 'Sh2-91 supernova remnant: long, thin red and teal shock filaments running across a star field, imaged with DBS-150' },
  { id: 'angel', file: 'a_angel', w: 1200, h: 677, target: 'NGC 2170', scope: 'DBS-150', filters: 'LRGB', time: '24 h',
    alt: 'NGC 2170: blue reflection nebulae and pink emission patches set in brown dust, imaged with DBS-150' },
  { id: 'sh2188', file: 'a_sh2188', w: 1200, h: 659, target: 'Sh2-188', scope: 'DBS-150', filters: 'HSO', time: '24 h',
    alt: 'Sh2-188 planetary nebula: a red and orange shell, brighter along one curved edge, imaged with DBS-150' },
  { id: 'tadpole', file: 'a_tadpole', w: 1200, h: 662, target: 'IC 410 Tadpole', scope: 'DBS-114', filters: 'SHO', time: '19 h',
    alt: 'IC 410 Tadpole Nebula: a blue core ringed by orange gas, with the two tadpole-shaped dust streamers, imaged with DBS-114' },
  // TODO(Daniel): filters for M57.
  { id: 'ring', file: 'a_ring', w: 1088, h: 612, target: 'M57 Ring Nebula', scope: 'DBS-150', filters: null, time: '17 h',
    alt: 'M57 Ring Nebula: a bright teal and red ring surrounded by its faint outer halo, imaged with DBS-150' },
  { id: 'rosette', file: 'a_rosette', w: 1200, h: 666, target: 'Rosette Nebula', scope: 'DBS-150', filters: 'SHO', time: '15 h',
    alt: 'Rosette Nebula: the central star cluster in a blue cavity ringed by orange gas and dark globules, imaged with DBS-150' },
  { id: 'flaming', file: 'a_flaming', w: 1200, h: 678, target: 'Flaming Star', scope: 'DBS-114', filters: 'HSS', time: '5 h',
    alt: 'Flaming Star Nebula: curling red hydrogen filaments around a bright star, imaged with DBS-114' },
];

/* Engineering drawings. The Drawings section and its nav link stay hidden
   while this array is empty. One entry per sheet, for example:
   { project: 'DBS-114', title: 'Spider assembly', src: 'assets/drawings/dbs-114.png', w: 3300, h: 2550,
     alt: 'DBS-114 spider assembly drawing: three views with dimensions and tolerances' }
   { project: 'Mount', title: 'Wedge plate', src: 'assets/drawings/mount.pdf', thumb: 'assets/drawings/mount-thumb.png',
     w: 3300, h: 2550, alt: '...' }
   PNG/JPG/WebP open as an image; a .pdf opens in a frame (give it a thumb so the card has a picture). */
const DRAWINGS = [];

/* Before/after sliders. Add the two image files, then set enabled: true.
   A slider whose images are missing or broken stays hidden, so nothing on the
   page breaks. Mount point in index.html: id="cmp-<id>". */
const SLIDERS = [
  { id: 'm51', enabled: false, w: 1600, h: 900,
    // TODO(Daniel): export both M51 crops at the same size (1600×900) and framing.
    before: { src: 'img/compare/m51_commercial8.jpg', label: 'Commercial 8-inch f/4', alt: 'M51 imaged with the commercial 8-inch f/4' },
    after:  { src: 'img/compare/m51_dbs150.jpg', label: 'DBS-150', alt: 'M51 imaged with DBS-150' },
    caption: 'M51: commercial 8-inch f/4 against DBS-150, same camera and conditions.' },
  { id: 'm16', enabled: false, w: 1600, h: 900,
    // TODO(Daniel): export both M16 crops at the same size (1600×900) and framing.
    before: { src: 'img/compare/m16_commercial8.jpg', label: 'Commercial 8-inch f/4', alt: 'M16 imaged with the commercial 8-inch f/4' },
    after:  { src: 'img/compare/m16_dbs150.jpg', label: 'DBS-150', alt: 'M16 imaged with DBS-150' },
    caption: 'M16: commercial 8-inch f/4 against DBS-150, same camera and conditions.' },
  { id: 'guiding', enabled: false, w: 1600, h: 600,
    // TODO(Daniel): two PHD2 graph screenshots at the same size (1600×600) and the same vertical scale.
    before: { src: 'img/compare/guiding_before.png', label: 'Before · 1.8″ RMS', alt: 'PHD2 guiding graph on the original mount, about 1.8 arcseconds total RMS' },
    after:  { src: 'img/compare/guiding_after.png', label: 'After · 0.8″ RMS', alt: 'PHD2 guiding graph after the redesign, about 0.8 arcseconds total RMS' },
    caption: 'PHD2 guiding graph before and after the redesign.' },
];

/* CORVUS-114 3D model. Export the GLB to src, then set enabled: true.
   The static render stays if the file is missing or fails to load. */
const MODEL = {
  enabled: false, // TODO(Daniel): set true once assets/models/corvus-114.glb is in the repo
  src: 'assets/models/corvus-114.glb',
  lib: 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js',
  alt: 'Interactive 3D model of the CORVUS-114 exploded assembly',
  caption: 'Exploded assembly in 3D. Drag to rotate.',
};

/* Charts. The same numbers are written out in the notes under each chart in index.html. */
const GUIDING = [ // [step, total RMS in arcseconds]
  ['DBS-114 first light on the original mount', 1.8],
  ['Shorter dec-to-RA lever arm + precision gearboxes', 1.0],
  ['Carbon fiber sandwich wedge adapter', 0.8],
];
// TODO(Daniel): replace with exact thrust-stand values if you have the logs. These are the approximate chart readings.
const THRUST = [ // [prop, grams on 3S, grams on 4S or null]
  ['7×3.5×3 prop', 690, 1010],
  ['9×4.7×2 prop', 930, 995],
  ['8×6×2 prop', 600, null],
];
const THRUST_SCALE_G = 1100; // g, full bar width

const SWIPE_MIN_PX = 50;     // px, horizontal travel that counts as a swipe in the lightbox
const LAZY_MARGIN = '600px'; // how far ahead of the viewport sliders and the 3D model start loading

/* ===================================================================== */

const $ = (s, r = document) => r.querySelector(s);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function whenNear(el, fn) {
  if (!('IntersectionObserver' in window)) { fn(); return; }
  const io = new IntersectionObserver(es => {
    if (es.some(e => e.isIntersecting)) { io.disconnect(); fn(); }
  }, { rootMargin: LAZY_MARGIN });
  io.observe(el);
}

// HEAD request on a web server; on file:// (opening index.html directly) fall back to an image probe.
function exists(url, isImage) {
  if (location.protocol.startsWith('http')) {
    return fetch(url, { method: 'HEAD' }).then(r => r.ok).catch(() => false);
  }
  if (!isImage) return Promise.resolve(false);
  return new Promise(res => { const i = new Image(); i.onload = () => res(true); i.onerror = () => res(false); i.src = url; });
}

/* ---------- charts ---------- */
function charts() {
  const g = $('#gbars');
  if (g) {
    const max = GUIDING[0][1];
    g.innerHTML = GUIDING.map(([t, v], i) =>
      `<div class="bar${i === GUIDING.length - 1 ? ' last' : ''}"><div><p>${esc(t)}</p><i style="width:${(v / max * 100).toFixed(1)}%"></i></div><b>${v.toFixed(1)}″</b></div>`).join('');
  }
  const t = $('#tchart');
  if (t) {
    const row = (cls, cell, v) => `<div class="tr${cls}"><span>${cell}</span><i style="width:${(v / THRUST_SCALE_G * 100).toFixed(1)}%"></i><b>~${v}</b></div>`;
    t.innerHTML = THRUST.map(([n, a, b]) =>
      `<div class="tg"><p>${esc(n)}</p>${row('', '3S', a)}${b ? row(' s4', '4S', b) : ''}</div>`).join('');
  }
}

/* ---------- lightbox (gallery + drawings) ---------- */
const lightbox = (() => {
  let dlg, stage, cap, count, items = [], idx = 0, startX = null, startY = null;

  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'lb';
    dlg.setAttribute('aria-label', 'Image viewer');
    dlg.innerHTML =
      `<div class="lb-in"><div class="lb-bar"><span class="lb-count" aria-hidden="true"></span><button type="button" class="lb-close">Close</button></div>` +
      `<div class="lb-stage"><button type="button" class="lb-prev" aria-label="Previous">‹</button><div class="lb-media" style="display:contents"></div><button type="button" class="lb-next" aria-label="Next">›</button></div>` +
      `<div class="lb-cap" aria-live="polite"></div></div>`;
    document.body.appendChild(dlg);
    stage = $('.lb-stage', dlg); cap = $('.lb-cap', dlg); count = $('.lb-count', dlg);
    $('.lb-close', dlg).onclick = () => dlg.close();
    $('.lb-prev', dlg).onclick = () => go(-1);
    $('.lb-next', dlg).onclick = () => go(1);
    dlg.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      else if (e.key === 'Home') { e.preventDefault(); show(0); }
      else if (e.key === 'End') { e.preventDefault(); show(items.length - 1); }
    });
    // click on the dark area around the picture closes
    stage.addEventListener('click', e => { if (e.target === stage) dlg.close(); });
    // swipe left/right on touch screens
    stage.addEventListener('pointerdown', e => { startX = e.clientX; startY = e.clientY; });
    stage.addEventListener('pointerup', e => {
      if (startX === null) return;
      const dx = e.clientX - startX, dy = e.clientY - startY; startX = null;
      if (Math.abs(dx) > SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
    });
    stage.addEventListener('pointercancel', () => { startX = null; });
    dlg.addEventListener('close', () => { $('.lb-media', dlg).innerHTML = ''; });
  }

  function go(d) { if (items.length > 1) show((idx + d + items.length) % items.length); }

  function show(i) {
    idx = i;
    const it = items[i], media = $('.lb-media', dlg);
    if (/\.pdf$/i.test(it.src)) {
      media.innerHTML = `<iframe src="${esc(it.src)}" title="${esc(it.title)}"></iframe>`;
    } else {
      media.innerHTML = `<picture>${it.webp ? `<source type="image/webp" srcset="${esc(it.webp)}">` : ''}<img src="${esc(it.src)}" alt="${esc(it.alt || it.title)}" width="${it.w}" height="${it.h}" decoding="async" draggable="false"></picture>`;
    }
    const multi = items.length > 1;
    $('.lb-prev', dlg).hidden = $('.lb-next', dlg).hidden = !multi;
    count.textContent = multi ? `${i + 1} / ${items.length}` : '';
    cap.innerHTML = `<h3>${esc(it.title)}</h3><dl>` +
      it.meta.filter(m => m[1]).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('') + `</dl>` +
      (/\.pdf$/i.test(it.src) ? `<a href="${esc(it.src)}" target="_blank" rel="noopener">Open PDF in a new tab</a>` : '');
  }

  return {
    open(list, i) {
      if (!dlg) build();
      if (typeof dlg.showModal !== 'function') { location.href = list[i].src; return; } // very old browsers: open the file
      items = list; show(i); dlg.showModal();
    },
  };
})();

/* ---------- astro gallery + shared integration times ---------- */
function gallery() {
  document.querySelectorAll('[data-astro-time]').forEach(el => {
    const a = ASTRO.find(x => x.id === el.dataset.astroTime);
    if (a) el.textContent = a.time;
  });

  const el = $('#astro-grid');
  if (!el) return;
  const items = ASTRO.map(a => ({
    src: `img/${a.file}.jpg`, webp: `img/${a.file}.webp`, w: a.w, h: a.h, alt: a.alt, title: a.target,
    meta: [['Telescope', a.scope], ['Filters', a.filters], ['Integration', a.time]],
  }));
  el.innerHTML = ASTRO.map((a, i) => {
    const sizes = i === 0 ? '(max-width:860px) 100vw, 50vw' : '(max-width:860px) 50vw, 25vw';
    const mid = a.file === 'a_veilw' ? `img/${a.file}-1280.webp 1280w, ` : '';
    return `<figure${i === 0 ? ' class="hero"' : ''}><a class="plate" href="img/${a.file}.jpg" data-i="${i}" aria-label="${esc(a.target)}: open larger view">` +
      `<picture><source type="image/webp" srcset="img/${a.file}-640.webp 640w, ${mid}img/${a.file}.webp ${a.w}w" sizes="${sizes}">` +
      `<img src="img/${a.file}.jpg" alt="${esc(a.alt)}" width="${a.w}" height="${a.h}" loading="lazy" decoding="async"></picture></a>` +
      `<figcaption><b>${esc(a.target)}</b>${esc([a.scope, a.filters, a.time].filter(Boolean).join(' · '))}</figcaption></figure>`;
  }).join('');
  el.addEventListener('click', e => {
    const a = e.target.closest('a[data-i]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    lightbox.open(items, +a.dataset.i);
  });
}

/* ---------- drawings ---------- */
function drawings() {
  const sec = $('#drawings'), grid = $('#dwg-grid');
  if (!sec || !grid || !DRAWINGS.length) return;
  const items = DRAWINGS.map(d => ({ src: d.src, w: d.w, h: d.h, alt: d.alt, title: `${d.project}: ${d.title}`, meta: [] }));
  grid.innerHTML = DRAWINGS.map((d, i) => {
    const pic = d.thumb || (/\.pdf$/i.test(d.src) ? null : d.src);
    return `<button type="button" class="dwg" data-i="${i}" aria-label="${esc(d.project)}, ${esc(d.title)}: open drawing">` +
      (pic ? `<div class="th"><img src="${esc(pic)}" alt="${esc(d.alt || '')}" width="${d.w}" height="${d.h}" loading="lazy" decoding="async"></div>`
           : `<div class="th none">PDF</div>`) +
      `<div class="tx"><span>${esc(d.project)}</span><b>${esc(d.title)}</b></div></button>`;
  }).join('');
  grid.addEventListener('click', e => {
    const b = e.target.closest('button[data-i]');
    if (b) lightbox.open(items, +b.dataset.i);
  });
  sec.hidden = false;
  document.querySelectorAll('[data-nav="drawings"]').forEach(a => { a.hidden = false; });
}

/* ---------- before/after sliders ---------- */
function sliders() {
  SLIDERS.forEach(s => {
    const fig = document.getElementById(`cmp-${s.id}`);
    if (!fig || !s.enabled) return;
    whenNear(fig.parentElement, async () => {
      const ok = await Promise.all([exists(s.before.src, true), exists(s.after.src, true)]);
      if (!ok.every(Boolean)) return;
      const img = (o, cls) => `<img class="${cls}" src="${esc(o.src)}" alt="${esc(o.alt)}" width="${s.w}" height="${s.h}" loading="lazy" decoding="async" draggable="false">`;
      fig.innerHTML =
        `<div class="cmp" style="aspect-ratio:${s.w}/${s.h}">${img(s.after, 'cmp-a')}${img(s.before, 'cmp-b')}` +
        `<span class="cmp-tag b">${esc(s.before.label)}</span><span class="cmp-tag a">${esc(s.after.label)}</span><span class="cmp-line"></span>` +
        `<input type="range" min="0" max="100" value="50" step="1" aria-label="${esc(s.caption)} Slider position: left side shows ${esc(s.before.label)}, right side shows ${esc(s.after.label)}"></div>` +
        `<figcaption>${esc(s.caption)} Drag, or focus and use the arrow keys.</figcaption>`;
      const box = $('.cmp', fig), range = $('input', fig);
      const set = v => { v = Math.max(0, Math.min(100, v)); box.style.setProperty('--pos', v + '%'); range.value = v; };
      const fromPointer = e => { const r = box.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
      range.addEventListener('input', () => set(+range.value));
      box.addEventListener('pointerdown', e => { box.setPointerCapture(e.pointerId); fromPointer(e); range.focus({ preventScroll: true }); });
      box.addEventListener('pointermove', e => { if (box.hasPointerCapture(e.pointerId)) fromPointer(e); });
      // a broken image after the check (bad file) hides the slider again
      fig.querySelectorAll('img').forEach(i => i.addEventListener('error', () => { fig.hidden = true; }));
      fig.hidden = false;
    });
  });
}

/* ---------- CORVUS-114 3D viewer ---------- */
function viewer() {
  const box = $('#corvus-viewer');
  if (!box || !MODEL.enabled) return;
  whenNear(box, async () => {
    if (!(await exists(MODEL.src, false))) return;
    const fail = () => { box.classList.remove('on'); box.querySelectorAll('model-viewer,.mv-zoom').forEach(n => n.remove()); if (capEl && capText) capEl.textContent = capText; };
    const capEl = $('#corvus-cap'), capText = capEl && capEl.textContent;

    const lib = document.createElement('script');
    lib.type = 'module'; lib.src = MODEL.lib; lib.onerror = fail;
    document.head.appendChild(lib);

    const mv = document.createElement('model-viewer');
    const attrs = {
      src: MODEL.src, alt: MODEL.alt, 'camera-controls': '', 'touch-action': 'pan-y', 'disable-zoom': '',
      'interaction-prompt': 'none', 'shadow-intensity': '0.6', loading: 'eager', reveal: 'auto',
    };
    if (!reduceMotion) { attrs['auto-rotate'] = ''; attrs['auto-rotate-delay'] = '1500'; }
    Object.entries(attrs).forEach(([k, v]) => mv.setAttribute(k, v));
    mv.addEventListener('load', () => { box.classList.add('on'); if (capEl) capEl.textContent = MODEL.caption; });
    mv.addEventListener('error', fail);

    // wheel zoom is off by default so scrolling the page never gets trapped in the viewer
    const zoom = document.createElement('button');
    zoom.type = 'button'; zoom.className = 'mv-zoom'; zoom.setAttribute('aria-pressed', 'false'); zoom.textContent = 'Zoom: off';
    zoom.onclick = () => {
      const on = mv.hasAttribute('disable-zoom');
      mv.toggleAttribute('disable-zoom', !on);
      zoom.setAttribute('aria-pressed', String(on)); zoom.textContent = on ? 'Zoom: on' : 'Zoom: off';
    };
    box.append(mv, zoom);
  });
}

charts();
gallery();
drawings();
sliders();
viewer();
