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

// Motion enhances the rendered document. No content waits for JavaScript to appear.
const compactScreen = window.matchMedia('(max-width: 760px)');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionButton = document.querySelector('.art-live');
const diagram = document.querySelector('.scene');
const chapter = document.querySelector('.walkthrough');
const steps = [...document.querySelectorAll('.steps article')];
const phase = chapter.querySelector('.phase');
const progress = document.querySelector('.read-progress');
const identity = document.querySelector('.identity');
const body = document.body;
const clamp = value => Math.min(1, Math.max(0, value));
let frame = 0;
let active = -1;
let paused = false;
try { paused = localStorage.getItem('portfolio-motion') === 'paused'; } catch {}
const enabled = () => !motionPreference.matches && !paused;

function paintScroll() {
  frame = 0;
  if (!enabled()) return;
  const height = window.innerHeight;
  const maxScroll = document.documentElement.scrollHeight - height;
  const bounds = chapter.getBoundingClientRect();
  const nearby = bounds.top < height && bounds.bottom > 0;
  const positions = nearby ? steps.map(step => step.getBoundingClientRect()) : [];
  progress.style.transform = 'scaleX(' + clamp(window.scrollY / Math.max(1, maxScroll)) + ')';
  if (!compactScreen.matches && window.scrollY < height + 800) {
    identity.style.setProperty('--turn', Math.min(200, window.scrollY * .26) + 'deg');
    identity.style.setProperty('--drift', Math.min(75, window.scrollY * .12) + 'px');
  }
  if (!nearby) return;
  const focus = height * (window.innerWidth <= 760 ? .72 : .53);
  let current = 0;
  positions.forEach((box, i) => { if (box.top <= focus) current = i; });
  const fraction = clamp((focus - bounds.top) / Math.max(1, bounds.height));
  chapter.style.setProperty('--route', String(fraction));
  if (current === active) return;
  active = current;
  chapter.dataset.step = String(current);
  phase.textContent = ['01 / Client','02 / API','03 / Database'][current];
  steps.forEach((step, i) => step.classList.toggle('current', i === current));
}
function requestPaint() {
  if (enabled() && !frame) frame = requestAnimationFrame(paintScroll);
}

let fallback;
function syncMotion() {
  body.classList.toggle('paused', !enabled());
  motionButton.hidden = motionPreference.matches;
  motionButton.textContent = paused ? 'Play motion' : 'Pause motion';
  if (!enabled()) {
    active = -1;
    delete chapter.dataset.step;
    phase.textContent = 'Client → API → Database';
    steps.forEach(step => step.classList.remove('current'));
    diagram.removeAttribute('style');
    fallback?.disconnect();
    return;
  }
  requestPaint();
  if (fallback) document.querySelectorAll('.showpiece,.project-card,.offering,.steps article,.skills-grid article,.journey li,.section-heading,.contact-panel').forEach(el => fallback.observe(el));
}
if (!CSS.supports('animation-timeline: view()') && 'IntersectionObserver' in window && Element.prototype.animate) {
  fallback = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !enabled()) continue;
      fallback.unobserve(entry.target);
      entry.target.animate([{opacity:.38, transform:'translateY(46px) scale(.96)'},{opacity:1, transform:'none'}], {duration:620, easing:'cubic-bezier(.18,.72,.28,1)'});
    }
  });
}
motionButton.addEventListener('click', () => {
  paused = !paused;
  try { localStorage.setItem('portfolio-motion', paused ? 'paused' : 'on'); } catch {}
  syncMotion();
});
motionPreference.addEventListener('change', syncMotion);
window.addEventListener('scroll', requestPaint, { passive:true });
window.addEventListener('resize', requestPaint);
window.addEventListener('pageshow', requestPaint);
if ('ResizeObserver' in window) new ResizeObserver(requestPaint).observe(body);
diagram.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || !enabled()) return;
  const rect = diagram.getBoundingClientRect();
  diagram.style.setProperty('--rx', (0.5 - (e.clientY - rect.top) / rect.height) * 16 + 'deg');
  diagram.style.setProperty('--ry', ((e.clientX - rect.left) / rect.width - 0.5) * 18 + 'deg');
});
diagram.addEventListener('pointerleave', () => diagram.removeAttribute('style'));
syncMotion();
