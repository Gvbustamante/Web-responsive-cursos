// Countdown to March 24, 2025
const target = new Date('2025-03-24T10:00:00').getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    document.querySelector('.countdown').innerHTML = '<p style="color:var(--gold);font-family:var(--serif);font-style:italic;font-size:1.2rem">¡El gran día ha llegado!</p>';
    return;
  }

  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('days').textContent    = String(days).padStart(2, '0');
  document.getElementById('hours').textContent   = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Nav scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 60
    ? 'rgba(15,6,8,0.97)'
    : 'rgba(15,6,8,0.85)';
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navList = document.querySelector('.nav__list');
hamburger.addEventListener('click', () => {
  navList.classList.toggle('open');
});

// Close menu on link click
navList.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navList.classList.remove('open'));
});

// RSVP form
const rsvpForm = document.getElementById('asistencia-form');
rsvpForm.addEventListener('submit', e => {
  e.preventDefault();
  rsvpForm.innerHTML = '<p style="font-family:var(--serif);font-style:italic;color:var(--wine2);font-size:1.1rem;text-align:center;padding:1.5rem">¡Gracias por confirmar tu asistencia! 🎉<br/>Nos vemos el 24 de Marzo.</p>';
});

// Simple scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.details__card, .dress, .historia, .gallery__item, .rsvp__form').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
