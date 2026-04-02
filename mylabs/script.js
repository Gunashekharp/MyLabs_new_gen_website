document.addEventListener('DOMContentLoaded', () => {

  // ── Lenis Smooth Scrolling ──
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Integrate Lenis with GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // ── Molecular Background Animation ──
  (function initMolecularBg() {
    const canvas = document.getElementById('molecularCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const hero = canvas.parentElement;
    let W, H, mouse = { x: -9999, y: -9999 };

    function resize() {
      const rect = hero.getBoundingClientRect();
      W = canvas.width = rect.width;
      H = canvas.height = rect.height;
    }
    resize();
    window.addEventListener('resize', resize);
    hero.addEventListener('mousemove', e => {
      const rect = hero.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    hero.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

    const COLORS = {
      cyan: 'rgba(0, 174, 169,',
      blue: 'rgba(25, 134, 194,',
      teal: 'rgba(0, 200, 190,',
      light: 'rgba(120, 220, 220,'
    };
    const colorKeys = Object.keys(COLORS);

    class Atom {
      constructor(x, y) {
        this.baseX = x; this.baseY = y; this.x = x; this.y = y;
        this.z = (Math.random() - 0.5) * 300;
        this.radius = 4 + Math.random() * 10;
        this.colorBase = COLORS[colorKeys[Math.floor(Math.random() * colorKeys.length)]];
        this.phase = Math.random() * Math.PI * 2;
        this.speed = 0.2 + Math.random() * 0.4;
        this.orbit = 10 + Math.random() * 22;
      }
      update(t) {
        this.x = this.baseX + Math.sin(t * this.speed + this.phase) * this.orbit;
        this.y = this.baseY + Math.cos(t * this.speed * 0.7 + this.phase) * this.orbit * 0.6;
        const dx = mouse.x - this.x, dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 160) {
          const force = (160 - dist) / 160 * 0.3;
          this.x -= dx * force * 0.05;
          this.y -= dy * force * 0.05;
        }
      }
      draw() {
        const scale = (800 + this.z) / 1100;
        const r = this.radius * scale;
        const alpha = 0.6 * scale;
        const grad = ctx.createRadialGradient(this.x - r * 0.25, this.y - r * 0.25, r * 0.05, this.x, this.y, r);
        grad.addColorStop(0, 'rgba(255,255,255,' + alpha * 0.9 + ')');
        grad.addColorStop(0.35, this.colorBase + alpha + ')');
        grad.addColorStop(1, this.colorBase + '0)');
        ctx.beginPath(); ctx.arc(this.x, this.y, r, 0, Math.PI * 2); ctx.fillStyle = grad; ctx.fill();
        const glow = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, r * 2.8);
        glow.addColorStop(0, this.colorBase + (alpha * 0.25) + ')');
        glow.addColorStop(1, this.colorBase + '0)');
        ctx.beginPath(); ctx.arc(this.x, this.y, r * 2.8, 0, Math.PI * 2); ctx.fillStyle = glow; ctx.fill();
      }
    }

    class Bond {
      constructor(a, b) { this.a = a; this.b = b; }
      draw() {
        const dx = this.b.x - this.a.x, dy = this.b.y - this.a.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 220) return;
        const alpha = Math.max(0, 0.35 * (1 - dist / 220));
        const grad = ctx.createLinearGradient(this.a.x, this.a.y, this.b.x, this.b.y);
        grad.addColorStop(0, this.a.colorBase + alpha + ')');
        grad.addColorStop(1, this.b.colorBase + alpha + ')');
        ctx.beginPath(); ctx.moveTo(this.a.x, this.a.y); ctx.lineTo(this.b.x, this.b.y);
        ctx.strokeStyle = grad; ctx.lineWidth = 1.2; ctx.stroke();
      }
    }

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * W; this.y = Math.random() * H;
        this.size = Math.random() * 1.8 + 0.3;
        this.vx = (Math.random() - 0.5) * 0.4; this.vy = (Math.random() - 0.5) * 0.4;
        this.alpha = Math.random() * 0.45 + 0.05;
        this.color = Math.random() > 0.5 ? COLORS.cyan : COLORS.blue;
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10) this.reset();
      }
      draw() {
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.alpha + ')'; ctx.fill();
      }
    }

    class DNAHelix {
      constructor(x, y, len, angle) { this.x = x; this.y = y; this.len = len; this.angle = angle; }
      draw(t) {
        ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.angle);
        const step = 7, amp = 18;
        for (let i = 0; i < this.len; i += step) {
          const p1 = Math.sin(i * 0.045 + t * 1.2) * amp;
          const p2 = Math.sin(i * 0.045 + t * 1.2 + Math.PI) * amp;
          const a = 0.1 + 0.06 * Math.sin(i * 0.02 + t);
          ctx.fillStyle = COLORS.cyan + a + ')'; ctx.beginPath(); ctx.arc(p1, i, 2.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = COLORS.blue + a + ')'; ctx.beginPath(); ctx.arc(p2, i, 2.2, 0, Math.PI * 2); ctx.fill();
          if (i % 21 === 0) {
            ctx.beginPath(); ctx.moveTo(p1, i); ctx.lineTo(p2, i);
            ctx.strokeStyle = COLORS.light + (a * 0.4) + ')'; ctx.lineWidth = 0.8; ctx.stroke();
          }
        }
        ctx.restore();
      }
    }

    class OrbitalRing {
      constructor(cx, cy, rx, ry, speed, color) {
        this.cx = cx; this.cy = cy; this.rx = rx; this.ry = ry; this.speed = speed; this.color = color;
      }
      draw(t) {
        ctx.save(); ctx.translate(this.cx, this.cy); ctx.rotate(t * this.speed * 0.08);
        ctx.beginPath(); ctx.ellipse(0, 0, this.rx, this.ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = this.color + '0.14)'; ctx.lineWidth = 1; ctx.setLineDash([3, 7]); ctx.stroke(); ctx.setLineDash([]);
        const da = t * this.speed, dx = Math.cos(da) * this.rx, dy = Math.sin(da) * this.ry;
        ctx.beginPath(); ctx.arc(dx, dy, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = this.color + '0.7)'; ctx.fill(); ctx.restore();
      }
    }

    class HexGrid {
      constructor(x, y, size, rows, cols) { this.x = x; this.y = y; this.size = size; this.rows = rows; this.cols = cols; }
      draw(t) {
        ctx.save(); ctx.translate(this.x, this.y);
        ctx.strokeStyle = COLORS.cyan + (0.04 + 0.02 * Math.sin(t * 0.4)) + ')'; ctx.lineWidth = 0.5;
        const s = this.size, h = s * Math.sqrt(3);
        for (let r = 0; r < this.rows; r++) {
          for (let c = 0; c < this.cols; c++) {
            const cx = c * s * 1.5, cy = r * h + (c % 2 === 1 ? h / 2 : 0);
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
              const angle = Math.PI / 3 * i + Math.PI / 6;
              const px = cx + s * 0.5 * Math.cos(angle), py = cy + s * 0.5 * Math.sin(angle);
              i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            }
            ctx.closePath(); ctx.stroke();
          }
        }
        ctx.restore();
      }
    }

    let atoms = [], bonds = [], particles = [], dnaHelixes = [], rings = [], hexGrids = [];

    function buildMolecule(cx, cy, count, spread) {
      const start = atoms.length;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
        const dist = 25 + Math.random() * spread;
        atoms.push(new Atom(cx + Math.cos(angle) * dist, cy + Math.sin(angle) * dist));
      }
      for (let i = start; i < atoms.length; i++) {
        const partner = start + ((i - start + 1) % count);
        bonds.push(new Bond(atoms[i], atoms[partner]));
        if (Math.random() > 0.55) {
          const cross = start + Math.floor(Math.random() * count);
          if (cross !== i) bonds.push(new Bond(atoms[i], atoms[cross]));
        }
      }
    }

    function initScene() {
      atoms = []; bonds = []; particles = []; dnaHelixes = []; rings = []; hexGrids = [];
      buildMolecule(W * 0.5, H * 0.42, 12, 110);
      buildMolecule(W * 0.15, H * 0.3, 7, 65);
      buildMolecule(W * 0.85, H * 0.55, 7, 65);
      buildMolecule(W * 0.3, H * 0.75, 5, 50);
      buildMolecule(W * 0.72, H * 0.22, 5, 50);
      buildMolecule(W * 0.6, H * 0.8, 4, 40);
      for (let i = 0; i < 150; i++) particles.push(new Particle());
      dnaHelixes.push(new DNAHelix(W * 0.08, -10, H + 20, 0.08));
      dnaHelixes.push(new DNAHelix(W * 0.92, -10, H + 20, -0.08));
      rings.push(new OrbitalRing(W * 0.5, H * 0.42, 170, 68, 0.7, COLORS.cyan));
      rings.push(new OrbitalRing(W * 0.5, H * 0.42, 230, 95, -0.45, COLORS.blue));
      rings.push(new OrbitalRing(W * 0.5, H * 0.42, 290, 120, 0.25, COLORS.teal));
      hexGrids.push(new HexGrid(W * 0.03, H * 0.55, 28, 7, 8));
      hexGrids.push(new HexGrid(W * 0.62, H * 0.03, 24, 5, 7));
    }

    initScene();

    let lastResize = 0;
    window.addEventListener('resize', () => {
      const now = Date.now();
      if (now - lastResize > 300) { lastResize = now; resize(); initScene(); }
    });

    let time = 0;
    function animate() {
      time += 0.014;
      ctx.clearRect(0, 0, W, H);
      hexGrids.forEach(h => h.draw(time));
      dnaHelixes.forEach(d => d.draw(time));
      rings.forEach(r => r.draw(time));
      bonds.forEach(b => b.draw());
      atoms.forEach(a => { a.update(time); a.draw(); });
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    }
    animate();
  })();

  // ── Hero Slides ──
  const heroSlides = [
    {
      title: 'From Innovation to Impact &mdash; We Power the <span class="highlight">Entire Diagnostics Ecosystem</span>',
      sub: 'A unified platform integrating technologies, access, and intelligence at national scale.'
    },
    {
      title: 'Powering India\u2019s <span class="highlight">Diagnostics Acceleration</span>',
      sub: 'Enabling public health programs, national screening, and last-mile access.'
    }
  ];

  const heroTitle = document.getElementById('heroTitle');
  const heroSub = document.getElementById('heroSub');
  const indicators = document.querySelectorAll('.indicator');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    currentSlide = index;
    heroTitle.style.opacity = '0';
    heroSub.style.opacity = '0';
    setTimeout(() => {
      heroTitle.innerHTML = heroSlides[index].title;
      heroSub.textContent = heroSlides[index].sub;
      heroTitle.style.opacity = '1';
      heroSub.style.opacity = '1';
    }, 400);
    indicators.forEach((ind, i) => { ind.classList.toggle('active', i === index); });
  }

  function nextSlide() { showSlide((currentSlide + 1) % heroSlides.length); }
  function startSlideshow() { clearInterval(slideInterval); slideInterval = setInterval(nextSlide, 6000); }
  indicators.forEach(ind => {
    ind.addEventListener('click', () => { showSlide(Number(ind.dataset.index)); startSlideshow(); });
  });
  startSlideshow();

  // ── Navbar scroll effect ──
  const navbar = document.getElementById('navbar');

  function handleScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ── Active nav link tracking ──
  const navSections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[data-section]');

  function updateActiveLink() {
    const scrollY = window.scrollY + 120;
    let currentSection = '';
    navSections.forEach(section => {
      const top = section.offsetTop, height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) currentSection = section.getAttribute('id');
    });
    navAnchors.forEach(anchor => {
      anchor.classList.toggle('active-link', anchor.dataset.section === currentSection);
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // ── Mobile menu ──
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ── Scroll reveal with staggered delays ──
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  reveals.forEach(el => revealObserver.observe(el));

  // ── Stat counter animation with easing ──
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCount(el, parseInt(el.dataset.target, 10));
        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNumbers.forEach(el => statObserver.observe(el));

  function animateCount(el, target) {
    const duration = 1200, startTime = performance.now();
    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      el.textContent = Math.round(easeOutCubic(progress) * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ── Subtle tilt effect on cards ──
  const isTouchDevice = 'ontouchstart' in window;
  if (!isTouchDevice) {
    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const rotateX = ((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -4;
        const rotateY = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 4;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  // ── Parallax on hero shapes ──
  const shapes = document.querySelectorAll('.shape');
  if (!isTouchDevice && shapes.length) {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      shapes.forEach((shape, i) => {
        const depth = (i + 1) * 12;
        shape.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
      });
    }, { passive: true });
  }

  // ══════════════════════════════════════════════════════
  // ── GSAP + Lenis — Products & Solutions Animations ──
  // ══════════════════════════════════════════════════════

  (function initProductsAnimations() {
    const psSection = document.querySelector('.ps-section');
    if (!psSection) return;

    // Section header: tag & title reveal
    const psTag = psSection.querySelector('.ps-tag');
    const psTitle = psSection.querySelector('.ps-title');

    if (psTag) {
      gsap.fromTo(psTag,
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: psTag, start: 'top 88%', toggleActions: 'play none none reverse' }
        }
      );
    }

    if (psTitle) {
      const titleWords = psTitle.innerHTML.split(/(<br\s*\/?>)/);
      psTitle.innerHTML = '';
      titleWords.forEach(part => {
        if (part.match(/<br\s*\/?>/)) {
          psTitle.innerHTML += '<br>';
        } else {
          const words = part.split(' ').filter(w => w.length > 0);
          words.forEach((word, i) => {
            const span = document.createElement('span');
            span.style.display = 'inline-block';
            span.style.overflow = 'hidden';
            span.innerHTML = `<span class="ps-title-word" style="display:inline-block">${word}</span>`;
            psTitle.appendChild(span);
            if (i < words.length - 1) psTitle.appendChild(document.createTextNode(' '));
          });
        }
      });

      gsap.fromTo('.ps-title-word',
        { y: '110%', rotateX: -40 },
        {
          y: '0%', rotateX: 0, duration: 1, stagger: 0.06,
          ease: 'power4.out',
          scrollTrigger: { trigger: psTitle, start: 'top 85%', toggleActions: 'play none none reverse' }
        }
      );
    }

    // Product cards: staggered reveal with scale + rotation
    const psCards = gsap.utils.toArray('.ps-card');
    if (psCards.length) {
      gsap.fromTo(psCards,
        { opacity: 0, y: 80, scale: 0.85, rotateY: 12 },
        {
          opacity: 1, y: 0, scale: 1, rotateY: 0,
          duration: 0.9, stagger: { each: 0.12, from: 'start' },
          ease: 'power3.out',
          scrollTrigger: { trigger: '.ps-cards-row', start: 'top 82%', toggleActions: 'play none none reverse' }
        }
      );
    }

    // Magnetic hover on product cards
    if (!isTouchDevice) {
      psCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          gsap.to(card, {
            x: x * 0.15, y: y * 0.15,
            rotateY: x * 0.04, rotateX: -y * 0.04,
            duration: 0.4, ease: 'power2.out'
          });
        });
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { x: 0, y: 0, rotateY: 0, rotateX: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
        });
      });
    }

    // Spotlight card: split reveal animation
    const spotlight = document.getElementById('psSpotlight');
    if (spotlight) {
      const spotlightText = spotlight.querySelector('.ps-spotlight-text');
      const spotlightVisual = spotlight.querySelector('.ps-spotlight-visual');
      const spotlightBadge = spotlight.querySelector('.ps-spotlight-badge');
      const spotlightQuote = spotlight.querySelector('.ps-spotlight-quote');
      const spotlightLink = spotlight.querySelector('.ps-spotlight-link');

      const spotTl = gsap.timeline({
        scrollTrigger: {
          trigger: spotlight,
          start: 'top 78%',
          toggleActions: 'play none none reverse'
        }
      });

      spotTl.fromTo(spotlight,
        { opacity: 0, y: 60, clipPath: 'inset(8% 8% 8% 8% round 28px)' },
        { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.2, ease: 'power4.out' }
      );

      if (spotlightBadge) {
        spotTl.fromTo(spotlightBadge,
          { opacity: 0, x: -30, scale: 0.8 },
          { opacity: 1, x: 0, scale: 1, duration: 0.7, ease: 'back.out(1.7)' }, '-=0.6'
        );
      }

      if (spotlightQuote) {
        spotTl.fromTo(spotlightQuote,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4'
        );
      }

      if (spotlightLink) {
        spotTl.fromTo(spotlightLink,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3'
        );
      }

      if (spotlightVisual) {
        spotTl.fromTo(spotlightVisual.querySelector('.ps-spotlight-img'),
          { scale: 1.15, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.4, ease: 'power3.out' }, '-=1.0'
        );
      }

      // Stats counter animation with GSAP
      const statValues = spotlight.querySelectorAll('.ps-stat-value[data-count]');
      statValues.forEach(stat => {
        const target = parseInt(stat.dataset.count, 10);
        const suffix = stat.textContent.includes('%') ? '%' : '';

        spotTl.fromTo(stat.parentElement,
          { opacity: 0, y: 30, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.4)' }, '-=0.5'
        );

        ScrollTrigger.create({
          trigger: stat,
          start: 'top 90%',
          onEnter: () => {
            gsap.fromTo(stat, { innerText: 0 }, {
              innerText: target,
              duration: 2,
              ease: 'power2.out',
              snap: { innerText: 1 },
              onUpdate: function() {
                stat.textContent = Math.round(gsap.getProperty(stat, 'innerText')) + suffix;
              }
            });
          },
          once: true
        });
      });
    }

    // Detail cards: staggered parallax reveal
    const detailCards = gsap.utils.toArray('.ps-detail-card');
    if (detailCards.length) {
      detailCards.forEach((card, i) => {
        const yOffset = 60 + (i % 2 === 0 ? 20 : 0);
        const rotation = i % 2 === 0 ? -3 : 3;

        gsap.fromTo(card,
          { opacity: 0, y: yOffset, rotate: rotation, scale: 0.92 },
          {
            opacity: 1, y: 0, rotate: 0, scale: 1,
            duration: 1, delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 86%', toggleActions: 'play none none reverse' }
          }
        );

        // Parallax on scroll
        const speed = parseFloat(card.dataset.speed) || 1;
        gsap.to(card, {
          y: () => (1 - speed) * 100,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5
          }
        });
      });

      // Magnetic hover on detail cards
      if (!isTouchDevice) {
        detailCards.forEach(card => {
          card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(card, {
              rotateY: x * 0.02, rotateX: -y * 0.02,
              x: x * 0.08, y: y * 0.08,
              duration: 0.3, ease: 'power2.out',
              overwrite: 'auto'
            });
          });
          card.addEventListener('mouseleave', () => {
            gsap.to(card, {
              rotateY: 0, rotateX: 0, x: 0, y: 0,
              duration: 0.8, ease: 'elastic.out(1, 0.4)',
              overwrite: 'auto'
            });
          });
        });
      }
    }

    // Section background parallax
    gsap.to('.ps-section::before', {
      yPercent: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: '.ps-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2
      }
    });

  })();

  // ══════════════════════════════════════════════
  // ── GSAP animations for other sections ──
  // ══════════════════════════════════════════════

  // Tech showcase cards
  gsap.utils.toArray('.tech-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.8,
        delay: i * 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none reverse' }
      }
    );
  });

  // Differentiator cards
  gsap.utils.toArray('.diff-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 60, rotateX: -8 },
      {
        opacity: 1, y: 0, rotateX: 0, duration: 0.9,
        delay: i * 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 86%', toggleActions: 'play none none reverse' }
      }
    );
  });

  // Image banner parallax
  const bannerImg = document.querySelector('.image-banner img');
  if (bannerImg) {
    gsap.to(bannerImg, {
      yPercent: -15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.image-banner',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5
      }
    });
  }

  // CTA section reveal
  const ctaContent = document.querySelector('.cta-content');
  if (ctaContent) {
    gsap.fromTo(ctaContent,
      { opacity: 0, y: 60, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1, duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: { trigger: ctaContent, start: 'top 82%', toggleActions: 'play none none reverse' }
      }
    );
  }

  // ── Button ripple effect ──
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('btn-ripple');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });

  // ── Tech card parallax tilt on hover ──
  if (!isTouchDevice) {
    document.querySelectorAll('.tech-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
        card.style.transform = `perspective(600px) rotateY(${x}deg) rotateX(${y}deg) scale(1.02)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  // ── Smooth scroll via Lenis for anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -80, duration: 1.2 });
      }
    });
  });

});
