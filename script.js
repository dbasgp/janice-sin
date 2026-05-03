document.getElementById('yr').textContent = new Date().getFullYear();

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --- Reveal on scroll (calm fade-up) --- */
if (!reduced) {
  const targets = document.querySelectorAll('.work-head, .work-body, .full, .duo, .trio, .grid-5, .set-row, .lookbook, .intro, .about, .contact');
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
