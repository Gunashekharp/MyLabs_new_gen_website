/* ========================================================
   Mylab Trivitron — HTML + Lenis + GSAP Workflow
   ======================================================== */

// #region agent log
fetch('http://127.0.0.1:7858/ingest/09b30e6e-6f97-4e99-a5a6-f3c50f2e90ad',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'72d338'},body:JSON.stringify({sessionId:'72d338',runId:'run2',hypothesisId:'H6',location:'script.js:bootstrap',message:'Script bootstrap reached',data:{href:window.location.href,userAgent:navigator.userAgent.slice(0,120)},timestamp:Date.now()})}).catch(()=>{});
// #endregion

window.addEventListener('error', (event) => {
  // #region agent log
  fetch('http://127.0.0.1:7858/ingest/09b30e6e-6f97-4e99-a5a6-f3c50f2e90ad',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'72d338'},body:JSON.stringify({sessionId:'72d338',runId:'run2',hypothesisId:'H7',location:'script.js:window.onerror',message:'Unhandled runtime error observed',data:{message:event.message || '',source:event.filename || '',line:event.lineno || 0,column:event.colno || 0},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
}, { once: true });

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
} else {
  // #region agent log
  fetch('http://127.0.0.1:7858/ingest/09b30e6e-6f97-4e99-a5a6-f3c50f2e90ad',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'72d338'},body:JSON.stringify({sessionId:'72d338',runId:'run2',hypothesisId:'H8',location:'script.js:bootstrap:deps',message:'GSAP dependency missing at bootstrap',data:{hasGsap:Boolean(window.gsap),hasScrollTrigger:Boolean(window.ScrollTrigger)},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isCoarsePointer = () =>
  window.matchMedia('(pointer: coarse)').matches ||
  window.matchMedia('(hover: none)').matches ||
  navigator.maxTouchPoints > 0;
const isMobileViewport = () => window.matchMedia('(max-width: 768px)').matches;
const shouldToneDownMotion = () => prefersReducedMotion() || isCoarsePointer() || isMobileViewport();

// ─── Runtime security audit telemetry (debug mode) ───
function initSecurityRuntimeAudit(runId = 'run1') {
  const cspMeta = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
  const allScripts = Array.from(document.querySelectorAll('script[src]'));
  const externalScripts = allScripts.filter((script) => /^https?:\/\//i.test(script.src));
  const scriptsMissingIntegrity = externalScripts.filter((script) => !script.integrity);
  const linksNewTab = Array.from(document.querySelectorAll('a[target="_blank"]'));
  const linksMissingNoopener = linksNewTab.filter((link) => {
    const rel = (link.getAttribute('rel') || '').toLowerCase();
    return !rel.includes('noopener') || !rel.includes('noreferrer');
  });
  const insecureResources = [
    ...Array.from(document.querySelectorAll('script[src], link[href], img[src], video source[src]')).map((el) => el.getAttribute('src') || el.getAttribute('href') || ''),
  ].filter((value) => /^http:\/\//i.test(value));
  const insecureForms = Array.from(document.querySelectorAll('form[action]')).filter((form) => /^http:\/\//i.test(form.getAttribute('action') || ''));

  // #region agent log
  fetch('http://127.0.0.1:7858/ingest/09b30e6e-6f97-4e99-a5a6-f3c50f2e90ad',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'72d338'},body:JSON.stringify({sessionId:'72d338',runId,hypothesisId:'H1',location:'script.js:initSecurityRuntimeAudit:csp',message:'CSP meta presence check',data:{hasCspMeta:Boolean(cspMeta),cspLength:cspMeta?.getAttribute('content')?.length || 0},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  // #region agent log
  fetch('http://127.0.0.1:7858/ingest/09b30e6e-6f97-4e99-a5a6-f3c50f2e90ad',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'72d338'},body:JSON.stringify({sessionId:'72d338',runId,hypothesisId:'H2',location:'script.js:initSecurityRuntimeAudit:scripts',message:'External script integrity audit',data:{externalScriptCount:externalScripts.length,missingIntegrityCount:scriptsMissingIntegrity.length,missingIntegritySources:scriptsMissingIntegrity.slice(0,5).map((script)=>script.src)},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  // #region agent log
  fetch('http://127.0.0.1:7858/ingest/09b30e6e-6f97-4e99-a5a6-f3c50f2e90ad',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'72d338'},body:JSON.stringify({sessionId:'72d338',runId,hypothesisId:'H3',location:'script.js:initSecurityRuntimeAudit:links',message:'Target blank rel audit',data:{targetBlankCount:linksNewTab.length,missingNoopenerCount:linksMissingNoopener.length,missingNoopenerHrefs:linksMissingNoopener.slice(0,5).map((link)=>link.getAttribute('href') || '')},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  // #region agent log
  fetch('http://127.0.0.1:7858/ingest/09b30e6e-6f97-4e99-a5a6-f3c50f2e90ad',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'72d338'},body:JSON.stringify({sessionId:'72d338',runId,hypothesisId:'H4',location:'script.js:initSecurityRuntimeAudit:transport',message:'Insecure resource transport audit',data:{insecureResourceCount:insecureResources.length,insecureResources:insecureResources.slice(0,5)},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  // #region agent log
  fetch('http://127.0.0.1:7858/ingest/09b30e6e-6f97-4e99-a5a6-f3c50f2e90ad',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'72d338'},body:JSON.stringify({sessionId:'72d338',runId,hypothesisId:'H5',location:'script.js:initSecurityRuntimeAudit:forms',message:'Form action security audit',data:{insecureFormActionCount:insecureForms.length,insecureFormActions:insecureForms.slice(0,3).map((form)=>form.getAttribute('action') || '')},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
}

// ─── Lenis Smooth Scroll + GSAP Sync ────────────────
const lenisScrollEase = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

const lenis = new Lenis({
  duration: isCoarsePointer() ? 1.05 : 1.42,
  easing: lenisScrollEase,
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  syncTouch: true,
  wheelMultiplier: isCoarsePointer() ? 1 : 0.92,
  touchMultiplier: isCoarsePointer() ? 1.1 : 1.85,
  infinite: false,
});

if (window.gsap && window.ScrollTrigger) {
  ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop(value) {
      if (arguments.length) {
        lenis.scrollTo(value, { immediate: true });
      }
      return lenis.scroll;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.documentElement.style.transform ? 'transform' : 'fixed',
  });

  ScrollTrigger.defaults({ scroller: document.documentElement });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);
} else {
  function lenisRaf(time) {
    lenis.raf(time);
    requestAnimationFrame(lenisRaf);
  }
  requestAnimationFrame(lenisRaf);
}

// ─── Custom Cursor ──────────────────────────────────
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

if (!isCoarsePointer() && cursor && cursorTrail) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.1 });
  });

  function animateCursorTrail() {
    trailX += (mouseX - trailX) * 0.15;
    trailY += (mouseY - trailY) * 0.15;
    gsap.set(cursorTrail, { x: trailX, y: trailY });
    requestAnimationFrame(animateCursorTrail);
  }
  animateCursorTrail();

  document.querySelectorAll(
    'a:not(.hero__cta):not(.product-showcase__cta):not(.floating-contact__contact-pill):not(.news-banner):not(.about-scene__partnership-cta):not(.diff-premium-card__btn)'
  ).forEach((el) => {
    el.addEventListener('mouseenter', () => cursorTrail.classList.add('is-hovering'));
    el.addEventListener('mouseleave', () => cursorTrail.classList.remove('is-hovering'));
  });
}

// ─── Mobile Menu Toggle ─────────────────────────────
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (menuBtn && mobileMenu) {
  let menuOpen = false;
  const spans = menuBtn.querySelectorAll('span');

  let savedScrollY = 0;

  function setMenuState(open) {
    menuOpen = open;
    mobileMenu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');

    if (open) {
      savedScrollY = window.scrollY || lenis.scroll;
      document.body.classList.add('has-mobile-menu-open');
      document.body.style.top = `-${savedScrollY}px`;
      lenis.stop();
    } else {
      document.body.classList.remove('has-mobile-menu-open');
      document.body.style.top = '';
      lenis.start();
      window.scrollTo(0, savedScrollY);
    }

    if (open) {
      gsap.to(spans[0], { rotation: 45, y: 4, duration: 0.3 });
      gsap.to(spans[1], { rotation: -45, y: -4, duration: 0.3 });
    } else {
      gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
      gsap.to(spans[1], { rotation: 0, y: 0, duration: 0.3 });
    }
  }

  menuBtn.addEventListener('click', () => {
    setMenuState(!menuOpen);
  });

  mobileMenu.querySelectorAll('.mobile-menu__link').forEach((link) => {
    link.addEventListener('click', () => {
      setMenuState(false);
    });
  });

  mobileMenu.addEventListener('click', (event) => {
    if (event.target === mobileMenu) {
      setMenuState(false);
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuOpen) {
      setMenuState(false);
    }
  });

  window.addEventListener('resize', () => {
    if (!isMobileViewport() && menuOpen) {
      setMenuState(false);
    }
  }, { passive: true });
}

// ─── Preloader ──────────────────────────────────────
function runPreloader() {
  const counter = { val: 0 };
  const preloaderCount = document.getElementById('preloaderCount');
  const preloaderBar = document.getElementById('preloaderBar');
  const preloader = document.getElementById('preloader');

  if (!preloader) return;

  lenis.stop();

  const tl = gsap.timeline({
    onComplete: () => {
      lenis.start();
      animateHero();
    }
  });

  tl.to(counter, {
    val: 100,
    duration: 2,
    ease: 'power3.inOut',
    onUpdate: () => {
      preloaderCount.textContent = Math.round(counter.val);
    }
  })
  .to(preloaderBar, {
    width: '100%',
    duration: 2,
    ease: 'power3.inOut'
  }, 0)
  .to(preloader, {
    yPercent: -100,
    duration: 1,
    ease: 'expo.inOut',
    delay: 0.18
  })
  .set(preloader, { display: 'none' });
}

// ─── Hero background videos (crossfade on end + reduced motion) ─
function initHeroVideo() {
  const root = document.querySelector('[data-hero-videos]');
  if (!root) return;

  const videos = root.querySelectorAll('video');
  if (videos.length < 2) return;

  const [videoA, videoB] = videos;

  const reduceMotion = prefersReducedMotion();
  if (reduceMotion) {
    videoA.pause();
    videoB.pause();
    videoA.removeAttribute('autoplay');
    videoA.currentTime = 0;
    videoB.currentTime = 0;
    videoA.classList.add('is-active');
    videoB.classList.remove('is-active');
    return;
  }

  let activeIndex = 0;

  function playActive() {
    const el = activeIndex === 0 ? videoA : videoB;
    el.muted = true;
    const p = el.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }

  function onEnded(which) {
    if (which !== activeIndex) return;
    const next = activeIndex === 0 ? videoB : videoA;
    const prev = activeIndex === 0 ? videoA : videoB;
    next.currentTime = 0;
    prev.classList.remove('is-active');
    next.classList.add('is-active');
    activeIndex = activeIndex === 0 ? 1 : 0;
    playActive();
  }

  videoA.muted = true;
  videoB.muted = true;
  videoA.addEventListener('ended', () => onEnded(0));
  videoB.addEventListener('ended', () => onEnded(1));

  let started = false;
  const startIfNeeded = () => {
    if (started) return;
    started = true;
    playActive();
  };
  if (videoA.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
    startIfNeeded();
  } else {
    videoA.addEventListener('canplay', startIfNeeded, { once: true });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      videoA.pause();
      videoB.pause();
    } else {
      playActive();
    }
  });
}

// ─── Hero headline rotation ─────────────────────────
function initHeroHeadlineRotate() {
  const root = document.querySelector('[data-hero-slides]');
  if (!root) return;

  const slides = root.querySelectorAll('.hero__slide');
  const dots = root.querySelectorAll('.hero__slides-dot');
  if (!slides.length) return;

  const reduceMotion = prefersReducedMotion();
  if (reduceMotion) return;

  const norm = (n) => ((n % slides.length) + slides.length) % slides.length;

  let activeSlide = norm(
    [...slides].findIndex((el) => el.classList.contains('is-active')),
  );
  if (activeSlide < 0) activeSlide = 0;

  let heroSlideTl = null;
  let timerId = null;

  function updateDots(showIndex) {
    dots.forEach((btn, j) => {
      const on = j === showIndex;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  function interruptIfNeeded() {
    if (!heroSlideTl) return;
    heroSlideTl.kill();
    heroSlideTl = null;
    slides.forEach((s) => {
      const inner = s.querySelectorAll('.hero__headline, .hero__lede');
      if (inner.length) gsap.killTweensOf(inner);
    });
    gsap.killTweensOf(slides);
    gsap.set(slides, { clearProps: 'opacity,transform,filter,willChange' });
    slides.forEach((s) => {
      const inner = s.querySelectorAll('.hero__headline, .hero__lede');
      if (inner.length) gsap.set(inner, { clearProps: 'opacity,transform,x' });
    });
    const domActive = [...slides].findIndex((el) => el.classList.contains('is-active'));
    activeSlide = domActive >= 0 ? norm(domActive) : 0;
    root.classList.remove('hero__slides--transitioning');
  }

  function go(rawTarget) {
    const target = norm(rawTarget);

    interruptIfNeeded();

    const from = activeSlide;
    if (target === from) {
      updateDots(from);
      return;
    }

    updateDots(target);

    const prevEl = slides[from];
    const nextEl = slides[target];
    const useBlur = !shouldToneDownMotion();
    const outDur = 0.62;
    const inDur = 0.92;
    const handoff = 0.4;

    root.classList.add('hero__slides--transitioning');

    const outVars = {
      opacity: 0,
      y: -24,
      scale: 0.99,
      duration: outDur,
      ease: 'expo.in',
    };
    if (useBlur) outVars.filter = 'blur(6px)';

    const enterFrom = {
      opacity: 0,
      y: 28,
      scale: 0.97,
      transformOrigin: '50% 100%',
    };
    const enterTo = {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: inDur,
      ease: 'expo.out',
    };
    if (useBlur) {
      enterFrom.filter = 'blur(8px)';
      enterTo.filter = 'blur(0px)';
    }

    const nextHeadline = nextEl.querySelector('.hero__headline');
    const nextLede = nextEl.querySelector('.hero__lede');

    heroSlideTl = gsap.timeline({
      onComplete: () => {
        heroSlideTl = null;
        activeSlide = target;
        root.classList.remove('hero__slides--transitioning');
        slides.forEach((el, j) => el.classList.toggle('is-active', j === target));
        gsap.set(slides, { clearProps: 'opacity,transform,filter,willChange' });
        const toClear = [nextHeadline, nextLede].filter(Boolean);
        if (toClear.length) gsap.set(toClear, { clearProps: 'opacity,transform,x' });
      },
    });

    heroSlideTl.to(prevEl, outVars, 0);
    heroSlideTl.add(() => {
      prevEl.classList.remove('is-active');
      nextEl.classList.add('is-active');
      if (nextHeadline) gsap.set(nextHeadline, { opacity: 0, y: 22, x: -14 });
      if (nextLede) gsap.set(nextLede, { opacity: 0, y: 16 });
    }, handoff);
    heroSlideTl.fromTo(nextEl, enterFrom, enterTo, handoff);
    if (nextHeadline) {
      heroSlideTl.to(
        nextHeadline,
        { opacity: 1, y: 0, x: 0, duration: 0.74, ease: 'expo.out' },
        handoff + 0.1,
      );
    }
    if (nextLede) {
      heroSlideTl.to(
        nextLede,
        { opacity: 1, y: 0, duration: 0.58, ease: 'expo.out' },
        handoff + 0.22,
      );
    }
  }

  function next() {
    go(activeSlide + 1);
  }

  function startTimer() {
    if (timerId) clearInterval(timerId);
    timerId = window.setInterval(next, 7000);
  }

  if (!window.gsap) {
    let index = activeSlide;
    function goSimple(n) {
      index = norm(n);
      slides.forEach((el, j) => el.classList.toggle('is-active', j === index));
      updateDots(index);
    }
    dots.forEach((btn) => {
      btn.addEventListener('click', () => {
        goSimple(parseInt(btn.getAttribute('data-hero-slide-to') || '0', 10));
        startTimer();
      });
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (timerId) clearInterval(timerId);
        timerId = null;
      } else {
        startTimer();
      }
    });
    startTimer();
    return;
  }

  dots.forEach((btn) => {
    btn.addEventListener('click', () => {
      const to = parseInt(btn.getAttribute('data-hero-slide-to') || '0', 10);
      go(to);
      startTimer();
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (timerId) clearInterval(timerId);
      timerId = null;
    } else {
      startTimer();
    }
  });

  startTimer();
}

// ─── Hero Animation ─────────────────────────────────
function animateHero() {
  const slidesRoot = document.querySelector('[data-hero-slides]');
  const activeSlide = slidesRoot?.querySelector('.hero__slide.is-active');
  const headline = activeSlide?.querySelector('.hero__headline') ?? null;
  const lede = activeSlide?.querySelector('.hero__lede') ?? null;
  const slidesNav = slidesRoot?.querySelector('.hero__slides-nav') ?? null;
  const cta = document.querySelector('.hero__cta[data-hero-animate]');
  const trusted = document.querySelector('.hero__trusted[data-hero-animate]');

  const markSlidesIn = () => slidesRoot?.classList.add('hero__slides--in');

  const clearIntro = (els) => {
    const list = els.filter(Boolean);
    if (list.length && window.gsap) gsap.set(list, { clearProps: 'opacity,transform,filter,willChange' });
  };

  const fallbackReveal = () => {
    markSlidesIn();
    [headline, lede, slidesNav, cta, trusted].filter(Boolean).forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = '';
      el.style.filter = '';
      el.style.willChange = 'auto';
    });
  };

  if (!window.gsap) {
    fallbackReveal();
    return;
  }

  const reduce = prefersReducedMotion();
  const tailBlocks = [cta, trusted].filter(Boolean);
  const introBlocks = [headline, lede, slidesNav].filter(Boolean);

  if (reduce) {
    gsap.set([...introBlocks, ...tailBlocks], { opacity: 0, y: 18 });

    gsap.to([...introBlocks, ...tailBlocks], {
      opacity: 1,
      y: 0,
      duration: 0.42,
      stagger: 0.065,
      ease: 'power2.out',
      delay: 0.02,
      onComplete: () => {
        markSlidesIn();
        clearIntro([...introBlocks, ...tailBlocks]);
      },
    });
    return;
  }

  gsap.set(introBlocks, { willChange: 'opacity, transform, filter' });
  if (headline) gsap.set(headline, { opacity: 0, y: 52, x: -18, filter: 'blur(12px)' });
  if (lede) gsap.set(lede, { opacity: 0, y: 36, filter: 'blur(9px)' });
  if (slidesNav) gsap.set(slidesNav, { opacity: 0, y: 22, filter: 'blur(6px)' });
  gsap.set(tailBlocks, { opacity: 0, y: 40, filter: 'blur(8px)' });

  const tl = gsap.timeline({
    onComplete: () => {
      markSlidesIn();
      clearIntro([...introBlocks, ...tailBlocks]);
    },
  });

  const enter = { opacity: 1, y: 0, x: 0, filter: 'blur(0px)', duration: 1.08, ease: 'expo.out' };

  if (headline) tl.to(headline, enter, 0.1);
  if (lede) tl.to(lede, { ...enter, duration: 1 }, headline ? 0.24 : 0.1);
  if (slidesNav) {
    tl.to(
      slidesNav,
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.82, ease: 'expo.out' },
      lede ? 0.38 : headline ? 0.28 : 0.12,
    );
  }

  if (tailBlocks.length) {
    tl.to(
      tailBlocks,
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.95,
        stagger: 0.11,
        ease: 'expo.out',
      },
      introBlocks.length ? (slidesNav ? '-=0.42' : '-=0.55') : 0.12,
    );
  }
}

// ─── News banner: hidden on the first screen; reveals after scrolling down ───
function initNewsBannerScrollReveal() {
  const banner = document.querySelector('[data-news-banner]');
  if (!banner) return;

  const reduce = shouldToneDownMotion();
  let revealed = false;

  function reveal() {
    if (revealed) return;
    revealed = true;
    banner.classList.add('is-revealed');

    if (window.gsap) {
      gsap.to(banner, {
        autoAlpha: 1,
        y: 0,
        duration: reduce ? 0.38 : 0.9,
        ease: reduce ? 'power2.out' : 'expo.out',
        onComplete: () => {
          gsap.set(banner, { clearProps: 'willChange' });
          if (window.ScrollTrigger) ScrollTrigger.refresh();
        },
      });
      return;
    }

    banner.style.opacity = '1';
    banner.style.visibility = 'visible';
  }

  if (window.gsap) {
    gsap.set(banner, { autoAlpha: 0, y: 28, willChange: 'opacity, transform' });
  } else {
    banner.style.opacity = '0';
    banner.style.visibility = 'hidden';
  }

  function tryReveal() {
    if (revealed) return;
    const vh = window.innerHeight;
    const rect = banner.getBoundingClientRect();
    const scrollThreshold = Math.min(100, vh * 0.14);
    const userScrolledDown = lenis.scroll > scrollThreshold;
    const bannerNearOrInView = rect.top < vh * 0.9;
    if (userScrolledDown || bannerNearOrInView) {
      reveal();
    }
  }

  lenis.on('scroll', tryReveal);
  requestAnimationFrame(() => {
    tryReveal();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
}

// ─── DNA Helix Parallax ─────────────────────────────
function initDNAParallax() {
  const dna = document.querySelector('.hero__dna-helix');
  if (!dna) return;

  gsap.to(dna, {
    yPercent: 25,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.85,
    },
  });
}

// ─── News banner ticker + parallax ───────────────────
function initMarquee() {
  const section = document.querySelector('.news-banner');
  const track = document.querySelector('.news-banner [data-marquee]');
  if (!section || !track) return;

  const reduceMotion = shouldToneDownMotion();

  if (reduceMotion) return;

  const totalWidth = track.scrollWidth / 2;
  gsap.set(track, { x: 0 });

  const halfCycle = 26;
  const tl = gsap.timeline({ repeat: -1 });
  tl.to(track, { x: -totalWidth, duration: halfCycle, ease: 'none' }).to(track, {
    x: 0,
    duration: halfCycle,
    ease: 'none',
  });

  let currentSpeed = 1;
  lenis.on('scroll', ({ velocity }) => {
    const targetSpeed = 1 + Math.abs(velocity) * 0.04;
    currentSpeed += (targetSpeed - currentSpeed) * 0.1;
    gsap.to(tl, { timeScale: currentSpeed, duration: 0.3, overwrite: true });
  });
}

// ─── Reveal Animations (Labels, Titles, Cards) ─────
function initRevealAnimations() {
  const reduce = prefersReducedMotion();
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    const isClipReveal = el.classList.contains('section__label') ||
                          el.classList.contains('section__title') ||
                          el.classList.contains('contact__title');

    if (isClipReveal) {
      gsap.to(el, {
        clipPath: 'inset(0 0% 0 0)',
        duration: reduce ? 0.35 : 1.35,
        ease: reduce ? 'power2.out' : 'expo.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    } else {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: reduce ? 0.35 : 1.05,
        ease: reduce ? 'power2.out' : 'expo.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    }
  });
}

// ─── Product Cards + Team Cards Stagger ─────────────
function initCardAnimations() {
  const reduce = prefersReducedMotion();
  gsap.utils.toArray('[data-work-item]').forEach((item, i) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: reduce ? 0.4 : 1,
      delay: reduce ? 0 : (i % 2) * 0.12,
      ease: reduce ? 'power2.out' : 'expo.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    });
  });
}

// ─── About — Nexus-style pinned story (cream card + smooth scrub) ──
function initAboutCinematic() {
  const root = document.querySelector('[data-about-cinematic]');
  const pin = root?.querySelector('.about-cinematic__pin');
  const scenes = root ? gsap.utils.toArray('[data-about-scene]') : [];
  if (!root || !pin || scenes.length === 0) return;

  const reduceMotion = prefersReducedMotion();
  if (reduceMotion) return;

  /* Pinned scrub story is awkward on small screens; CSS stacks scenes instead */
  const narrowViewport = isMobileViewport();
  if (narrowViewport) return;

  const scrollMult = 2.65;
  const n = scenes.length;
  const unit = 1;
  const easeIn = 'power3.in';
  const easeOut = 'power3.out';
  const easeSlide = 'power2.inOut';

  let rafId = 0;
  function nudgeRefresh() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      ScrollTrigger.refresh();
    });
  }
  window.addEventListener('resize', nudgeRefresh, { passive: true });

  scenes.forEach((scene, i) => {
    const chapter = scene.querySelector('[data-scene-chapter]');
    const card = scene.querySelector('[data-scene-card]');
    const pill = scene.querySelector('[data-scene-pill]');
    const headlines = scene.querySelectorAll('[data-scene-headline]');
    const bullets = scene.querySelectorAll('[data-scene-bullet]');
    const visuals = scene.querySelectorAll('[data-scene-visual]');
    const bgInner = scene.querySelector('.about-scene__bg-inner');
    const divider = scene.querySelector('.about-scene__divider-path');

    if (i > 0) gsap.set(scene, { yPercent: 100 });
    else gsap.set(scene, { yPercent: 0 });

    if (chapter) gsap.set(chapter, { opacity: 0, y: 28 });
    if (card) gsap.set(card, { opacity: 0, y: 72, scale: 0.93 });
    if (pill) gsap.set(pill, { opacity: 0, y: 24 });
    if (headlines.length) gsap.set(headlines, { opacity: 0, y: 40 });
    if (bullets.length) gsap.set(bullets, { opacity: 0, y: 22 });
    if (visuals.length) gsap.set(visuals, { opacity: 0, y: 48, scale: 1.04 });
    if (bgInner) gsap.set(bgInner, { scale: 1, yPercent: 0, opacity: 1 });
    if (divider) gsap.set(divider, { scaleY: 1, transformOrigin: '50% 100%' });
  });

  const leadCards = root.querySelectorAll('[data-scene-lead-card]');
  const leadGroups = root.querySelectorAll('[data-scene-lead-group]');
  if (leadCards.length) gsap.set(leadCards, { opacity: 0, y: 32 });
  if (leadGroups.length) gsap.set(leadGroups, { opacity: 0, y: 22 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: 'top top',
      end: () => `+=${window.innerHeight * scrollMult * n}`,
      pin: pin,
      scrub: 1.35,
      invalidateOnRefresh: true,
    },
  });

  scenes.forEach((scene, i) => {
    const t = i * unit;
    const chapter = scene.querySelector('[data-scene-chapter]');
    const card = scene.querySelector('[data-scene-card]');
    const pill = scene.querySelector('[data-scene-pill]');
    const headlines = scene.querySelectorAll('[data-scene-headline]');
    const bullets = scene.querySelectorAll('[data-scene-bullet]');
    const visuals = scene.querySelectorAll('[data-scene-visual]');
    const bgInner = scene.querySelector('.about-scene__bg-inner');
    const divider = scene.querySelector('.about-scene__divider-path');
    const isLast = i === n - 1;

    if (i === 0) tl.set(scene, { zIndex: 1 }, t);
    else {
      tl.set(scene, { zIndex: 10 + i }, t - 0.42);
      tl.fromTo(
        scene,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.85, ease: easeSlide },
        t - 0.42
      );
    }

    if (i > 0) {
      const prev = scenes[i - 1];
      const prevBg = prev.querySelector('.about-scene__bg-inner');
      if (prevBg) {
        tl.to(
          prevBg,
          { opacity: 0.62, scale: 1.1, duration: 0.65, ease: easeSlide },
          t - 0.28
        );
      }
    }

    if (bgInner) {
      tl.fromTo(
        bgInner,
        { scale: 1, yPercent: 0 },
        { scale: 1.09, yPercent: 9, duration: unit, ease: easeSlide },
        t
      );
    }

    if (divider) {
      tl.fromTo(
        divider,
        { scaleY: 1, transformOrigin: '50% 100%' },
        { scaleY: 1.1, transformOrigin: '50% 100%', duration: unit, ease: easeSlide },
        t
      );
    }

    if (chapter) {
      tl.fromTo(chapter, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.4, ease: easeOut }, t + 0.02);
      if (!isLast) {
        tl.to(chapter, { opacity: 0, y: -22, duration: 0.34, ease: easeIn }, t + 0.48);
      }
    }

    if (card) {
      tl.fromTo(
        card,
        { opacity: 0, y: 72, scale: 0.93 },
        { opacity: 1, y: 0, scale: 1, duration: 0.52, ease: easeOut },
        t + 0.04
      );
    }

    if (pill) {
      tl.fromTo(pill, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.34, ease: easeOut }, t + 0.12);
    }

    if (headlines.length) {
      tl.fromTo(
        headlines,
        { opacity: 0, y: 44 },
        { opacity: 1, y: 0, duration: 0.42, ease: easeOut },
        t + 0.16
      );
    }

    if (bullets.length) {
      tl.fromTo(
        bullets,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.36, stagger: 0.05, ease: easeOut },
        t + 0.22
      );
    }

    if (visuals.length) {
      tl.fromTo(
        visuals,
        { opacity: 0, y: 52, scale: 1.05 },
        { opacity: 1, y: 0, scale: 1, duration: 0.58, ease: easeOut },
        t + 0.08
      );
    }

    if (!isLast) {
      const exitT = t + 0.52;
      const exitDur = 0.48;
      if (visuals.length) {
        tl.to(visuals, { opacity: 0, y: -32, scale: 0.97, duration: exitDur * 0.9, ease: easeIn }, exitT);
      }
      if (bullets.length) {
        tl.to(bullets, { opacity: 0, y: -16, duration: exitDur * 0.65, stagger: 0.022, ease: easeIn }, exitT + 0.02);
      }
      if (headlines.length) {
        tl.to(headlines, { opacity: 0, y: -36, duration: exitDur * 0.85, ease: easeIn }, exitT + 0.03);
      }
      if (pill) {
        tl.to(pill, { opacity: 0, y: -18, duration: exitDur * 0.72, ease: easeIn }, exitT + 0.04);
      }
      if (card) {
        tl.to(card, { opacity: 0, y: -34, scale: 0.94, duration: exitDur, ease: easeIn }, exitT + 0.02);
      }
    }
  });

  if (leadGroups.length) {
    tl.to(
      leadGroups,
      { opacity: 1, y: 0, duration: 0.42, stagger: 0.07, ease: easeOut },
      (n - 1) * unit + 0.28
    );
  }
  if (leadCards.length) {
    tl.to(
      leadCards,
      { opacity: 1, y: 0, duration: 0.38, stagger: 0.032, ease: easeOut },
      (n - 1) * unit + 0.36
    );
  }
}

