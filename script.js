// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Copy email button
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('ayush882244@gmail.com');
      copyEmailBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy Email';
      }, 2000);
    } catch {
      window.location.href = 'mailto:ayush882244@gmail.com';
    }
  });
}

// Certificate modal
const certModal = document.getElementById('certModal');
const openCertBtn = document.getElementById('openCertBtn');
const closeCertBtn = document.getElementById('closeCertBtn');

const closeCert = () => {
  if (certModal) certModal.hidden = true;
};

if (openCertBtn && certModal) {
  openCertBtn.addEventListener('click', () => {
    certModal.hidden = false;
  });
}

if (closeCertBtn) {
  closeCertBtn.addEventListener('click', closeCert);
}

if (certModal) {
  certModal.addEventListener('click', (e) => {
    if (e.target === certModal) closeCert();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCert();
});
