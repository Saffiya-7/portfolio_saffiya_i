// Framer Motion-like entrance animations using CSS and JS
// Responsive navbar toggle

document.addEventListener('DOMContentLoaded', () => {
  // Navbar toggle for mobile
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Animate sections on entrance
  const sections = document.querySelectorAll('.section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(section => {
    section.classList.add('hidden');
    observer.observe(section);
  });
});
