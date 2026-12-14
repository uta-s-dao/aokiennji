const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero');
const slides = [...hero.querySelectorAll('.slide')];
const playback = hero.querySelector('.playback');
const playOnce = hero.hasAttribute('data-play-once');
let slideIndex = 0;
let steps = 0;
let interval;
let paused = false;

function changeSlide(index) {
  slides[slideIndex].classList.remove('current');
  slides[slideIndex].setAttribute('aria-hidden', 'true');
  slideIndex = index;
  slides[slideIndex].classList.add('current');
  slides[slideIndex].removeAttribute('aria-hidden');
}

function advanceSlide() {
  changeSlide((slideIndex + 1) % slides.length);
  if (playOnce && ++steps >= slides.length) clearInterval(interval);
}

function syncPlayback() {
  clearInterval(interval);
  if (playback) {
    playback.hidden = motionPreference.matches;
    playback.setAttribute('aria-label', paused ? '背景写真を再生' : '背景写真を一時停止');
    playback.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
  }
  if (motionPreference.matches) {
    changeSlide(0);
  } else if (!paused && !document.hidden && (!playOnce || steps < slides.length)) {
    interval = setInterval(advanceSlide, playOnce ? 1050 : 5700);
  }
}

playback?.addEventListener('click', () => {
  paused = !paused;
  syncPlayback();
});
motionPreference.addEventListener('change', syncPlayback);
document.addEventListener('visibilitychange', syncPlayback);
syncPlayback();

const viewer = document.querySelector('.viewer');
if (typeof viewer?.showModal === 'function') {
  const closeButton = viewer.querySelector('.viewer-close');
  const photo = viewer.querySelector('img');
  const caption = viewer.querySelector('figcaption');
  let links = [];
  let active = 0;
  let opener;

  function showPhoto(offset) {
    active = (active + offset + links.length) % links.length;
    const link = links[active];
    const label = link.querySelector('img').alt;
    photo.alt = label;
    photo.src = link.href;
    caption.textContent = `${label} · ${active + 1} / ${links.length}`;
  }

  document.querySelectorAll('[data-gallery]').forEach((gallery) => {
    gallery.addEventListener('click', (event) => {
      const link = event.target.closest('.photo');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      links = [...gallery.querySelectorAll('.photo')];
      active = links.indexOf(link);
      opener = link;
      showPhoto(0);
      viewer.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', () => viewer.close());
  viewer.querySelector('.viewer-prev').addEventListener('click', () => showPhoto(-1));
  viewer.querySelector('.viewer-next').addEventListener('click', () => showPhoto(1));
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  viewer.addEventListener('close', () => opener?.focus());
}

const masthead = document.querySelector('.masthead');
const menuToggle = masthead.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');
const mobileNavigation = window.matchMedia('(max-width: 38rem)');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
}

masthead.dataset.menuReady = '';
menuToggle.hidden = false;
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !mobileNavigation.matches) return;
  const section = link.pathname === location.pathname && link.hash
    ? document.getElementById(link.hash.slice(1))
    : null;
  if (section) {
    section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
  }
  setMenu(false);
});
document.addEventListener('click', (event) => {
  if (!masthead.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || menuToggle.getAttribute('aria-expanded') !== 'true') return;
  setMenu(false);
  menuToggle.focus();
});
mobileNavigation.addEventListener('change', () => setMenu(false));
