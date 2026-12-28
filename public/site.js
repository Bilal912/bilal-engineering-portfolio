const controls = document.querySelector('.code-controls');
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
    const count = cards.filter(card => !card.hidden).length;
    status.textContent = count + (count === 1 ? ' project shown.' : ' projects shown.');
  });
}


// Reveal off-screen cards once. Leave content visible without motion or observer support.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const targets = [...document.querySelectorAll('.project-card, .skills-grid article, .journey li, .stories article, .migration, .showpiece, .offering')];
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

const galleryControls = document.querySelector('.gallery-controls');
const pieces = Array.from(document.querySelectorAll('.showpiece'));
const viewer = document.querySelector('.viewer');
const galleryStatus = document.getElementById('gallery-status');
if (galleryControls && pieces.length) {
  galleryControls.hidden = false;
  galleryControls.addEventListener('click', event => {
    const choice = event.target.closest('button[data-group]');
    if (!choice) return;
    galleryControls.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === choice)));
    pieces.forEach(item => {
      item.hidden = choice.dataset.group !== 'All' && item.dataset.group !== choice.dataset.group;
    });
    galleryStatus.textContent = pieces.filter(item => !item.hidden).length + ' projects in gallery.';
  });
}
if (viewer && viewer.showModal) {
  let index = 0;
  let visible = [];
  const show = position => {
    index = (position + visible.length) % visible.length;
    const piece = visible[index];
    const image = piece.querySelector('img');
    viewer.querySelector('img').src = image.src;
    viewer.querySelector('img').alt = image.alt;
    viewer.querySelector('h3').textContent = piece.querySelector('h3').textContent;
    viewer.querySelector('[role=status]').textContent = (index + 1) + ' / ' + visible.length;
  };
  pieces.forEach(piece => piece.querySelector('.preview').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    visible = pieces.filter(item => !item.hidden);
    show(visible.indexOf(piece));
    viewer.showModal();
  }));
  viewer.querySelector('.prev').onclick = () => show(index - 1);
  viewer.querySelector('.next').onclick = () => show(index + 1);
  viewer.querySelector('.close-view').onclick = () => viewer.close();
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
}
