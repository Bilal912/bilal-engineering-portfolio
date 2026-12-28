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
  const targets = [...document.querySelectorAll('.project-card, .skills-grid article, .journey li, .stories article, .migration')];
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

const motionButton = document.querySelector('.art-live[hidden]');
const diagram = document.querySelector('.scene');
if (motionButton && diagram) {
  const syncMotion = () => {
    motionButton.hidden = motionPreference.matches;
    motionButton.textContent = document.body.classList.contains('paused') ? 'Play motion' : 'Pause motion';
  };
  motionButton.addEventListener('click', () => {
    document.body.classList.toggle('paused');
    syncMotion();
  });
  syncMotion();
  motionPreference.addEventListener('change', syncMotion);
  diagram.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || motionPreference.matches || document.body.classList.contains('paused')) return;
    const rect = diagram.getBoundingClientRect();
    diagram.style.setProperty('--rx', (0.5 - (e.clientY - rect.top) / rect.height) * 16 + 'deg');
    diagram.style.setProperty('--ry', ((e.clientX - rect.left) / rect.width - 0.5) * 18 + 'deg');
  });
  diagram.addEventListener('pointerleave', () => diagram.removeAttribute('style'));
}
