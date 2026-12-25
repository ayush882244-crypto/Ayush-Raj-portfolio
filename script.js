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
const openCertThumbBtn = document.getElementById('openCertThumbBtn');
const closeCertBtn = document.getElementById('closeCertBtn');

const closeCert = () => {
  if (certModal) certModal.hidden = true;
};

if (openCertBtn && certModal) {
  openCertBtn.addEventListener('click', () => {
    certModal.hidden = false;
  });
}

if (openCertThumbBtn && certModal) {
  openCertThumbBtn.addEventListener('click', () => {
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

// Subtle scroll-in reveal (never hides content if scrolled past or reduced motion)
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  reveals.forEach((el) => observer.observe(el));

  const revealPassed = () => {
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 1.05) {
        el.classList.add('is-visible');
      }
    });
  };
  window.addEventListener('scroll', revealPassed, { passive: true });
  revealPassed();
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}
