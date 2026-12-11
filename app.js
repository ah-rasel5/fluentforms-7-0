/* Fluent Forms — new UI showcase. Lenis + GSAP (ScrollTrigger, SplitText). */
(() => {
const CH = window.CHAPTERS, FE = window.FEATURES;
const qs = (s, el = document) => el.querySelector(s), qsa = (s, el = document) => [...el.querySelectorAll(s)];
const STATIC = new URLSearchParams(location.search).has('static') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOBILE = matchMedia('(max-width: 760px)').matches;
const TOUCH = matchMedia('(hover: none)').matches;
const pad = n => String(n).padStart(2, '0');
const byCh = k => FE.filter(f => f.ch === k);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* layout per chapter (rest features after the framework feature) */
const LAYOUT = { home:'scrolly', create:'track', fields:'flip3', configure:'stack', design:'lens', notify:'blinds', publish:'depth',
  payments:'track', entries:'scrolly', integrations:'lens3', security:'depth', modules:'blinds', developer:'flip', tools:'stack' };

/* ---------- BUILD ---------- */
const ba = f => `<div class="ba"><b class="tb">Before</b><span class="bb">${esc(f.before)}</span><b class="bn">Now</b><span>${esc(f.now)}</span></div>`;
const fid = f => FE.indexOf(f);

function framework(f, i, flip) {
  return `<div class="fw ${flip ? 'flip' : ''}">
    <h3 class="fw-title"><small>Featured change</small>${esc(f.title)}</h3>
    <div class="fw-row">
      <figure class="shot old" data-lb="${fid(f)}"><span class="tag">Before</span><div class="frame"><img loading="lazy" src="${f.old}" alt="${esc(f.title)}, old interface"></div></figure>
      <div class="fw-desc"><span class="lbl">Before</span><p>${esc(f.before)}</p></div>
    </div>
    <svg class="fw-line" height="200"><path class="ghost"/><path class="draw"/><circle r="7"/></svg>
    <div class="fw-now">
      <div class="fw-now-text"><div><span class="lbl">Now</span><p>${esc(f.now)}</p></div><span class="zoom-hint">${TOUCH ? 'Tap to compare' : 'Click to compare'} ⤢</span></div>
      <figure class="big" data-lb="${fid(f)}"><div class="chrome"><i></i><i></i><i></i><span>Fluent Forms · ${esc(f.title)}</span></div><div class="frame"><img loading="lazy" src="${f.new}" alt="${esc(f.title)}, new interface"></div></figure>
    </div>
  </div>`;
}
function track(list) {
  return `<div class="track-pin"><div class="sub-h"><h4>More in this area</h4><span>${TOUCH ? 'Swipe for more. Tap a card to compare.' : 'Hover a card to see the old screen. Click to compare.'}</span></div>
  <div class="track-wrap"><div class="track">${list.map((f, j) => `
    <article class="tcard">
      <div class="tc-media" data-lb="${fid(f)}"><span class="tag now">Now</span>
        <img class="n" loading="lazy" src="${f.new}" alt=""><img class="o" loading="lazy" src="${f.old}" alt="">
        <div class="tc-pip"><img loading="lazy" src="${f.old}" alt=""></div></div>
      <div class="tc-body"><h5>${esc(f.title)}</h5>${ba(f)}</div>
    </article>`).join('')}</div></div></div>`;
}
function scrolly(list) {
  return `<div class="sc"><div class="sc-list">${list.map((f, j) => `
      <div class="sc-item" data-i="${j}"><h5>${esc(f.title)}</h5>${ba(f)}</div>`).join('')}
    </div>
    <div class="sc-stage"><div class="cmp">
        <img class="cn" src="${list[0].new}" alt=""><div class="cmp-old"><img class="co" src="${list[0].old}" alt=""></div>
        <div class="handle"><span>⟷</span></div><span class="lab l">Before</span><span class="lab r">Now</span></div>
      <div class="sc-cap"><div class="sc-dots">${list.map(() => '<i></i>').join('')}</div><a href="#" class="sc-open link" style="font-size:14px">Open full screen ⤢</a></div>
    </div></div>`;
}
function stack(list) {
  return `<div class="stack">${list.map((f, j) => `
    <article class="scard" style="top:${84 + j * 18}px">
      <div class="sc-text"><h5>${esc(f.title)}</h5>${ba(f)}</div>
      <figure class="shot old" data-lb="${fid(f)}"><span class="tag">Before</span><div class="frame"><img loading="lazy" src="${f.old}" alt=""></div></figure>
      <span class="arrow">→</span>
      <figure class="big" data-lb="${fid(f)}"><span class="tag now">Now</span><div class="frame"><img loading="lazy" src="${f.new}" alt=""></div></figure>
    </article>`).join('')}</div>`;
}
function flip(list, three) {
  return `<div class="fgrid ${three ? 'three' : ''}">${list.map(f => `
    <div class="fcard"><div class="fc-in">
      <div class="fc-face fc-front"><div class="frame"><span class="tag now">Now</span><img loading="lazy" src="${f.new}" alt=""></div>
        <div class="cap"><div><h5>${esc(f.title)}</h5><p>${esc(f.now)}</p></div><span class="turn">See before ↻</span></div></div>
      <div class="fc-face fc-back"><div class="frame"><span class="tag">Before</span><img loading="lazy" src="${f.old}" alt=""></div>
        <div class="cap"><div><h5>${esc(f.title)}</h5><p>${esc(f.before)}</p></div><span class="turn">See now ↻</span></div></div>
    </div></div>`).join('')}</div>`;
}

function lens(list, three) {
  return `<div class="lgrid ${three ? 'three' : ''}">${list.map(f => `
    <article class="lcard"><div class="lm" data-lb="${fid(f)}"><span class="tag now">Now</span><span class="hint">${TOUCH ? 'Drag to see before' : 'Move here to see before'}</span>
      <img class="ln" loading="lazy" src="${f.new}" alt=""><img class="lo" loading="lazy" src="${f.old}" alt=""><span class="ring"><b>Before</b></span></div>
      <h5>${esc(f.title)}</h5>${ba(f)}</article>`).join('')}</div>`;
}
const SL = 8;
function seq(list, kind) {
  const text = `<div class="seq-text">${list.map(f => `<div class="seq-t"><h5>${esc(f.title)}</h5>${ba(f)}</div>`).join('')}</div>
    <div class="seq-bar">${list.map(() => '<i><b></b></i>').join('')}</div>`;
  const stage = kind === 'blinds'
    ? list.map(f => `<div class="layer" data-lb="${fid(f)}"><img src="${f.old}" alt="" loading="lazy"><span class="tag">Before</span><span class="tag now" style="opacity:0">Now</span>
        ${Array.from({ length: SL }, (_, k) => `<div class="slat" style="left:${k * 100 / SL}%;width:${100 / SL + .05}%;transform-origin:50% ${k % 2 ? '100%' : '0%'}"><img src="${f.new}" alt="" loading="lazy" style="left:-${k * 100}%"></div>`).join('')}</div>`).join('')
    : list.map(f => `<div class="dcard d-new" data-lb="${fid(f)}"><span class="tag now">Now</span><img src="${f.new}" alt="" loading="lazy"></div>
        <div class="dcard d-old" data-lb="${fid(f)}"><span class="tag">Before</span><img src="${f.old}" alt="" loading="lazy"></div>`).join('');
  return `<div class="seq ${kind}"><div>${text}</div><div class="seq-stage">${stage}</div></div>`;
}

const ICON = {
  home:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  create:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 11v7M8.5 14.5h7"/>',
  fields:'<rect x="3" y="4" width="18" height="4" rx="1.5"/><rect x="3" y="10.5" width="18" height="4" rx="1.5"/><rect x="3" y="17" width="4" height="4" rx="1"/><path d="m4 19 1 1 1.5-2"/><path d="M10 19h11"/>',
  configure:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  design:'<path d="M12 3a9 9 0 1 0 0 18c.9 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.3-4-7.9-9-7.9z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15.5" cy="7.5" r="1.2"/>',
  notify:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  publish:'<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
  payments:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  entries:'<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  integrations:'<path d="M9 2v6M15 2v6"/><path d="M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v5"/>',
  security:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  modules:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><path d="m17 13 1.1 2.9L21 17l-2.9 1.1L17 21l-1.1-2.9L13 17l2.9-1.1z"/>',
  developer:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6M14 4l-4 16"/>',
  tools:'<path d="M7 20V4M3 8l4-4 4 4M17 4v16M13 16l4 4 4-4"/>'
};
const svgI = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
const main = qs('#chapters');
main.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9db9f5"/><stop offset="1" stop-color="#2C6CFF"/></linearGradient></defs></svg>` +
CH.map((c, i) => {
  const list = byCh(c.key), [first, ...rest] = list, L = LAYOUT[c.key];
  const body = L === 'track' ? track(rest) : L === 'scrolly' ? scrolly(rest) : L === 'stack' ? stack(rest)
    : L.startsWith('lens') ? lens(rest, L === 'lens3') : L === 'blinds' || L === 'depth' ? seq(rest, L) : flip(rest, L === 'flip3');
  return `<section class="chapter ${i % 2 ? 'alt' : ''}" id="ch-${c.key}" data-i="${i}">
    <div class="ch-open"><h2 class="ch-title">${esc(c.name)}</h2><p class="ch-head">${esc(c.head)}</p><p class="ch-brief">${esc(c.brief)}</p></div>
    ${framework(first, i, i % 2)}
    ${c.note ? `<p class="ch-note">${esc(c.note)}</p>` : ''}
    ${rest.length ? body : ''}
  </section>`;
}).join('');

/* rail, marquee, map grid */
qs('#rail').innerHTML = CH.map((c, i) => `<a href="#ch-${c.key}" data-i="${i}"><span>${esc(c.name)}</span><i></i></a>`).join('');
const mqItems = CH.map((c, i) => `<a href="#ch-${c.key}">${esc(c.name)}<em>●</em></a>`).join('');
qs('#mq1').innerHTML = mqItems + mqItems;
const mqItems2 = CH.map(c => `<a href="#ch-${c.key}">${esc(c.head)}</a>`).join('<a>·</a>');
qs('#mq2').innerHTML = mqItems2 + '<a>·</a>' + mqItems2;
qs('#mapGrid').innerHTML = CH.map(c => `<a class="mg" href="#ch-${c.key}"><span class="mg-ic">${svgI(c.key)}</span><b>${esc(c.name)}</b><small>${esc(c.head)}</small><span class="mg-go">→</span></a>`).join('');

/* then & now */
const TN = [['A long, crowded menu row','One top bar on every screen'],['One plain list of search results','Results in groups, including This Form'],['Form types in a dropdown','One-click tabs for each form type'],['A row of links under every form','Quick icons, plus a menu with Embed and Find usage'],['Reports that were hard to read','Summary cards, cleaner charts and a country map (Pro)'],['Light mode only','Light, dark and system themes'],['A basic entries list','Summary cards, status tabs and an optional chart'],['A plain template picker','One Create A New Form window, with AI']];
qs('#tn').innerHTML = TN.map(([a, b]) => `<div class="tn-row"><span class="t">${a}</span><i>→</i><span class="n">${b}</span></div>`).join('');
/* strip = each area's featured screenshot (real Fluent Forms screens only) */
const STRIP_SKIP = ['modules', 'tools'];
qs('#finalStrip').innerHTML = CH.filter(c => !STRIP_SKIP.includes(c.key)).map(c => byCh(c.key)[0]).map(f => `<img loading="lazy" src="${f.new}" alt="">`).join('');

/* manifesto words */
const mf = qs('#manifesto');
mf.innerHTML = mf.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');

/* ---------- LIGHTBOX + COMPARE ---------- */
function makeCompare(stage, oldWrap, handle, hoverFollow) {
  let down = false;
  const set = pct => { pct = Math.max(0, Math.min(100, pct)); oldWrap.style.clipPath = `inset(0 ${100 - pct}% 0 0)`; handle.style.left = pct + '%'; stage._pct = pct; };
  const fromEvt = e => { const r = stage.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
  stage.addEventListener('pointerdown', e => { down = true; fromEvt(e); });
  addEventListener('pointerup', () => down = false);
  stage.addEventListener('pointermove', e => { if (down || (hoverFollow && e.pointerType === 'mouse')) fromEvt(e); });
  set(50);
  return set;
}
const lb = qs('#lb'), lbStage = qs('#lbStage');
const lbSet = makeCompare(lbStage, qs('#lbOldWrap'), qs('#lbHandle'), false);
let lenis;
function openLB(i, mode = 'cmp') {
  const f = FE[i]; qs('#lbTitle').textContent = f.title; qs('#lbNew').src = f.new; qs('#lbOld').src = f.old;
  setMode(mode); lbSet(50); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); lenis && lenis.stop();
  gsap.fromTo('.lb-box', { y: 40, scale: .94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .6, ease: 'expo.out' });
  gsap.fromTo('.lb-bg', { opacity: 0 }, { opacity: 1, duration: .4 });
  if (mode === 'cmp') gsap.fromTo({ p: 92 }, { p: 92 }, { p: 50, duration: 1.1, ease: 'power3.inOut', onUpdate() { lbSet(this.targets()[0].p); } });
}
function setMode(m) { lbStage.className = 'lb-stage ' + m; qsa('#lbSeg button').forEach(b => b.classList.toggle('on', b.dataset.v === m)); if (m === 'cmp') lbSet(50); else qs('#lbOldWrap').style.clipPath = ''; }
function closeLB() { gsap.to('.lb-box', { y: 30, opacity: 0, duration: .3, onComplete() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); } }); lenis && lenis.start(); }
qsa('#lbSeg button').forEach(b => b.onclick = () => setMode(b.dataset.v));
qs('#lbX').onclick = closeLB; qs('.lb-bg').onclick = closeLB; addEventListener('keydown', e => e.key === 'Escape' && closeLB());
document.addEventListener('click', e => { const el = e.target.closest('[data-lb]'); if (el) openLB(+el.dataset.lb); });