// ─── Key differentiators — cinematic scroll entrance ───
function initDifferentiatorsShowcase() {
  const section = document.querySelector('.diff-showcase#differentiators');
  if (!section) return;

  const sectionAnimEls = section.querySelectorAll('[data-diff-section-animate]');
  if (!sectionAnimEls.length) return;

  const reduceMotion = prefersReducedMotion();

  if (reduceMotion) {
    gsap.set(sectionAnimEls, { opacity: 1, y: 0, scale: 1 });
    return;
  }

  gsap.set(sectionAnimEls, { opacity: 0, y: 48 });

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: {
      trigger: section,
      start: 'top 72%',
      toggleActions: 'play none none none',
    },
  });

  tl.to(sectionAnimEls, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    stagger: 0.12,
    ease: 'power4.out',
  });
}

// ─── Key differentiators — full-window tabs + motion ───
function initDiffPremiumSlider() {
  const root = document.querySelector('[data-diff-window]');
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll('[data-diff-tab]'));
  const panels = Array.from(root.querySelectorAll('[data-diff-panel]'));
  const progressBar = root.querySelector('[data-diff-progress]');
  const stage = root.querySelector('.diff-window__stage');

  function getActiveBrowser() {
    const active = root.querySelector('[data-diff-panel].is-active');
    return active ? active.querySelector('[data-diff-browser]') : null;
  }

  if (!tabs.length || !panels.length) return;

  const reduceMotion = prefersReducedMotion();
  const compactMode = isMobileViewport() || isCoarsePointer();
  const autoDuration = 4.8;
  let index = Math.max(0, tabs.findIndex((tab) => tab.classList.contains('is-active')));
  let autoplayTimer = null;
  let progressTween = null;

  function restartProgress() {
    if (!progressBar) return;
    if (progressTween) progressTween.kill();
    gsap.set(progressBar, { scaleX: 0 });
    if (reduceMotion || compactMode || tabs.length <= 1) return;
    progressTween = gsap.to(progressBar, {
      scaleX: 1,
      duration: autoDuration,
      ease: 'none',
    });
  }

  function animatePanel(panel) {
    if (!panel || reduceMotion || compactMode) return;
    const badge = panel.querySelector('[data-diff-animate]:first-child');
    const title = panel.querySelector('.diff-pillars__title');
    const desc = panel.querySelector('.diff-pillars__desc') || panel.querySelector('.diff-pillars__list');
    const browser = panel.querySelector('[data-diff-browser]');
    const floater = panel.querySelector('[data-diff-float]');

    const tl = gsap.timeline({ defaults: { ease: 'power3.out', overwrite: 'auto' } });

    if (badge) {
      tl.fromTo(badge, { opacity: 0, y: 20, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.5 }, 0);
    }
    if (title) {
      tl.fromTo(title, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.65 }, 0.08);
    }
    if (desc) {
      tl.fromTo(desc, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6 }, 0.16);
    }
    if (browser) {
      tl.fromTo(browser, { opacity: 0, y: 40, scale: 0.96, rotateY: -4 }, { opacity: 1, y: 0, scale: 1, rotateY: 0, duration: 0.8, ease: 'power4.out' }, 0.1);
    }
    if (floater) {
      tl.fromTo(floater, { opacity: 0, y: 16, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.6 }, 0.3);
    }
  }

  function syncPanels({ initial } = {}) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('tabindex', active ? '0' : '-1');
    });

    panels.forEach((panel, i) => {
      const active = i === index;
      panel.classList.toggle('is-active', active);
      panel.setAttribute('aria-hidden', active ? 'false' : 'true');
      gsap.set(panel, {
        opacity: active ? 1 : 0,
        visibility: active ? 'visible' : 'hidden',
        y: active ? 0 : 24,
      });
      if (active && !initial) {
        animatePanel(panel);
      }
    });

    restartProgress();
  }

  function goTo(i, { initial = false } = {}) {
    index = (i + tabs.length) % tabs.length;
    syncPanels({ initial });
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
    autoplayTimer = null;
    if (progressTween) progressTween.kill();
  }

  function startAutoplay() {
    if (reduceMotion || compactMode || tabs.length <= 1) return;
    stopAutoplay();
    restartProgress();
    autoplayTimer = window.setInterval(() => {
      goTo(index + 1);
    }, autoDuration * 1000);
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      stopAutoplay();
      goTo(i);
      if (compactMode) {
        requestAnimationFrame(() => {
          tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        });
      }
    });
  });

  root.addEventListener('pointerenter', stopAutoplay);
  root.addEventListener('pointerleave', startAutoplay);
  root.addEventListener('focusin', stopAutoplay);
  root.addEventListener('focusout', () => {
    window.setTimeout(() => {
      if (!root.contains(document.activeElement)) startAutoplay();
    }, 0);
  });

  if (stage && !reduceMotion && !compactMode) {
    stage.addEventListener('pointermove', (event) => {
      const browserEl = getActiveBrowser();
      if (!browserEl) return;
      const rect = stage.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(browserEl, {
        rotateY: px * 10,
        rotateX: py * -8,
        x: px * 12,
        y: py * 8,
        duration: 0.45,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    });

    stage.addEventListener('pointerleave', () => {
      const browserEl = getActiveBrowser();
      if (!browserEl) return;
      gsap.to(browserEl, {
        rotateY: 0,
        rotateX: 0,
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'power3.out',
      });
    });
  }

  goTo(index, { initial: true });
  startAutoplay();
}

function initStatsCounter() {
  document.querySelectorAll('.stats__item').forEach((item) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 88%',
        toggleActions: 'play none none none',
        onEnter: () => {
          const numEl = item.querySelector('.stats__number');
          if (!numEl) return;
          const target = parseInt(numEl.dataset.count);

          gsap.to({ val: 0 }, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function () {
              numEl.textContent = Math.round(this.targets()[0].val);
            }
          });
        }
      }
    });
  });
}

