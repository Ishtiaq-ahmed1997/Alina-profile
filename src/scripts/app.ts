import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const E = 'expo.out';
const EIO = 'expo.inOut';

/* ---------------- smooth scroll ---------------- */
let lenis: Lenis | null = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const goTo = (el: HTMLElement | number, immediate = false) =>
  lenis ? lenis.scrollTo(el as any, { duration: immediate ? 0 : 1.8, immediate }) : typeof el === 'number' ? scrollTo(0, el) : el.scrollIntoView();

/* ---------------- fit text to container width ---------------- */
function fit() {
  $$('[data-fit]').forEach((el) => {
    const parent = el.parentElement!;
    const cs = getComputedStyle(parent);
    const avail = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    el.style.fontSize = '100px';
    el.style.display = 'inline-block';
    const w = el.getBoundingClientRect().width;
    let size = (100 * avail) / w * 0.995;
    const maxVh = parseFloat(el.dataset.fitVh || '0');
    if (maxVh && innerWidth > 900) size = Math.min(size, (innerHeight * maxVh) / 100 / 0.8);
    el.style.fontSize = size + 'px';
    el.style.display = 'block';
  });
}

/* ---------------- text scramble ---------------- */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-';
function scramble(el: HTMLElement) {
  const final = el.dataset.text || (el.dataset.text = el.textContent || '');
  let f = 0;
  const total = final.length * 2 + 6;
  const id = setInterval(() => {
    el.textContent = final.split('').map((c, i) => (c === ' ' ? ' ' : i < (f - 6) / 2 ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
    if (++f > total) { clearInterval(id); el.textContent = final; }
  }, 28);
}
if (!reduced) $$('[data-scramble]').forEach((el) => el.addEventListener('mouseenter', () => scramble(el)));

/* ---------------- page transition ---------------- */
const ptCols = $$('.pt i');
function leave(href: string) {
  try { sessionStorage.setItem('pt', '1'); } catch {}
  lenis?.stop();
  gsap.timeline({ onComplete: () => { location.href = href; } })
    .set(ptCols, { transformOrigin: 'bottom' })
    .fromTo(ptCols, { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: EIO, stagger: 0.05 });
}
function enter() {
  return new Promise<void>((res) => {
    if (!html.classList.contains('is-entering')) return res();
    try { sessionStorage.removeItem('pt'); } catch {}
    gsap.set(ptCols, { scaleY: 1, transformOrigin: 'top' });
    html.classList.remove('is-entering');
    gsap.to(ptCols, { scaleY: 0, duration: 0.8, ease: EIO, stagger: 0.05, onComplete: () => res() });
    setTimeout(res, 350);
  });
}
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest('a');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return;
  if (html.classList.contains('menu-open')) toggleMenu(false);
  if (url.pathname === location.pathname) {
    e.preventDefault();
    const el = url.hash && url.hash !== '#main' ? $(url.hash) : null;
    goTo(el || 0);
    return;
  }
  e.preventDefault();
  leave(url.href);
});
addEventListener('pageshow', (e) => { if ((e as PageTransitionEvent).persisted) { gsap.set(ptCols, { scaleY: 0 }); lenis?.start(); } });

/* ---------------- menu ---------------- */
const menu = $('.menu')!;
const menuBtn = $('.hd__menu')!;
function toggleMenu(open = !html.classList.contains('menu-open')) {
  html.classList.toggle('menu-open', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
  menuBtn.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-hidden', String(!open));
  if (open) {
    lenis?.stop();
    gsap.set(menu, { visibility: 'visible' });
    gsap.timeline()
      .to(menu, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: EIO })
      .from($$('.menu a.big'), { yPercent: 60, opacity: 0, stagger: 0.05, duration: 0.9, ease: E }, '-=0.4');
  } else {
    lenis?.start();
    gsap.to(menu, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: EIO, onComplete: () => { gsap.set(menu, { visibility: 'hidden' }); } });
  }
}
menuBtn.addEventListener('click', () => toggleMenu());

/* ---------------- intro (hero + case study title) ---------------- */
function intro() {
  const tl = gsap.timeline({ paused: true, defaults: { ease: E } });
  const big = $('[data-intro]');
  if (big) {
    big.parentElement!.style.overflow = 'hidden';
    const s = SplitText.create(big, { type: 'chars', charsClass: 'ch' });
    tl.fromTo(big, { fontStretch: '62%' }, { fontStretch: '125%', duration: 1.8, ease: EIO, onUpdate: fit }, 0)
      .from(s.chars, { yPercent: 105, duration: 1.4, stagger: { each: 0.045, from: 'start' } }, 0.05);
  }
  const img = $('.hero__img');
  if (img) {
    tl.to(img, { clipPath: 'inset(0 0 0% 0)', duration: 1.4, ease: EIO }, 0.5)
      .from($('img', img), { scale: 1.4, duration: 2 }, 0.5);
  }
  $$('[data-facts] > *').length && tl.from('[data-facts] > *', { opacity: 0, x: -14, stagger: 0.05, duration: 0.9 }, 0.8);
  tl.from('.hd', { opacity: 0, duration: 1 }, 0.6);
  const lines = $$('.hero [data-lines], .cs__info [data-lines]');
  lines.forEach((el) => {
    const s = SplitText.create(el, { type: 'lines', mask: 'lines' });
    tl.from(s.lines, { yPercent: 100, stagger: 0.06, duration: 1.2 }, 0.75);
    el.dataset.done = '1';
  });
  return tl;
}