/* flip cards */
qsa('.fcard').forEach(c => c.addEventListener('click', () => c.classList.toggle('flipped')));
/* track hover = before */
qsa('.tc-media').forEach(m => { const t = qs('.tag', m);
  m.addEventListener('mouseenter', () => { m.classList.add('show-old'); t.textContent = 'Before'; t.classList.remove('now'); });
  m.addEventListener('mouseleave', () => { m.classList.remove('show-old'); t.textContent = 'Now'; t.classList.add('now'); }); });
/* lens (x-ray) */
const lensAt = (lm, x, y, r) => { qs('.lo', lm).style.clipPath = `circle(${r}px at ${x}px ${y}px)`; const ring = qs('.ring', lm); ring.style.left = x + 'px'; ring.style.top = y + 'px'; };
qsa('.lm').forEach(lm => {
  const mv = e => { const r = lm.getBoundingClientRect(); lensAt(lm, e.clientX - r.left, e.clientY - r.top, MOBILE ? 100 : 190); };
  lm.addEventListener('pointerenter', e => { lm.classList.add('on'); mv(e); });
  lm.addEventListener('pointermove', mv);
  lm.addEventListener('pointerleave', () => { lm.classList.remove('on'); qs('.lo', lm).style.clipPath = 'circle(0px at 50% 50%)'; });
});

