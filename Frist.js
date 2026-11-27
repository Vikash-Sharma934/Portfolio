// =========================================================
// Vikash Sharma — Data Analyst Portfolio
// Mobile nav toggle, active-section tracking, contact form
// =========================================================
 
document.addEventListener('DOMContentLoaded', () => {
 
  /* ---------- mobile menu ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.querySelector('.navbar nav');
 
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
 
    // close menu after a link is tapped
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => nav.classList.remove('open'));
    });
  }
 
  /* ---------- active nav link on scroll ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar nav a');
 
  const setActiveLink = () => {
    let current = sections[0]?.id;
    const scrollPos = window.scrollY + 120;
 
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) {
        current = section.id;
      }
    });
 
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };
 
  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();
 
  /* ---------- contact form ---------- */
  const form = document.getElementById('contactForm');
 
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
 
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
 
      if (!name || !email || !message) return;
 
      // No backend wired up yet — surface a confirmation and reset.
      let note = form.querySelector('.form-note');
      if (!note) {
        note = document.createElement('p');
        note.className = 'form-note';
        form.appendChild(note);
      }
      note.textContent = `Thanks, ${name.split(' ')[0]} — your message is ready to send. Connect directly via email or LinkedIn for now.`;
 
      form.reset();
    });
  }
 
});