/* ---------------- scroll effects ---------------- */
function scrollFx() {
  // progress + header hide
  const hd = $('.hd')!;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      gsap.set('.progress', { scaleX: self.progress });
      hd.classList.toggle('is-scrolled', self.scroll() > 40);
    },
  });

  // section titles: chars rise
  $$('[data-chars]').forEach((el) => {
    const s = SplitText.create(el, { type: 'words,chars', mask: 'words' });
    gsap.from(s.chars, { yPercent: 105, duration: 1.1, ease: E, stagger: 0.025, scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  // lines
  $$('[data-lines]').forEach((el) => {
    if (el.dataset.done) return;
    const s = SplitText.create(el, { type: 'lines', mask: 'lines' });
    gsap.from(s.lines, { yPercent: 100, duration: 1.2, ease: E, stagger: 0.07, scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  // fade up
  $$('[data-up]').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.1, ease: E, scrollTrigger: { trigger: el, start: 'top 92%' } });
  });

  // rules draw
  $$('[data-rule]').forEach((el) => {
    gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: EIO, scrollTrigger: { trigger: el, start: 'top 95%' } });
  });

  // image reveal + parallax
  $$('[data-img]').forEach((el) => {
    if (el.classList.contains('hero__img')) return;
    const img = $('img', el);
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%' } });
    tl.to(el, { clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: EIO });
    if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.6, ease: E, clearProps: 'transform' }, 0);
  });
  // no parallax on screenshots: they must always show in full, never cropped

  // services
  $$('[data-svc]').forEach((col, i) => {
    gsap.from(col.querySelectorAll('h3, p, li'), {
      opacity: 0, y: 20, duration: 1, ease: E, stagger: 0.04, delay: (i % 4) * 0.08,
      scrollTrigger: { trigger: col, start: 'top 85%' },
    });
  });

  // tools: words darken on scrub
  const words = $$('[data-words] .w');
  if (words.length) {
    gsap.to(words, {
      color: () => getComputedStyle(html).getPropertyValue('--pri').trim(), stagger: 0.5, ease: 'none',
      scrollTrigger: { trigger: '[data-words]', start: 'top 80%', end: 'bottom 50%', scrub: true },
    });
  }

  // flow progress bars
  const steps = $$('.flow__s');
  if (steps.length) {
    ScrollTrigger.create({
      trigger: '[data-flow]', start: 'top 80%', end: 'bottom 60%', scrub: true,
      onUpdate: (self) => steps.forEach((s, i) => s.style.setProperty('--p', String(gsap.utils.clamp(0, 1, self.progress * steps.length - i)))),
    });
    gsap.from(steps.map((s) => s.querySelector('b')), { yPercent: 40, opacity: 0, stagger: 0.1, duration: 1.2, ease: E, scrollTrigger: { trigger: '[data-flow]', start: 'top 80%' } });
  }

  // index rows
  $$('.ix li').forEach((li) => {
    gsap.from(li, { opacity: 0, y: 16, duration: 0.9, ease: E, scrollTrigger: { trigger: li, start: 'top 96%' } });
  });

  // contact big text
  const big = $('[data-chars-fit]');
  if (big) {
    const s = SplitText.create(big, { type: 'chars', charsClass: 'ch' });
    big.parentElement!.style.overflow = 'hidden';
    gsap.from(s.chars, { yPercent: 105, duration: 1.3, ease: E, stagger: 0.04, scrollTrigger: { trigger: big, start: 'top 92%' } });
    gsap.fromTo(big, { fontStretch: '80%' }, { fontStretch: '125%', ease: 'none', onUpdate: fit, scrollTrigger: { trigger: '.ct', start: 'top 80%', end: 'top 10%', scrub: true } });
  }

  // footer wordmark stretch
  const mk = $('[data-mark]');
  if (mk) {
    const sm = SplitText.create(mk, { type: 'chars', charsClass: 'ch' });
    gsap.from(sm.chars, { yPercent: 100, duration: 1.3, ease: E, stagger: 0.05, scrollTrigger: { trigger: '.ft__mark', start: 'top 95%' } });
  }
  gsap.from('.ft__top > *', { opacity: 0, y: 30, duration: 1.1, ease: E, stagger: 0.08, scrollTrigger: { trigger: '.ft', start: 'top 80%' } });

  // next project title stretch
  const nx = $('.next__name .fit');
  if (nx) gsap.fromTo(nx, { fontStretch: '62%' }, { fontStretch: '125%', ease: 'none', onUpdate: fit, scrollTrigger: { trigger: '.next', start: 'top 95%', end: 'top 30%', scrub: true } });
}