/* scrolly compare */
const scrollies = qsa('.sc').map(sc => {
  const list = byCh(sc.closest('.chapter').id.slice(3)).slice(1);
  const cmp = qs('.cmp', sc), set = makeCompare(cmp, qs('.cmp-old', cmp), qs('.handle', cmp), true);
  let cur = 0;
  const show = j => {
    if (j === cur && sc._init) return; cur = j; sc._init = true;
    qsa('.sc-item', sc).forEach((it, k) => it.classList.toggle('on', k === j));
    qsa('.sc-dots i', sc).forEach((d, k) => d.classList.toggle('on', k === j));
    const swap = () => { qs('.cn', cmp).src = list[j].new; qs('.co', cmp).src = list[j].old; };
    if (STATIC) return swap();
    gsap.timeline().to(cmp, { opacity: 0, scale: .97, duration: .25, onComplete: swap })
      .to(cmp, { opacity: 1, scale: 1, duration: .5, ease: 'power3.out' })
      .fromTo({ p: 100 }, { p: 100 }, { p: 50, duration: 1, ease: 'power3.inOut', onUpdate() { set(this.targets()[0].p); } }, '<');
  };
  qs('.sc-open', sc).onclick = e => { e.preventDefault(); openLB(fid(list[cur])); };
  show(0);
  return { sc, show };
});

