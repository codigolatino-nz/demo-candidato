// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Subtle scroll-aware nav (slight shadow when scrolled)
const nav = document.querySelector('.nav');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 8) {
    nav.style.boxShadow = '0 1px 8px rgba(15, 23, 42, 0.06)';
  } else {
    nav.style.boxShadow = 'none';
  }
  lastScroll = y;
}, { passive: true });