// ─── Contact Form Reveal ────────────────────────────
function initContactReveal() {
  const formGroups = document.querySelectorAll('.contact__form [data-reveal], .contact__submit, .contact__subtitle');
  const reduce = prefersReducedMotion();
  formGroups.forEach((el, i) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: reduce ? 0.4 : 0.95,
      delay: reduce ? 0 : i * 0.07,
      ease: reduce ? 'power2.out' : 'expo.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    });
  });
}

// ─── Nav: visible in hero; after hero, slide up (hide) on scroll down; only reappear on scroll up ────
function initNavEffect() {
  const navOuter = document.getElementById('navOuter');
  const hero = document.getElementById('hero');
  if (!navOuter || !hero || !window.gsap) return;

  function heroBottom() {
    return hero.offsetTop + hero.offsetHeight;
  }

  function hideYOffset() {
    const h = navOuter.offsetHeight || navOuter.getBoundingClientRect().height;
    return -(h + 20);
  }

  const reduce = prefersReducedMotion();
  const animDuration = reduce ? 0.06 : 0.18;

  let lastScrollY = lenis.scroll;

  function updateNavFromScroll() {
    const scroll = lenis.scroll;
    const threshold = heroBottom() - 2;
    const pastHero = scroll >= threshold;
    const prevY = lastScrollY;
    lastScrollY = scroll;

    if (!pastHero) {
      gsap.to(navOuter, {
        y: 0,
        duration: animDuration,
        ease: reduce ? 'power2.out' : 'expo.out',
        overwrite: 'auto',
      });
      return;
    }

    if (scroll < prevY) {
      gsap.to(navOuter, {
        y: 0,
        duration: animDuration,
        ease: reduce ? 'power2.out' : 'expo.out',
        overwrite: 'auto',
      });
    } else if (scroll > prevY) {
      gsap.to(navOuter, {
        y: hideYOffset(),
        duration: animDuration,
        ease: reduce ? 'power2.out' : 'expo.in',
        overwrite: 'auto',
      });
    }
  }

  function onResize() {
    const scroll = lenis.scroll;
    const pastHero = scroll >= heroBottom() - 2;
    const y = Number(gsap.getProperty(navOuter, 'y')) || 0;
    if (!pastHero) {
      gsap.set(navOuter, { y: 0 });
    } else if (y < -4) {
      gsap.set(navOuter, { y: hideYOffset() });
    }
    lastScrollY = scroll;
  }

  lenis.on('scroll', updateNavFromScroll);
  window.addEventListener('resize', onResize, { passive: true });
  requestAnimationFrame(() => {
    lastScrollY = lenis.scroll;
    updateNavFromScroll();
  });
}

