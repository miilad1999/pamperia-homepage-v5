const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-button');
const mobileMenu = document.querySelector('.mobile-menu');
const revealItems = document.querySelectorAll('.reveal');
const glow = document.querySelector('.cursor-glow');
const heroVisual = document.querySelector('.hero-visual');
const pumpView = document.querySelector('#pump-view');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
});

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.classList.toggle('open');
  mobileMenu.classList.toggle('open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.classList.remove('open');
  mobileMenu.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}));

revealItems.forEach(item => {
  const delay = item.dataset.delay;
  if (delay) item.style.setProperty('--delay', `${delay}ms`);
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
revealItems.forEach(item => observer.observe(item));

if (window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('mousemove', e => {
    glow.style.opacity = '1';
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
}

if (heroVisual && pumpView && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let touchStartX = 0;
  let touchRotation = 0;

  const setPumpAngle = (rotateY, rotateX = 0) => {
    pumpView.style.animation = 'none';
    pumpView.style.transform = `translateY(-6px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
  };

  heroVisual.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    setPumpAngle(x * 16, y * -8);
  });

  heroVisual.addEventListener('pointerleave', () => {
    pumpView.style.animation = '';
    pumpView.style.transform = '';
  });

  heroVisual.addEventListener('touchstart', event => {
    touchStartX = event.touches[0].clientX;
  }, { passive: true });

  heroVisual.addEventListener('touchmove', event => {
    const distance = event.touches[0].clientX - touchStartX;
    touchRotation = Math.max(-13, Math.min(13, distance / 8));
    setPumpAngle(touchRotation, 0);
  }, { passive: true });

  heroVisual.addEventListener('touchend', () => {
    window.setTimeout(() => {
      pumpView.style.animation = '';
      pumpView.style.transform = '';
    }, 180);
  });
}
