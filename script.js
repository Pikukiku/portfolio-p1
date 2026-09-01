// Sticky navbar background on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Cursor glow follows pointer
const cursorGlow = document.getElementById('cursorGlow');
window.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

// Animated counters (hero stats)
function animateCounter(el) {
  const target = parseInt(el.dataset.counter, 10);
  const duration = 1400;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

// Trailer "play" interaction — swaps the placeholder for a message (no real video asset provided)
const trailerMedia = document.getElementById('trailerMedia');
const trailerPlayBtn = document.getElementById('trailerPlayBtn');
const watchTrailerBtn = document.getElementById('watchTrailerBtn');

function playTrailer() {
  trailerMedia.scrollIntoView({ behavior: 'smooth', block: 'center' });
  trailerPlayBtn.textContent = '❚❚';
  const label = trailerMedia.querySelector('.trailer-label');
  label.textContent = 'PLAYING — SEASON 4 CINEMATIC TRAILER';
}

trailerPlayBtn.addEventListener('click', playTrailer);
watchTrailerBtn.addEventListener('click', playTrailer);

// Newsletter signup (front-end only demo)
const signupForm = document.getElementById('signupForm');
signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = signupForm.querySelector('input');
  const button = signupForm.querySelector('button');
  const original = button.textContent;
  button.textContent = 'Welcome Aboard!';
  input.value = '';
  setTimeout(() => { button.textContent = original; }, 2500);
});

// Smooth-scroll for in-page anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});