// ─── Grid + Gradient Parallax ───────────────────────
function initParallax() {
  const grid = document.querySelector('.hero__grid-overlay');
  if (grid) {
    gsap.to(grid, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.85,
      },
    });
  }

  const gradient = document.querySelector('.hero__gradient');
  if (gradient) {
    gsap.to(gradient, {
      xPercent: 10,
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.85,
      },
    });
  }
}

// ─── Key differentiators: animated background elements ─
function initDiffShowcaseAmbience() {
  const root = document.querySelector('.diff-showcase#differentiators');
  if (!root) return;

  const reduceMotion = shouldToneDownMotion();
  if (reduceMotion) return;

  const orbs = root.querySelectorAll('.diff-nexus-bg__orb');
  const rings = root.querySelectorAll('.diff-nexus-bg__ring');
  const dots = root.querySelectorAll('.diff-nexus-bg__dot');
  const lines = root.querySelectorAll('.diff-nexus-bg__line');
  const crosses = root.querySelectorAll('.diff-nexus-bg__cross');

  orbs.forEach((orb, i) => {
    const presets = [
      { x: 40, y: -30, s: 1.15, d: 12 },
      { x: -35, y: 25, s: 1.1, d: 14.5 },
      { x: 25, y: -20, s: 1.12, d: 11 },
    ];
    const p = presets[i % presets.length];
    gsap.to(orb, {
      x: p.x, y: p.y, scale: p.s,
      duration: p.d,
      repeat: -1, yoyo: true,
      ease: 'sine.inOut',
    });
  });

  rings.forEach((ring, i) => {
    gsap.to(ring, {
      rotation: i === 0 ? 360 : -360,
      duration: 50 + i * 15,
      repeat: -1,
      ease: 'none',
      transformOrigin: '50% 50%',
    });
    gsap.to(ring, {
      x: i === 0 ? 30 : -25,
      y: i === 0 ? -20 : 18,
      duration: 16 + i * 4,
      repeat: -1, yoyo: true,
      ease: 'sine.inOut',
    });
  });

  dots.forEach((dot, i) => {
    const angle = (i / dots.length) * Math.PI * 2;
    const radius = 15 + (i % 3) * 8;
    gsap.to(dot, {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      scale: 0.6 + Math.random() * 0.8,
      opacity: 0.15 + Math.random() * 0.4,
      duration: 4 + i * 1.2,
      repeat: -1, yoyo: true,
      ease: 'sine.inOut',
      delay: i * 0.4,
    });
  });

  lines.forEach((line, i) => {
    gsap.fromTo(line,
      { scaleX: 0, opacity: 0 },
      {
        scaleX: 1, opacity: 1,
        duration: 2.5,
        repeat: -1, yoyo: true,
        ease: 'power2.inOut',
        delay: i * 1.8,
        transformOrigin: i === 0 ? 'left center' : 'right center',
      }
    );
    gsap.to(line, {
      y: i === 0 ? 20 : -15,
      duration: 8 + i * 3,
      repeat: -1, yoyo: true,
      ease: 'sine.inOut',
    });
  });

  crosses.forEach((cross, i) => {
    gsap.to(cross, {
      rotation: 180,
      duration: 10 + i * 5,
      repeat: -1,
      ease: 'none',
      transformOrigin: '50% 50%',
    });
    gsap.to(cross, {
      x: i === 0 ? 18 : -14,
      y: i === 0 ? -12 : 16,
      scale: 0.8 + Math.random() * 0.4,
      duration: 7 + i * 3,
      repeat: -1, yoyo: true,
      ease: 'sine.inOut',
    });
  });

  gsap.to(root.querySelector('.diff-nexus-bg'), {
    yPercent: -6,
    ease: 'none',
    scrollTrigger: {
      trigger: root,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.2,
    },
  });
}

