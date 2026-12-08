const aboutButton = document.querySelector('#about-button');
const aboutDialog = document.querySelector('#about-dialog');
const closeButton = document.querySelector('.dialog-close');

aboutButton.addEventListener('click', () => aboutDialog.showModal());
closeButton.addEventListener('click', () => aboutDialog.close());
aboutDialog.addEventListener('click', (event) => {
  if (event.target === aboutDialog) aboutDialog.close();
});

const serviceDialog = document.querySelector('#service-dialog');
const serviceTitle = document.querySelector('#service-dialog-title');
const serviceDescription = document.querySelector('#service-dialog-description');
const services = {
  personal: ['مربیگری خصوصی', 'برنامه‌ای متناسب با شرایط، سطح آمادگی و اهداف فردی شما برای ساختن مسیری منظم و هدفمند.'],
  strength: ['قدرت و آمادگی جسمانی', 'تمرین‌های هدفمند برای تقویت توان جسمانی، بهبود استقامت و افزایش آمادگی بدنی.'],
  fat: ['کاهش چربی', 'برنامه‌ریزی تمرینی متناسب با شرایط شما برای کاهش چربی و بهبود ترکیب بدنی.'],
  muscle: ['عضله‌سازی', 'تمرین هدفمند برای افزایش حجم عضلانی و توسعه قدرت، متناسب با سطح و هدف شما.']
};

document.querySelectorAll('[data-service]').forEach((card) => {
  card.addEventListener('click', () => {
    const [title, description] = services[card.dataset.service];
    serviceTitle.textContent = title;
    serviceDescription.textContent = description;
    serviceDialog.showModal();
  });
});
document.querySelector('.service-dialog__close').addEventListener('click', () => serviceDialog.close());
serviceDialog.addEventListener('click', (event) => {
  if (event.target === serviceDialog) serviceDialog.close();
});

const resultsTrack = document.querySelector('.results-track');
const scrollResults = (direction) => {
  const card = resultsTrack.querySelector('.result-card');
  const gap = parseFloat(getComputedStyle(resultsTrack).gap) || 0;
  resultsTrack.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: 'smooth' });
};
document.querySelector('.gallery-arrow--prev').addEventListener('click', () => scrollResults(-1));
document.querySelector('.gallery-arrow--next').addEventListener('click', () => scrollResults(1));

const menuToggle = document.querySelector('.menu-toggle');
const headerNav = document.querySelector('.header-nav');
const navLinks = document.querySelectorAll('.header-nav__link');

const closeMenu = () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'باز کردن منو');
  headerNav.classList.remove('is-open');
};

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'باز کردن منو' : 'بستن منو');
  headerNav.classList.toggle('is-open', !isOpen);
});
navLinks.forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const sections = [...navLinks].map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const updateActiveLink = () => {
  let current = sections[0];
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = section;
  });
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = sections[sections.length - 1];
  }
  navLinks.forEach((link) => {
    const active = link.getAttribute('href') === `#${current.id}`;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
};
window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();
