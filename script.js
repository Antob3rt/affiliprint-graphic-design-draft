const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
const projectForm = document.querySelector('#project-form');
const formStatus = document.querySelector('#form-status');
const serviceSelect = document.querySelector('#service');

function closeMenu() {
  siteNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    serviceSelect.value = link.dataset.service;
  });
});

document.querySelectorAll('.accordion details').forEach((detail) => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    document.querySelectorAll('.accordion details').forEach((otherDetail) => {
      if (otherDetail !== detail) otherDetail.open = false;
    });
  });
});

projectForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.className = 'form-status';
  if (!projectForm.checkValidity()) {
    formStatus.textContent = 'Please complete the required fields before sending your brief.';
    formStatus.classList.add('error');
    projectForm.reportValidity();
    return;
  }
  formStatus.textContent = 'Thanks — your project brief is ready. Connect this form to your form handler to send it to the Affiliprint team.';
  formStatus.classList.add('success');
  projectForm.reset();
});

document.querySelector('#year').textContent = new Date().getFullYear();
