document.getElementById('yr').textContent = new Date().getFullYear();

if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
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
