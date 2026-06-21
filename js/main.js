document.addEventListener('DOMContentLoaded', () => {
  initHeroPhoto();
  initHeader();
  initMobileMenu();
  renderHomeProperties();
  renderHomeReferences();
  renderVideos();
  initScrollAnimations();
  initVideoModal();
  initBeforeAfterSliders();
  initContactForm();
  initDataIcons();
  renderSoldProperties();
});

function initHeroPhoto() {
  const photo = document.querySelector('.hero__photo');
  if (!photo || typeof AGENT_PHOTOS === 'undefined') return;

  photo.src = `${AGENT_PHOTOS.hero}?v=3`;
}

function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link, .mobile-nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!toggle || !mobileNav) return;

  toggle.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('.mobile-nav__link').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

let fadeObserver;

function initScrollAnimations(root = document) {
  if (!fadeObserver) {
    fadeObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
  }

  root.querySelectorAll('.fade-in:not(.visible)').forEach(el => {
    fadeObserver.observe(el);
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('visible');
      fadeObserver.unobserve(el);
    }
  });
}

function initVideoModal() {
  const modal = document.getElementById('videoModal');
  if (!modal) return;

  const content = modal.querySelector('.video-modal__content');
  const iframe = modal.querySelector('iframe');
  const video = modal.querySelector('video');
  const closeBtn = modal.querySelector('.video-modal__close');

  document.addEventListener('click', e => {
    const card = e.target.closest('.video-card');
    if (card) {
      const url = card.dataset.video;
      if (!url) return;

      const isLocal = /\.(mp4|webm|ogg)(\?|$)/i.test(url);

      if (isLocal && video) {
        if (iframe) {
          iframe.src = '';
          iframe.hidden = true;
        }
        video.hidden = false;
        video.src = url;
        content?.classList.add('video-modal__content--portrait');
        video.play();
      } else if (iframe) {
        if (video) {
          video.pause();
          video.removeAttribute('src');
          video.hidden = true;
        }
        content?.classList.remove('video-modal__content--portrait');
        iframe.hidden = false;
        iframe.src = url + (url.includes('?') ? '&' : '?') + 'autoplay=1';
      }

      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  });

  function closeModal() {
    modal.classList.remove('open');
    content?.classList.remove('video-modal__content--portrait');
    if (iframe) {
      iframe.src = '';
      iframe.hidden = false;
    }
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.hidden = true;
    }
    document.body.style.overflow = '';
  }

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

function renderVideos() {
  const row = document.getElementById('videoGallery');
  if (!row || typeof VIDEOS === 'undefined') return;

  row.innerHTML = VIDEOS.map((video) => `
    <div class="video-slide">
      <video controls playsinline preload="metadata" src="${video.videoUrl}" title="${video.title} – ${video.location}"></video>
    </div>
  `).join('');

  initVideoCarousel();
  const strip = row.closest('.video-strip');
  if (strip) initScrollAnimations(strip);
}

function initVideoCarousel() {
  const viewport = document.getElementById('videoViewport');
  const prevBtn = document.getElementById('videoPrev');
  const nextBtn = document.getElementById('videoNext');
  if (!viewport) return;

  const row = viewport.querySelector('.video-slider__row');
  if (!row) return;

  const getItems = () => [...row.querySelectorAll('.video-slide')];

  function syncEndPadding() {
    const items = getItems();
    if (!items.length) {
      row.style.removeProperty('padding-right');
      return;
    }
    const last = items[items.length - 1];
    const pad = Math.max(0, viewport.clientWidth - last.offsetWidth);
    row.style.paddingRight = `${pad}px`;
  }

  function maxScrollLeft() {
    return Math.max(0, viewport.scrollWidth - viewport.clientWidth);
  }

  function lastFullyVisibleIndex(scrollLeft) {
    const items = getItems();
    const vw = viewport.clientWidth;
    const eps = 2;
    let last = -1;

    for (let i = 0; i < items.length; i++) {
      const relLeft = items[i].offsetLeft - scrollLeft;
      const relRight = relLeft + items[i].offsetWidth;
      if (relLeft < -eps) continue;
      if (relRight <= vw + eps) last = i;
      else break;
    }

    return last;
  }

  function getPageScrollTargets() {
    const items = getItems();
    const maxSL = maxScrollLeft();
    if (!items.length) return [0];
    if (maxSL <= 0) return [0];

    const targets = [0];
    let scrollLeft = 0;
    const eps = 6;

    while (scrollLeft < maxSL - eps) {
      const last = lastFullyVisibleIndex(scrollLeft);

      if (last < 0) {
        if (maxSL > scrollLeft + eps && targets[targets.length - 1] !== maxSL) {
          targets.push(maxSL);
        }
        break;
      }

      const nextIdx = last + 1;
      if (nextIdx >= items.length) break;

      if (nextIdx >= items.length - 1) {
        if (targets[targets.length - 1] !== maxSL) targets.push(maxSL);
        break;
      }

      const nextLeft = items[nextIdx].offsetLeft;
      if (nextLeft <= scrollLeft + eps) break;

      targets.push(nextLeft);
      scrollLeft = nextLeft;
    }

    if (targets[targets.length - 1] !== maxSL) {
      targets.push(maxSL);
    }

    return targets;
  }

  function anchorPage() {
    const targets = getPageScrollTargets();
    const sl = viewport.scrollLeft;
    let best = 0;
    let bestDist = Infinity;

    targets.forEach((target, i) => {
      const dist = Math.abs(sl - target);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });

    return best;
  }

  function scrollToPage(page) {
    const targets = getPageScrollTargets();
    if (!targets.length) return;
    const left = Math.round(targets[Math.min(targets.length - 1, Math.max(0, page))]);
    viewport.scrollTo({ left, behavior: 'auto' });
  }

  function isAtStart() {
    return viewport.scrollLeft <= 6;
  }

  function isAtEnd() {
    const eps = 6;
    const targets = getPageScrollTargets();
    if (viewport.scrollWidth <= viewport.clientWidth + eps) return true;
    if (targets.length <= 1) return true;
    return viewport.scrollLeft >= targets[targets.length - 1] - eps;
  }

  function go(delta) {
    if (delta < 0 && isAtStart()) return;
    if (delta > 0 && isAtEnd()) return;
    const targets = getPageScrollTargets();
    if (!targets.length) return;
    const page = anchorPage();
    scrollToPage(Math.min(targets.length - 1, Math.max(0, page + delta)));
  }

  prevBtn?.addEventListener('click', () => go(-1));
  nextBtn?.addEventListener('click', () => go(1));

  function snapToNearestPage() {
    const targets = getPageScrollTargets();
    const page = anchorPage();
    const target = targets[page];
    if (target == null) return;
    if (Math.abs(viewport.scrollLeft - target) > 2) {
      viewport.scrollTo({ left: Math.round(target), behavior: 'auto' });
    }
  }

  viewport.addEventListener('scrollend', snapToNearestPage);

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      syncEndPadding();
      scrollToPage(anchorPage());
    });
    ro.observe(viewport);
  } else {
    window.addEventListener('resize', () => {
      syncEndPadding();
      scrollToPage(anchorPage());
    });
  }

  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    }
  });

  getItems().forEach((item) => {
    const video = item.querySelector('video');
    if (video) {
      video.addEventListener('loadedmetadata', () => {
        syncEndPadding();
        scrollToPage(anchorPage());
      });
    }
  });

  syncEndPadding();
}