if (STATIC) {
  qs('#loader').remove(); qs('.h-new').style.clipPath = 'inset(0 0 0 50%)'; qs('.hero-tag').classList.add('now');
  qsa('.mf .w').forEach(w => w.style.opacity = 1); qsa('[data-count]').forEach(b => b.textContent = b.dataset.count);
  qsa('.sc-item').forEach(i => i.classList.add('on'));
  return;
}
document.documentElement.classList.add('js');

/* ---------- MOTION ---------- */
gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });
lenis = new Lenis({ lerp: .085, wheelMultiplier: 1 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
lenis.stop();
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href') === '#') return;
  const t = qs(a.getAttribute('href')); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -20, duration: 1.6 });
});

/* magnetic buttons */
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  qsa('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .35, y: (e.clientY - r.top - r.height / 2) * .45, duration: .4 }); });
    b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1,.35)' }));
  });
}

/* gradient chars helper */
function gradChars(chars, parent) {
  const pr = parent.getBoundingClientRect();
  chars.forEach(c => { const r = c.getBoundingClientRect(); c.style.backgroundSize = pr.width + 'px 100%'; c.style.backgroundPosition = -(r.left - pr.left) + 'px 0'; });
}

/* loader → intro */
const heroSplits = qsa('.hero .split').map(el => new SplitText(el, { type: 'words,chars', wordsClass: 'word', charsClass: 'char', mask: 'chars' }));
gradChars(heroSplits[1].chars, qs('.h-b'));
gsap.set(heroSplits.flatMap(s => s.chars), { yPercent: 115 });
gsap.set('#heroDevice', { y: 160, opacity: 0, rotateX: 28, scale: .88 });
gsap.set('.chip', { opacity: 0, scale: .6 });
const ld = { v: 0 };
gsap.timeline()
  .to(ld, { v: 100, duration: 1.5, ease: 'power2.inOut', onUpdate() { qs('#ldNum').textContent = Math.round(ld.v); qs('#ldBar').style.width = ld.v + '%'; } })
  .to('#loader', { yPercent: -100, duration: 1, ease: 'expo.inOut' })
  .to(heroSplits[0].chars, { yPercent: 0, duration: 1.1, stagger: .03, ease: 'expo.out' }, '-=.45')
  .to(heroSplits[1].chars, { yPercent: 0, duration: 1.1, stagger: .025, ease: 'expo.out', onComplete: () => { heroSplits.forEach(s => s.revert()); qs('.h-b').classList.add('grad-done'); } }, '-=.9')
  .to('.hero .reveal-up', { opacity: 1, y: 0, duration: .9, stagger: .08, ease: 'power3.out' }, '-=.8')
  .to('#heroDevice', { y: 0, opacity: 1, duration: 1.4, ease: 'expo.out' }, '-=.9')
  .to('.chip', { opacity: 1, scale: 1, duration: .8, stagger: .08, ease: 'back.out(2)' }, '-=1')
  .add(() => { qs('#loader').remove(); lenis.start(); heroScroll(); buildScroll(); });

