// Sustituir únicamente este valor cuando esté disponible.
const PLACEHOLDERS = {
  HERO_VIDEO: ''
};

const CONFIG = { ...PLACEHOLDERS, ...(window.MALA_VIDA_CONFIG || {}) };

const reservationModal = document.getElementById('reservation-selector');
const reservationClose = reservationModal?.querySelector('.reservation-close');
let reservationTrigger = null;

const openReservation = (trigger) => {
  if (!reservationModal) return;
  reservationTrigger = trigger;
  reservationModal.hidden = false;
  document.body.classList.add('reservation-open');
  reservationClose?.focus();
};

const closeReservation = () => {
  if (!reservationModal) return;
  reservationModal.hidden = true;
  document.body.classList.remove('reservation-open');
  reservationTrigger?.focus();
};

document.querySelectorAll('[data-open-reservation]').forEach((button) => {
  button.addEventListener('click', () => openReservation(button));
});

document.querySelectorAll('[data-close-reservation]').forEach((button) => {
  button.addEventListener('click', closeReservation);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && reservationModal && !reservationModal.hidden) closeReservation();
});

const video = document.getElementById('hero-video');
if (video) {
  const source = video.querySelector('source');
  if (CONFIG.HERO_VIDEO && source) {
    source.src = CONFIG.HERO_VIDEO;
    video.load();
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  if (!reduceMotion && !saveData) {
    video.play().catch(() => {});
  } else {
    video.removeAttribute('autoplay');
  }
}

const header = document.querySelector('.site-header');
const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
