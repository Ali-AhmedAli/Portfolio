// Smooth scrolling for navigation links (respects "prefers-reduced-motion")
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return; // no error if section doesn't exist
    e.preventDefault();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      target.scrollIntoView(); // instant for reduced motion users
    }
  });
});

// EmailJS contact form handler with nicer feedback
const contactForm = document.getElementById('contact-form');

function showFormMessage(msg, isError = false) {
  // create toast-like inline message
  const box = document.createElement('div');
  box.textContent = msg;
  box.className = isError ? 'form-msg error' : 'form-msg success';
  Object.assign(box.style, {
    padding: '0.5rem 1rem',
    marginTop: '0.5rem',
    borderRadius: '6px',
    background: isError ? '#fdd' : '#dfd',
    color: '#333',
    fontSize: '0.9rem'
  });
  contactForm.appendChild(box);
  setTimeout(() => box.remove(), 4000);
}

if (contactForm && typeof emailjs !== 'undefined') {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }
    emailjs.sendForm('service_ad33y8p', 'template_5ryxzr5', this)
      .then(() => showFormMessage('Message sent successfully!'))
      .catch(() => showFormMessage('Failed to send message. Please try again later.', true));
    this.reset();
  });
}

// Fade-in effect with IntersectionObserver (falls back to your old scroll code)
function enableFadeIn() {
  const sections = document.querySelectorAll('section');
  sections.forEach(sec => {
    sec.classList.add('pre-fade'); // initial hidden style
  });

  // observer: more efficient than scroll event
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    sections.forEach(sec => observer.observe(sec));
  } else {
    // fallback to simple scroll
    window.addEventListener('scroll', () => {
      const windowHeight = window.innerHeight;
      sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < windowHeight * 0.75) sec.classList.add('fade-in');
      });
    });
  }

  // hero visible immediately
  const hero = document.querySelector('.hero');
  if (hero) hero.classList.add('fade-in');
}

document.addEventListener('DOMContentLoaded', enableFadeIn);

// ---- Styles for fade ----
// Add this to your CSS (or leave here if you use <style>):
const fadeStyle = document.createElement('style');
fadeStyle.textContent = `
.pre-fade { opacity: 0; transform: translateY(20px); transition: opacity .5s ease, transform .5s ease; }
.fade-in { opacity: 1 !important; transform: translateY(0) !important; }
.form-msg { position: relative; display: inline-block; }
`;
document.head.appendChild(fadeStyle);

// Initialize EmailJS only if object exists
if (typeof emailjs !== 'undefined') {
  emailjs.init('public_XXXXXX'); // replace with your real key
}
