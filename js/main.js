/* ==========================================
   MAIN JAVASCRIPT – Chemistry Zone
   ========================================== */

// ---- Navbar Scroll Effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- Mobile Menu Toggle ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ---- Active Nav Link ----
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  } else {
    link.classList.remove('active');
  }
});

// ---- Scroll Animations (Intersection Observer) ----
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe cards and sections
const animElements = document.querySelectorAll('.course-card, .feature-item, .topper-card, .testimonial-card, .result-card, .faculty-card, .mv-card, .tl-card, .fsg-card');
animElements.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
  observer.observe(el);
});

// ---- Smooth Scroll for Anchor Links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 100;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- Counter Animation ----
function animateCounter(el, target, duration) {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

// ---- Filter Pills Active State ----
document.querySelectorAll('.filter-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    // Handle anchor pills (for courses page)
    if (!pill.dataset.filter) {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    }
  });
});

// ---- Urgency Banner Auto-hide on Scroll ----
// (optional: keep it visible for always-on urgency)

// ---- WhatsApp Float Tooltip on Load ----
setTimeout(() => {
  const bubble = document.querySelector('.whatsapp-bubble');
  if (bubble) {
    bubble.style.opacity = '1';
    bubble.style.transform = 'translateX(0)';
    setTimeout(() => {
      bubble.style.opacity = '0';
      bubble.style.transform = 'translateX(10px)';
    }, 3000);
  }
}, 2000);

// ---- Course Pill Sticky Link Highlight ----
const courseAnchors = document.querySelectorAll('.filter-pill[href^="#"]');
if (courseAnchors.length > 0) {
  window.addEventListener('scroll', () => {
    const sections = ['class11', 'class12', 'jee', 'neet'];
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 200) {
        current = id;
      }
    });
    courseAnchors.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === `#${current}`) {
        a.classList.add('active');
      }
    });
  });
}