/* ---------------- index filter ---------------- */
function index() {
  const items = $$('.ix li');
  if (!items.length) return;
  $$('.filters button').forEach((b) => {
    b.addEventListener('click', () => {
      $$('.filters button').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      const f = b.dataset.f!;
      const state = Flip.getState(items);
      items.forEach((li) => li.classList.toggle('hide', f !== 'all' && li.dataset.p !== f));
      Flip.from(state, {
        duration: 0.6, ease: EIO, absolute: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: E }),
        onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.25 }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    });
  });


  // hover preview: image follows the cursor only over project rows
  const thumb = $('.thumb');
  if (!thumb || !fine || reduced) return;
  const imgs = $$<HTMLImageElement>('img', thumb);
  imgs.forEach((im) => { im.loading = 'eager'; });
  gsap.set(thumb, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 });
  const tx = gsap.quickTo(thumb, 'x', { duration: 0.55, ease: 'power3' });
  const ty = gsap.quickTo(thumb, 'y', { duration: 0.55, ease: 'power3' });
  let px = 0, py = 0;
  let current: string | null = null;
  const show = (i: string) => {
    if (current !== i) imgs.forEach((im) => im.classList.toggle('on', im.dataset.i === i));
    current = i;
    gsap.to(thumb, { autoAlpha: 1, scale: 1, duration: 0.45, ease: E, overwrite: 'auto' });
  };
  const hide = () => {
    if (current === null) return;
    current = null;
    gsap.to(thumb, { autoAlpha: 0, scale: 0.6, duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
  };
  const check = () => {
    const el = document.elementFromPoint(px, py) as HTMLElement | null;
    const li = el?.closest<HTMLElement>('.ix li');
    if (li && !li.classList.contains('hide')) show(li.dataset.i!); else hide();
  };
  addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; tx(px + 150); ty(py); check(); });
  lenis?.on('scroll', check);
  addEventListener('scroll', check, { passive: true });
  document.addEventListener('pointerleave', hide);
}

/* ---------------- preloader ---------------- */
function preloader() {
  return new Promise<void>((res) => {
    const L = $('.loader');
    if (!L || html.classList.contains('loaded') || reduced) { L?.remove(); html.classList.add('loaded'); return res(); }
    lenis?.stop();
    const imgs = $$('.loader__box img', L);
    let k = 0;
    const flick = setInterval(() => { imgs.forEach((im, j) => (im.style.opacity = j === k % imgs.length ? '1' : '0')); k++; }, 110);
    gsap.timeline()
      .from('.loader__box', { clipPath: 'inset(50% 50% 50% 50%)', duration: 0.9, ease: EIO })
      .to('.loader__bar', { scaleX: 1, duration: 2.1, ease: 'power2.inOut' }, 0)
      .add(() => clearInterval(flick))
      .to('.loader__box', { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'power3.in' })
      .to('.loader__ui', { opacity: 0, duration: 0.3 }, '<0.2')
      .set('.loader__cols i', { transformOrigin: 'top' })
      .to('.loader__cols i', { scaleY: 0, duration: 0.9, ease: EIO, stagger: 0.06 })
      .add(() => res(), '-=0.75')
      .add(() => { L.remove(); html.classList.add('loaded'); try { sessionStorage.setItem('seen', '1'); } catch {} lenis?.start(); });
  });
}

document.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('[data-top]')) goTo(0);
  const copy = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-copy]');
  if (copy) {
    navigator.clipboard?.writeText(copy.dataset.copy!).then(() => {
      copy.textContent = 'Copied';
      setTimeout(() => (copy.textContent = 'Copy'), 1800);
    });
  }
});

/* ---------------- boot ---------------- */
async function boot() {
  await document.fonts.ready;
  fit();
  let rt = 0;
  addEventListener('resize', () => { clearTimeout(rt); rt = window.setTimeout(() => { fit(); ScrollTrigger.refresh(); }, 150); });
  if (reduced) {
    $('.loader')?.remove(); html.classList.add('loaded'); html.classList.remove('is-entering');
    gsap.set('[data-up]', { opacity: 1 }); gsap.set('[data-img]', { clipPath: 'none' });
    index();
    return;
  }
  const tl = intro();
  scrollFx();
  index();
  await Promise.all([preloader(), enter()]);
  tl.play();
  if (location.hash) { const el = $(location.hash); if (el) setTimeout(() => { ScrollTrigger.refresh(); goTo(el, true); }, 60); }
  addEventListener('load', () => ScrollTrigger.refresh());
}
boot();