function heroScroll() {
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: MOBILE ? '+=110%' : '+=170%', scrub: 1, pin: true,
    onUpdate: s => qs('.hero-tag').classList.toggle('now', s.progress > .62) } });
  tl.to('.hero-copy', { y: -140, opacity: 0, duration: .3 }, 0)
    .to('.scroll-hint', { opacity: 0, duration: .1 }, 0)
    .to('#heroDevice', { rotateX: 0, scale: 1, duration: .4, ease: 'none' }, 0)
    .to('.hero-stage', { y: () => -(qs('.hero-copy').offsetHeight + 30), duration: .4 }, 0)
    .to('.h-scan', { opacity: 1, duration: .02 }, .4)
    .to('.h-new', { clipPath: 'inset(0 0% 0 0)', duration: .45, ease: 'power1.inOut' }, .42)
    .to('.h-scan', { left: '100%', duration: .45, ease: 'power1.inOut' }, .42)
    .fromTo('.h-old', { filter: 'grayscale(0) blur(0px)' }, { filter: 'grayscale(1) blur(2px)', duration: .45 }, .42)
    .to('.h-scan', { opacity: 0, duration: .03 }, .87)
    .to('.c1', { x: -60, y: -80, duration: 1 }, 0).to('.c2', { x: 70, y: -40, duration: 1 }, 0)
    .to('.c3', { x: -50, y: 60, duration: 1 }, 0).to('.c4', { x: 80, y: 90, duration: 1 }, 0).to('.c5', { y: 60, duration: 1 }, 0)
    .to('.b1', { x: 200, y: 200, duration: 1 }, 0).to('.b2', { x: -200, y: 100, duration: 1 }, 0);
}

