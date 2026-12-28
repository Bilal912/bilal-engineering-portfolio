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
