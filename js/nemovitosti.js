document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('propertiesGrid');
  const tabs = document.querySelectorAll('.properties__tab');
  if (!container) return;

  let currentFilter = 'active';

  function render(filter) {
    let filtered = PROPERTIES;
    if (filter === 'active') {
      filtered = PROPERTIES.filter(isListedProperty);
    } else if (filter === 'sold') {
      filtered = PROPERTIES.filter(p => p.status === 'sold');
    }

    if (filtered.length === 0) {
      const message = filter === 'sold'
        ? 'Zatím žádné prodané nemovitosti'
        : 'V této kategorii momentálně nemáme žádné nemovitosti.';
      container.innerHTML = `<p class="properties__empty">${message}</p>`;
      return;
    }

    container.innerHTML = filtered.map(p => createPropertyCard(p)).join('');
    if (typeof initScrollAnimations === 'function') {
      initScrollAnimations(container);
    } else {
      initScrollAnimationsLocal(container);
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.filter;
      render(currentFilter);
    });
  });

  render(currentFilter);
});

function initScrollAnimationsLocal(root = document) {
  root.querySelectorAll('.fade-in:not(.visible)').forEach(el => {
    el.classList.add('visible');
  });
}