function buildScroll() {
  /* progress + rail */
  gsap.to('#prog', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
  ScrollTrigger.create({ trigger: '#chapters', start: 'top 60%', endTrigger: '#then-now', end: 'top 60%', toggleClass: { targets: '#rail', className: 'on' } });
  qsa('.chapter').forEach((ch, i) => ScrollTrigger.create({ trigger: ch, start: 'top 50%', end: 'bottom 50%',
    onToggle: s => s.isActive && qsa('#rail a').forEach((a, k) => a.classList.toggle('on', k === i)) }));

  /* manifesto words */
  gsap.to('.mf .w', { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '#manifesto', start: 'top 80%', end: 'bottom 40%', scrub: true } });
  gsap.set('.why', { y: 80, opacity: 0, rotate: 2 });
  ScrollTrigger.batch('.why', { start: 'top 85%', once: true, onEnter: b => gsap.to(b, { y: 0, opacity: 1, rotate: 0, stagger: .12, duration: 1.1, ease: 'expo.out', overwrite: true }) });

  /* counters */
  qsa('[data-count]').forEach(b => ScrollTrigger.create({ trigger: b, start: 'top 85%', once: true,
    onEnter: () => gsap.fromTo({ v: 0 }, { v: 0 }, { v: +b.dataset.count, duration: 1.6, ease: 'power3.out', onUpdate() { b.textContent = Math.round(this.targets()[0].v); } }) }));

  /* marquee with scroll velocity */
  const m1 = gsap.to('#mq1', { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
  const m2 = gsap.fromTo('#mq2', { xPercent: -50 }, { xPercent: 0, duration: 55, ease: 'none', repeat: -1 });
  ScrollTrigger.create({ trigger: '.map', start: 'top bottom', end: 'bottom top', onUpdate: s => {
    const v = gsap.utils.clamp(-6, 6, s.getVelocity() / 300); const d = s.direction;
    gsap.to([m1, m2], { timeScale: (1 + Math.abs(v)) * d, duration: .3, overwrite: true });
    gsap.to('.mq-in', { skewX: -v * 1.2, duration: .4, overwrite: true });
  } });
  gsap.set('.mg', { y: 60, opacity: 0, scale: .9 });
  ScrollTrigger.batch('.mg', { start: 'top 90%', once: true, onEnter: b => gsap.to(b, { y: 0, opacity: 1, scale: 1, stagger: .05, duration: .9, ease: 'expo.out', overwrite: true, clearProps: 'transform,opacity' }) });

  /* chapters */
  qsa('.chapter').forEach(ch => {
    const st = new SplitText(qs('.ch-title', ch), { type: 'words,chars', mask: 'words' });
    gsap.from(st.chars, { yPercent: 110, stagger: .02, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: ch, start: 'top 70%' } });
    gsap.from(qsa('.ch-head,.ch-brief', ch), { y: 30, opacity: 0, stagger: .1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: ch, start: 'top 65%' } });
  });

  /* framework: old in, line draws, big screen unmasks */
  const lines = qsa('.fw');
  const layoutLine = fw => {
    const svg = qs('.fw-line', fw), W = svg.clientWidth, H = svg.clientHeight || 200, flip = fw.classList.contains('flip');
    const off = Math.min(210, W * .25), x0 = flip ? W - off : off, x1 = W / 2;
    const d = `M ${x0} 0 C ${x0} ${H * .55}, ${x1} ${H * .45}, ${x1} ${H}`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); qsa('path', svg).forEach(p => p.setAttribute('d', d));
    const p = qs('path.draw', svg), L = p.getTotalLength(); fw._len = L; fw._p = p;
    p.style.strokeDasharray = L; p.style.strokeDashoffset = L * (1 - (fw._prog || 0));
  };
  lines.forEach(fw => {
    layoutLine(fw);
    const c = qs('circle', fw);
    gsap.from(qs('.shot.old', fw), { x: fw.classList.contains('flip') ? 80 : -80, opacity: 0, rotate: fw.classList.contains('flip') ? 3 : -3, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: fw, start: 'top 75%' } });
    gsap.from(qs('.fw-desc', fw), { y: 40, opacity: 0, duration: 1, delay: .15, ease: 'power3.out', scrollTrigger: { trigger: fw, start: 'top 75%' } });
    ScrollTrigger.create({ trigger: qs('.fw-line', fw), start: 'top 80%', end: 'bottom 45%', scrub: .6, onUpdate: s => {
      fw._prog = s.progress; fw._p.style.strokeDashoffset = fw._len * (1 - s.progress);
      const pt = fw._p.getPointAtLength(fw._len * s.progress); c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y);
    } });
    const big = qs('.big', fw);
    gsap.fromTo(big, { clipPath: 'inset(14% 18% 14% 18% round 28px)', scale: .92 }, { clipPath: 'inset(0% 0% 0% 0% round 20px)', scale: 1, ease: 'none', scrollTrigger: { trigger: big, start: 'top 95%', end: 'top 30%', scrub: true } });
    gsap.fromTo(qs('.big img', fw), { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: big, start: 'top 95%', end: 'top 30%', scrub: true } });
    gsap.from(qs('.fw-now-text', fw), { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: big, start: 'top 85%' } });
  });
  ScrollTrigger.addEventListener('refreshInit', () => lines.forEach(layoutLine));

  /* horizontal tracks */
  qsa('.track-pin').forEach(tp => {
    const tr = qs('.track', tp), dist = () => Math.max(0, tr.scrollWidth - innerWidth);
    if (MOBILE || dist() < 40) return;
    const tw = gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: tp, start: 'top 8%', end: () => '+=' + dist(), scrub: 1, pin: true, invalidateOnRefresh: true } });
    qsa('.tcard', tp).forEach(card => gsap.fromTo(qs('.tc-media', card), { rotateY: -12, scale: .9 }, { rotateY: 0, scale: 1, ease: 'none',
      scrollTrigger: { trigger: card, containerAnimation: tw, start: 'left right', end: 'left 55%', scrub: true } }));
  });

  /* scrolly items */
  scrollies.forEach(({ sc, show }) => qsa('.sc-item', sc).forEach((it, j) =>
    ScrollTrigger.create({ trigger: it, start: MOBILE ? 'top 70%' : 'top 55%', end: MOBILE ? 'bottom 70%' : 'bottom 55%', onToggle: s => s.isActive && show(j) })));

  /* stacked cards */
  qsa('.stack').forEach(stk => {
    const cards = qsa('.scard', stk);
    cards.forEach((c, i) => {
      gsap.from(c, { y: 120, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 92%' } });
      if (!MOBILE && i < cards.length - 1) gsap.fromTo(c, { scale: 1, filter: 'brightness(1)' }, { scale: .9 + i * .015, filter: 'brightness(.96)', ease: 'none', immediateRender: false,
        scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: `top ${84 + (i + 1) * 18}px`, scrub: true } });
    });
  });

  /* lens: reveal cards + one auto x-ray sweep per grid */
  gsap.set('.lcard', { y: 80, opacity: 0, scale: .94 });
  ScrollTrigger.batch('.lcard', { start: 'top 88%', once: true, onEnter: b => gsap.to(b, { y: 0, opacity: 1, scale: 1, stagger: .1, duration: 1.1, ease: 'expo.out', overwrite: true }) });
  qsa('.lgrid').forEach(g => ScrollTrigger.create({ trigger: g, start: 'top 45%', once: true, onEnter: () => {
    const lm = qs('.lm', g), w = lm.clientWidth, h = lm.clientHeight, o = { t: 0 };
    lm.classList.add('on');
    gsap.to(o, { t: 1, duration: 2.2, ease: 'power2.inOut', onUpdate: () => lensAt(lm, w * (.15 + .7 * o.t), h * (.45 + .15 * Math.sin(o.t * Math.PI * 2)), MOBILE ? 100 : 190),
      onComplete: () => { lm.classList.remove('on'); qs('.lo', lm).style.clipPath = 'circle(0px at 50% 50%)'; } });
  } }));

  /* pinned sequences: blinds + depth */
  qsa('.seq').forEach(sq => {
    const texts = qsa('.seq-t', sq), bars = qsa('.seq-bar b', sq), n = texts.length;
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: sq, start: 'top top', end: '+=' + n * 110 + '%', scrub: 1, pin: true } });
    const swapText = (j, at) => { if (j > 0) tl.to(texts[j - 1], { opacity: 0, y: -30, duration: .3 }, at).fromTo(texts[j], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .3 }, at + .15); };
    if (sq.classList.contains('blinds')) {
      const layers = qsa('.layer', sq);
      layers.forEach((l, j) => { if (j) gsap.set(l, { clipPath: 'inset(100% 0 0 0)' }); });
      layers.forEach((l, j) => {
        const at = j * 2;
        if (j) tl.to(l, { clipPath: 'inset(0% 0 0 0)', duration: .6 }, at);
        swapText(j, at);
        tl.to(qsa('.slat', l), { scaleY: 1, duration: .7, stagger: .07 }, at + .6)
          .to(qs('.tag:not(.now)', l), { opacity: 0, duration: .2 }, at + .9).to(qs('.tag.now', l), { opacity: 1, duration: .2 }, at + 1)
          .to(bars[j], { scaleX: 1, duration: 2, ease: 'none' }, at);
      });
    } else {
      const olds = qsa('.d-old', sq), news = qsa('.d-new', sq);
      gsap.set(news, { z: -500, scale: .85, opacity: 0, y: 40 });
      olds.forEach((o, j) => { if (j) gsap.set(o, { opacity: 0, y: 160, rotateX: 20 }); });
      olds.forEach((o, j) => {
        const at = j * 2;
        if (j) tl.to(news[j - 1], { y: -140, opacity: 0, scale: .9, rotateX: -15, duration: .6 }, at)
                .to(o, { opacity: 1, y: 0, rotateX: 0, duration: .6 }, at + .1);
        swapText(j, at);
        tl.to(o, { rotateY: -32, x: '-38%', z: -520, opacity: 0, duration: 1, ease: 'power3.inOut' }, at + .7)
          .to(news[j], { z: 0, scale: 1, opacity: 1, y: 0, duration: 1, ease: 'power3.inOut' }, at + .75)
          .to(bars[j], { scaleX: 1, duration: 2, ease: 'none' }, at);
      });
    }
  });

  /* flip grid */
  gsap.set('.fcard', { y: 90, opacity: 0, rotateX: -18 });
  ScrollTrigger.batch('.fcard', { start: 'top 88%', once: true, onEnter: b => gsap.to(b, { y: 0, opacity: 1, rotateX: 0, stagger: .1, duration: 1.1, ease: 'expo.out', overwrite: true }) });
  /* tease one flip per grid */
  qsa('.fgrid').forEach(g => ScrollTrigger.create({ trigger: g, start: 'top 50%', once: true, onEnter: () => {
    const c = qs('.fcard', g); c.classList.add('flipped'); setTimeout(() => c.classList.remove('flipped'), 1400);
  } }));

  /* then & now */
  qsa('.tn-row').forEach(r => gsap.from(r.children, { x: (k) => [-60, 0, 60][k], opacity: 0, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: r, start: 'top 88%' } }));

  /* final */
  const fs = qsa('.final .split').map(el => new SplitText(el, { type: 'words,chars', wordsClass: 'word', charsClass: 'char', mask: 'chars' }));
  gradChars(fs[1].chars, qsa('.final .split')[1]);
  gsap.from(fs.flatMap(s => s.chars), { yPercent: 115, stagger: .025, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.final', start: 'top 60%' }, onComplete: () => fs.forEach(s => s.revert()) });
  gsap.fromTo('#finalStrip', { x: 0 }, { x: () => -(qs('#finalStrip').scrollWidth - innerWidth), ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  ScrollTrigger.sort(); /* refresh in page order so pin spacing is counted correctly */
  ScrollTrigger.refresh();
}
addEventListener('load', () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
})();
