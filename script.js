// Main interactions and animations for the portfolio.
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const typingText = document.querySelector('.typing-text');
const revealItems = document.querySelectorAll('.reveal');

const roles = ['Backend Engineer', 'Distributed Systems Enthusiast', 'Cloud Builder'];

function toggleNav() {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  siteNav.classList.toggle('is-open');
}

function typeEffect() {
  if (!typingText) return;

  let index = 0;
  let charIndex = 0;
  const typingSpeed = 90;
  const eraseSpeed = 45;
  const pauseTime = 1200;

  const tick = () => {
    const currentRole = roles[index];

    if (charIndex < currentRole.length) {
      typingText.textContent = currentRole.slice(0, charIndex + 1);
      charIndex += 1;
      setTimeout(tick, typingSpeed);
      return;
    }

    setTimeout(() => {
      const erase = () => {
        if (charIndex > 0) {
          typingText.textContent = currentRole.slice(0, charIndex - 1);
          charIndex -= 1;
          setTimeout(erase, eraseSpeed);
        } else {
          index = (index + 1) % roles.length;
          setTimeout(tick, 300);
        }
      };

      erase();
    }, pauseTime);
  };

  tick();
}

function revealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

if (navToggle && siteNav) {
  navToggle.addEventListener('click', toggleNav);
  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
    });
  });
}

typeEffect();
revealOnScroll();
