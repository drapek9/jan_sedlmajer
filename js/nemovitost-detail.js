document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'), 10);
  const property = PROPERTIES.find(p => p.id === id);

  if (!property) {
    document.getElementById('propertyDetail').innerHTML = `
      <div class="container" style="padding: 120px 0; text-align: center;">
        <h2>Nemovitost nenalezena</h2>
        <p style="margin: 16px 0 24px; color: var(--gray-500);">Tato nemovitost neexistuje nebo byla odstraněna.</p>
        <a href="nemovitosti.html" class="btn btn--primary">Zpět na nemovitosti</a>
      </div>
    `;
    return;
  }

  document.title = `${property.title} | Jan Sedlmajer`;
  renderPropertyDetail(property);
});

function renderPropertyDetail(p) {
  const container = document.getElementById('propertyDetail');
  const statusClass = p.status === 'sold' ? 'sold' : p.status === 'reserved' ? 'reserved' : 'active';
  const statusText = p.status === 'sold'
    ? 'Prodáno'
    : p.status === 'reserved'
      ? 'Rezervace'
      : p.type === 'rent'
        ? 'K pronájmu'
        : 'Na prodej';

  const params = [
    p.disposition && { value: p.disposition, label: 'Dispozice' },
    p.area && { value: p.area + ' m²', label: 'Plocha' },
    p.land && { value: p.land + ' m²', label: 'Pozemek' },
    p.floor && { value: p.floor, label: 'Patro' },
    p.year && { value: p.year, label: 'Rok výstavby' },
    { value: p.category, label: 'Typ' }
  ].filter(Boolean);

  const gallery = p.images && p.images.length ? p.images : [];
  const mainImage = gallery[0];

  container.innerHTML = `
    <div class="property-detail__hero">
      <div class="property-detail__main-image">
        <img src="${mainImage}" alt="${p.title}" id="detailMainImage">
      </div>
      ${gallery.length > 1 ? `
        <div class="property-detail__thumbs" id="detailThumbs">
          ${gallery.map((img, i) => `
            <button type="button" class="property-detail__thumb${i === 0 ? ' property-detail__thumb--active' : ''}" data-src="${img}" aria-label="Zobrazit fotku ${i + 1}">
              <img src="${img}" alt="${p.title} – foto ${i + 1}" loading="lazy">
            </button>
          `).join('')}
        </div>
      ` : ''}
    </div>

    <div class="property-detail__content">
      <div class="container">
        <a href="nemovitosti.html" class="back-link"><span class="icon-wrap icon-wrap--sm">${icon('arrowLeft')}</span> Zpět na nemovitosti</a>

        <div class="property-detail__header">
          <div>
            <div class="property-detail__price">${p.priceFormatted}</div>
            <h1 style="font-size: 1.6rem; margin-top: 8px;">${p.title}</h1>
            <div class="property-detail__location"><span class="icon-wrap icon-wrap--sm">${icon('location')}</span> ${p.location}</div>
          </div>
          <span class="property-detail__status property-detail__status--${statusClass}">${statusText}</span>
        </div>

        <div class="property-detail__grid">
          <div>
            <div class="property-detail__params">
              ${params.map(param => `
                <div class="param-item">
                  <div class="param-item__value">${param.value}</div>
                  <div class="param-item__label">${param.label}</div>
                </div>
              `).join('')}
            </div>

            <div class="property-detail__description">
              <h3>Popis nemovitosti</h3>
              <p>${p.description}</p>
            </div>

            ${p.features ? `
              <div class="property-detail__description" style="margin-top: 32px;">
                <h3>Vybavení a vlastnosti</h3>
                <div class="about-specializations">
                  ${p.features.map(f => `<span class="about-tag">${f}</span>`).join('')}
                </div>
              </div>
            ` : ''}
          </div>

          <div class="property-detail__sidebar">
            <div class="agent-card">
              <img class="agent-card__photo" src="${AGENT_PHOTOS.portrait}" alt="Jan Sedlmajer">
              <h4>Jan Sedlmajer</h4>
              <div class="agent-card__role">Realitní makléř</div>
              ${p.status === 'active' || p.status === 'reserved' ? `
                <a href="kontakt.html" class="btn btn--gold">${p.status === 'reserved' ? 'Mám zájem' : 'Mám zájem'}</a>
                <a href="tel:+420734355843" class="btn btn--outline" style="margin-top: 8px;">+420 734 355 843</a>
              ` : `
                <p style="font-size: 0.88rem; color: var(--gray-500); margin-bottom: 16px;">Tato nemovitost byla úspěšně ${p.type === 'rent' ? 'pronajata' : 'prodána'}.</p>
                <a href="kontakt.html" class="btn btn--gold">Chci prodat také</a>
              `}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  initPropertyGallery();
}

function initPropertyGallery() {
  const thumbs = document.getElementById('detailThumbs');
  const mainImg = document.getElementById('detailMainImage');
  if (!thumbs || !mainImg) return;

  thumbs.addEventListener('click', (e) => {
    const thumb = e.target.closest('.property-detail__thumb');
    if (!thumb) return;

    mainImg.src = thumb.dataset.src;
    thumbs.querySelectorAll('.property-detail__thumb').forEach((item) => {
      item.classList.toggle('property-detail__thumb--active', item === thumb);
    });
  });
}