// ─── Products section: ambient motion (orbs + parallax) ─
function initSolutionShowcaseAmbience() {
  const root = document.querySelector('#products');
  if (!root) return;

  const bg = root.querySelector('.solution-showcase__bg');
  const orbs = root.querySelectorAll('.solution-showcase__orb');
  const reduceMotion = shouldToneDownMotion();

  if (!reduceMotion && orbs.length) {
    orbs.forEach((orb, i) => {
      const dx = i === 0 ? 28 : i === 1 ? -32 : 20;
      const dy = i === 2 ? -26 : 18;
      gsap.to(orb, {
        x: dx,
        y: dy,
        duration: 10.5 + i * 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });
  }

  if (bg && ScrollTrigger) {
    gsap.to(bg, {
      yPercent: -7,
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.1,
      },
    });
  }
}

// ─── Solution showcase tabs (light section) ─────────
function initSolutionShowcaseTabs() {
  const tabs = document.querySelectorAll('.solution-showcase__tab[data-tab]');
  const panels = document.querySelectorAll('.solution-showcase__panel');
  if (!tabs.length || !panels.length) return;

  function renderTabState(activeIndex) {
    tabs.forEach((btn, j) => {
      const isActive = j === activeIndex;
      btn.classList.toggle('solution-showcase__tab--active', isActive);
      btn.classList.toggle('solution-showcase__tab--mute', !isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    panels.forEach((panel, j) => {
      const on = j === activeIndex;
      panel.classList.toggle('is-active', on);
      panel.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.getAttribute('data-tab'), 10);
      if (Number.isNaN(i) || i < 0 || i >= tabs.length) return;
      renderTabState(i);
    });
  });

  renderTabState(0);
}

// ─── Smooth Scroll for Anchor Links ─────────────────
function initSmoothAnchors() {
  const headerOffset = () =>
    isMobileViewport() ? -72 : -80;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      if (prefersReducedMotion()) {
        lenis.scrollTo(target, { offset: headerOffset(), immediate: true });
        return;
      }

      const anchorDuration = isCoarsePointer() ? 1.05 : 1.45;
      lenis.scrollTo(target, {
        offset: headerOffset(),
        duration: anchorDuration,
        easing: lenisScrollEase,
      });
    });
  });
}

