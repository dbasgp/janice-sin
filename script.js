document.getElementById('yr').textContent = new Date().getFullYear();

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --- Reveal on scroll (calm fade-up) --- */
if (!reduced) {
  const targets = document.querySelectorAll('.work-head, .work-body, .full, .duo, .trio, .grid-5, .set-row, .lookbook, .intro, .about, .contact, .collection, .next-card');
  targets.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  targets.forEach(el => io.observe(el));
}

/* --- Subtle parallax on hero images --- */
if (!reduced) {
  const parallaxEls = document.querySelectorAll('.full[data-parallax]');
  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    parallaxEls.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      // progress: -1 (just entering from bottom) → 0 (centered) → 1 (leaving top)
      const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
      const offset = -p * 22; // max 22px in either direction
      el.style.setProperty('--py', offset.toFixed(1) + 'px');
    });
    ticking = false;
  };
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

/* --- Hero logo: fixed position, scroll-driven shrink + fade --- */
const hero = document.querySelector('.hero');
const heroLogo = document.querySelector('.hero-logo');
if (hero && heroLogo) {
  const START = 68;            // vmin — initial size (20% smaller than before)
  const END   = 22;            // vmin — ~1/3 of START
  const SHRINK_VH = 55;        // vh of scroll for full shrink
  const FADE_VH   = 22;        // vh of scroll over which the small logo fades out
  const RISE_VH   = 24;        // vh — how far the logo drifts upward across shrink + fade
  let ticking = false;
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

  const update = () => {
    const vh = window.innerHeight;
    const y = window.scrollY;
    const shrinkPx = vh * SHRINK_VH / 100;
    const fadePx   = vh * FADE_VH / 100;
    const totalPx  = shrinkPx + fadePx;

    // shrink phase
    const sp = Math.max(0, Math.min(1, y / shrinkPx));
    const size = START + (END - START) * easeOutCubic(sp);

    // upward drift across the entire shrink + fade window
    const rp = Math.max(0, Math.min(1, y / totalPx));
    const ty = -RISE_VH * rp;  // vh, negative = up

    // fade phase (after shrink completes)
    const fadeStart = shrinkPx;
    const fadeEnd   = totalPx;
    let opacity = 1;
    if (y > fadeStart) {
      opacity = 1 - Math.max(0, Math.min(1, (y - fadeStart) / (fadeEnd - fadeStart)));
    }

    heroLogo.style.setProperty('--logo-size', size.toFixed(2) + 'vmin');
    heroLogo.style.setProperty('--logo-y', ty.toFixed(2) + 'vh');
    heroLogo.style.setProperty('--logo-opacity', opacity.toFixed(3));
    heroLogo.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
    ticking = false;
  };
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}
