(() => {
  const yearTargets = document.querySelectorAll('[data-year]');
  yearTargets.forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    };
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', (event) => {
      if (window.innerWidth <= 760 && nav.classList.contains('is-open') && !nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = document.querySelector('#lightbox-image');
  const lightboxClose = document.querySelector('.lightbox-close');
  const galleryButtons = document.querySelectorAll('.gallery-item[data-full]');
  if (lightbox && lightboxImage && galleryButtons.length) {
    let previousFocus = null;
    const openLightbox = (button) => {
      previousFocus = button;
      lightboxImage.src = button.dataset.full;
      lightboxImage.alt = button.dataset.alt || 'Solid Health Gym photograph';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lightboxClose) lightboxClose.focus();
    };
    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxImage.src = '';
      document.body.style.overflow = '';
      if (previousFocus) previousFocus.focus();
    };
    galleryButtons.forEach((button) => button.addEventListener('click', () => openLightbox(button)));
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox(); });
  }
})();
