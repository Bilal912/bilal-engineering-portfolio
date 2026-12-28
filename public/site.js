const controls = document.querySelector('.filters');
const cards = [...document.querySelectorAll('.project-card')];
const status = document.querySelector('#filter-status');
if (controls && cards.length) {
  controls.hidden = false;
  controls.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (!button || !controls.contains(button)) return;
    const filter = button.dataset.filter;
    controls.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    cards.forEach(card => { card.hidden = filter !== 'All' && card.dataset.category !== filter; });
    status.textContent = `${cards.filter(card => !card.hidden).length} projects shown.`;
  });
}


// Reveal off-screen cards once. Leave content visible without motion or observer support.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const targets = [...document.querySelectorAll('.project-card, .skills-grid article')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('is-pending');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  targets.forEach(target => {
    if (target.getBoundingClientRect().top < window.innerHeight) return;
    target.classList.add('motion-reveal', 'is-pending');
    observer.observe(target);
  });
  motionPreference.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    targets.forEach(target => target.classList.remove('motion-reveal', 'is-pending'));
  });
}