function initBeforeAfterSliders() {
  document.querySelectorAll('.before-after-slider').forEach(slider => {
    const afterImg = slider.querySelector('.after-img');
    const handle = slider.querySelector('.before-after-slider__handle');
    if (!afterImg || !handle) return;

    let isDragging = false;

    function updatePosition(x) {
      const rect = slider.getBoundingClientRect();
      let percent = ((x - rect.left) / rect.width) * 100;
      percent = Math.max(5, Math.min(95, percent));
      afterImg.style.clipPath = `inset(0 0 0 ${percent}%)`;
      handle.style.left = `${percent}%`;
    }

    slider.addEventListener('mousedown', e => {
      isDragging = true;
      updatePosition(e.clientX);
    });

    window.addEventListener('mousemove', e => {
      if (isDragging) updatePosition(e.clientX);
    });

    window.addEventListener('mouseup', () => { isDragging = false; });

    slider.addEventListener('touchstart', e => {
      isDragging = true;
      updatePosition(e.touches[0].clientX);
    }, { passive: true });

    slider.addEventListener('touchmove', e => {
      if (isDragging) updatePosition(e.touches[0].clientX);
    }, { passive: true });

    slider.addEventListener('touchend', () => { isDragging = false; });
  });
}

function renderHomeProperties() {
  const container = document.getElementById('homeProperties');
  if (!container || typeof PROPERTIES === 'undefined' || typeof isListedProperty !== 'function') return;

  const active = PROPERTIES.filter(isListedProperty).slice(0, 3);
  container.innerHTML = active.map(p => createPropertyCard(p)).join('');
  initScrollAnimations(container);
}

function renderHomeReferences() {
  const container = document.getElementById('homeReferences');
  if (!container || typeof REFERENCES === 'undefined') return;

  const refs = REFERENCES.slice(0, 3);
  container.innerHTML = refs.map(r => createReferenceCard(r)).join('');
  initScrollAnimations(container);
}

function renderSoldProperties() {
  const container = document.getElementById('soldProperties');
  if (!container || typeof PROPERTIES === 'undefined') return;

  const sold = PROPERTIES.filter(p => p.status === 'sold');

  if (sold.length === 0) {
    container.innerHTML = '<p class="properties__empty fade-in">Zatím žádné prodané nemovitosti</p>';
  } else {
    container.className = 'properties__grid';
    container.innerHTML = sold.map(p => createPropertyCard(p)).join('');
  }

  initScrollAnimations(container);
}

function createReferenceCard(ref) {
  return `
    <div class="reference-card fade-in visible">
      <div class="reference-card__stars star-rating">${renderStars(ref.rating)}</div>
      <p class="reference-card__text">„${ref.text}"</p>
      <div class="reference-card__author">${ref.author}</div>
    </div>
  `;
}

function initDataIcons() {
  document.querySelectorAll('[data-icon]').forEach(el => {
    const name = el.dataset.icon;
    if (name && typeof icon === 'function') {
      el.innerHTML = icon(name);
    }
  });
}

function initContactForm() {
  document.querySelectorAll('.contact-form form:not([data-form="estimate"])').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Odesláno';
      btn.disabled = true;
      btn.style.background = 'var(--sage)';
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        btn.style.background = '';
        form.reset();
      }, 3000);
    });
  });
}
