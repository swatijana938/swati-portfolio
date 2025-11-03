// animate skill bars
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fill').forEach(el => {
    const width = el.dataset.width || '80%';
    setTimeout(() => el.style.width = width, 400);
  });
});

// footer year
document.getElementById('year').textContent = new Date().getFullYear();

// fake contact form
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('Thanks, Swati will get back to you soon! 💌');
  e.target.reset();
});
