const body = document.body;
const themeToggle = document.querySelector('.theme-toggle');
const themeLabel = document.querySelector('.theme-label');
const themeIcon = document.querySelector('.theme-icon');
const currentYear = document.querySelector('#current-year');
const toast = document.querySelector('.toast');

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') {
  body.classList.add('light-theme');
}

const updateThemeButton = () => {
  const isLight = body.classList.contains('light-theme');
  themeToggle?.setAttribute('aria-pressed', String(isLight));
  if (themeLabel) themeLabel.textContent = isLight ? 'Tema oscuro' : 'Tema claro';
  if (themeIcon) themeIcon.textContent = isLight ? '◑' : '◐';
};

updateThemeButton();

themeToggle?.addEventListener('click', () => {
  body.classList.toggle('light-theme');
  localStorage.setItem('portfolio-theme', body.classList.contains('light-theme') ? 'light' : 'dark');
  updateThemeButton();
});

const hashToPage = {
  'sobre-mi': 'about',
  curriculum: 'resume',
  proyectos: 'portfolio',
  contacto: 'contact',
};

const pageToHash = Object.fromEntries(Object.entries(hashToPage).map(([hash, page]) => [page, hash]));
const pageLinks = document.querySelectorAll('[data-page-target]');
const pageSections = document.querySelectorAll('[data-page]');

const showPage = (page, updateUrl = true) => {
  const nextPage = Array.from(pageSections).some((section) => section.dataset.page === page) ? page : 'about';

  pageSections.forEach((section) => {
    const isActive = section.dataset.page === nextPage;
    section.hidden = !isActive;
    section.classList.toggle('is-active', isActive);
  });

  pageLinks.forEach((link) => {
    const isActive = link.dataset.pageTarget === nextPage;
    link.classList.toggle('is-active', isActive);
    link.setAttribute('aria-current', isActive ? 'page' : 'false');
  });

  if (updateUrl) {
    history.replaceState(null, '', `#${pageToHash[nextPage]}`);
  }
};

const initialPage = hashToPage[window.location.hash.slice(1)] || 'about';
showPage(initialPage, false);

pageLinks.forEach((link) => {
  link.addEventListener('click', () => showPage(link.dataset.pageTarget));
});

window.addEventListener('hashchange', () => {
  showPage(hashToPage[window.location.hash.slice(1)] || 'about', false);
});

const filterButtons = document.querySelectorAll('[data-filter]');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('is-active', item === button));
    portfolioCards.forEach((card) => {
      card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

const demoModal = document.querySelector('#demo-modal');
const demoTitle = document.querySelector('#demo-modal-title');
const demoCopy = document.querySelector('#demo-modal-copy');
const demoTags = document.querySelector('#demo-modal-tags');

const closeDemoModal = () => {
  if (!demoModal) return;
  demoModal.hidden = true;
  body.classList.remove('modal-open');
};

document.querySelectorAll('[data-demo]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    if (!demoModal) return;
    demoTitle.textContent = link.dataset.demoTitle || 'Detalle del caso';
    demoCopy.textContent = link.dataset.demoCopy || '';
    demoTags.innerHTML = (link.dataset.demoTags || '')
      .split(',')
      .map((tag) => `<span>${tag.trim()}</span>`)
      .join('');
    demoModal.hidden = false;
    body.classList.add('modal-open');
  });
});

document.querySelectorAll('[data-modal-close]').forEach((element) => {
  element.addEventListener('click', closeDemoModal);
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeDemoModal();
});
