// Public contact details from the résumé. Clear either value to hide its link.
const contact = {
  linkedin: 'https://www.linkedin.com/in/archit-mishra-114685209',
  email: 'architbsb@gmail.com',
};

const optionalLinks = [
  ['linkedin-link', contact.linkedin.trim()],
  ['email-link', contact.email.trim() && `mailto:${contact.email.trim()}`],
];

for (const [id, href] of optionalLinks) {
  if (!href) continue;
  const link = document.getElementById(id);
  link.setAttribute('href', href);
  link.hidden = false;
}

const resume = document.getElementById('resume-download');

async function enableResumeDownload() {
  try {
    const response = await fetch(resume.href, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';
    resume.hidden = !(response.ok && contentType.toLowerCase().includes('application/pdf'));
  } catch {
    // Keep the button hidden if the preview server cannot verify the file.
  }
}

enableResumeDownload();

const menuButton = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');
const mobile = window.matchMedia('(max-width: 720px)');

function syncMenu() {
  menuButton.hidden = !mobile.matches;
  menuButton.setAttribute('aria-expanded', 'false');
  nav.hidden = mobile.matches;
}

syncMenu();
mobile.addEventListener('change', syncMenu);

menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  nav.hidden = expanded;
});

nav.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!mobile.matches || !link) return;
  syncMenu();
  const section = document.querySelector(link.hash);
  section.setAttribute('tabindex', '-1');
  section.focus({ preventScroll: true });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
    syncMenu();
    menuButton.focus();
  }
});