// ─── Orientation change → refresh layout ─────────────
function initOrientationHandler() {
  let prevWidth = window.innerWidth;
  let debounceTimer = null;

  function onResize() {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const newWidth = window.innerWidth;
      if (Math.abs(newWidth - prevWidth) > 50) {
        prevWidth = newWidth;
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      }
    }, 200);
  }

  window.addEventListener('resize', onResize, { passive: true });

  if ('orientation' in screen) {
    screen.orientation.addEventListener('change', () => {
      setTimeout(() => {
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      }, 350);
    });
  }
}

// ─── Initialize Everything ──────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initSecurityRuntimeAudit('run1');
  runPreloader();
  initHeroVideo();
  initHeroHeadlineRotate();
  initDNAParallax();
  initNewsBannerScrollReveal();
  initMarquee();
  initRevealAnimations();
  initCardAnimations();
  initAboutCinematic();
  initDifferentiatorsShowcase();
  initDiffPremiumSlider();
  initStatsCounter();
  initContactReveal();
  initNavEffect();
  initParallax();
  initSolutionShowcaseTabs();
  initSolutionShowcaseAmbience();
  initDiffShowcaseAmbience();
  initSmoothAnchors();
  initOrientationHandler();
  requestAnimationFrame(() => ScrollTrigger.refresh());
});
