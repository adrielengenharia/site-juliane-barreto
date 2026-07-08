/* ============================================
   JULIANE BARRETO — JavaScript Premium
   Animações, Carrossel, Lightbox, Partículas
   ============================================ */

// ===== PARTÍCULAS FLUTUANTES =====
(function createParticles() {
  const container = document.getElementById('particles');
  const symbols = ['🌸', '✨', '🍰', '💕', '🎂', '⭐', '🌺', '💝'];
  const isMobile = window.innerWidth <= 768;
  const count = isMobile ? 6 : 14;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size = Math.random() * 20 + 14;
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 12;
    const delay = Math.random() * 10;
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];

    p.style.cssText = `
      left: ${left}%;
      font-size: ${size}px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      border-radius: 0;
      background: none;
      width: auto; height: auto;
    `;
    p.textContent = symbol;
    container.appendChild(p);
  }
})();

// ===== NAVBAR — scroll =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== HERO SLIDER =====
(function heroSlider() {
  const slides     = document.querySelectorAll('.hero-slide');
  const dotsWrap   = document.getElementById('heroDots');
  let current      = 0;
  let interval;

  // Criar dots
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(index) {
    slides[current].classList.remove('active');
    dotsWrap.children[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dotsWrap.children[current].classList.add('active');
  }

  function next() { goTo(current + 1); }

  interval = setInterval(next, 2800);

  document.querySelector('.hero').addEventListener('mouseenter', () => clearInterval(interval));
  document.querySelector('.hero').addEventListener('mouseleave', () => {
    interval = setInterval(next, 2800);
  });
})();

// ===== REVEAL ON SCROLL =====
(function scrollReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
})();

// ===== GALERIA LIGHTBOX =====
(function galleryLightbox() {
  const items      = document.querySelectorAll('.gal-item');
  const lightbox   = document.getElementById('lightbox');
  const lbImg      = document.getElementById('lightboxImg');
  const lbClose    = document.getElementById('lightboxClose');
  const lbPrev     = document.getElementById('lightboxPrev');
  const lbNext     = document.getElementById('lightboxNext');
  let currentIdx   = 0;
  const images     = [];

  items.forEach((item, idx) => {
    const img = item.querySelector('img');
    images.push({ src: img.src, alt: img.alt });
    item.addEventListener('click', () => openLightbox(idx));
  });

  function openLightbox(idx) {
    currentIdx = idx;
    lbImg.src = images[idx].src;
    lbImg.alt = images[idx].alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showPrev() {
    currentIdx = (currentIdx - 1 + images.length) % images.length;
    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src = images[currentIdx].src;
      lbImg.style.opacity = '1';
    }, 200);
  }

  function showNext() {
    currentIdx = (currentIdx + 1) % images.length;
    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src = images[currentIdx].src;
      lbImg.style.opacity = '1';
    }, 200);
  }

  lbImg.style.transition = 'opacity 0.2s ease';
  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', showPrev);
  lbNext.addEventListener('click', showNext);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });
})();

// ===== DEPOIMENTOS SLIDER =====
(function depSlider() {
  const track    = document.getElementById('depTrack');
  const cards    = track.querySelectorAll('.dep-card');
  const dotsWrap = document.getElementById('depDots');
  const btnPrev  = document.getElementById('depPrev');
  const btnNext  = document.getElementById('depNext');
  let current    = 0;
  let perPage    = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  const total    = cards.length;
  const maxIndex = total - perPage;

  function createDots() {
    dotsWrap.innerHTML = '';
    const dotCount = maxIndex + 1;
    for (let i = 0; i <= maxIndex; i++) {
      const d = document.createElement('div');
      d.className = 'dep-dot' + (i === 0 ? ' active' : '');
      d.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(d);
    }
  }

  function goTo(index) {
    current = Math.max(0, Math.min(index, maxIndex));
    const cardWidth = cards[0].offsetWidth + 24;
    track.style.transform = `translateX(-${current * cardWidth}px)`;
    dotsWrap.querySelectorAll('.dep-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  btnPrev.addEventListener('click', () => goTo(current - 1));
  btnNext.addEventListener('click', () => goTo(current + 1));

  createDots();

  window.addEventListener('resize', () => {
    const newPer = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
    if (newPer !== perPage) {
      perPage = newPer;
      createDots();
      goTo(0);
    }
  });

  // Auto-play
  let autoPlay = setInterval(() => goTo(current + 1 > maxIndex ? 0 : current + 1), 5000);
  track.closest('.dep-slider').addEventListener('mouseenter', () => clearInterval(autoPlay));
  track.closest('.dep-slider').addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => goTo(current + 1 > maxIndex ? 0 : current + 1), 5000);
  });
})();

// ===== CONTADOR ANIMADO =====
(function animateCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const text = el.textContent;
      const num = parseFloat(text.replace(/[^0-9.]/g, ''));
      const suffix = text.replace(/[0-9.]/g, '');
      if (!num) return;

      let start = 0;
      const duration = 1500;
      const step = num / (duration / 16);
      const timer = setInterval(() => {
        start += step;
        if (start >= num) {
          start = num;
          clearInterval(timer);
        }
        el.textContent = (start % 1 === 0 ? Math.floor(start) : start.toFixed(1)) + suffix;
      }, 16);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

// ===== SMOOTH SCROLL nos links =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ===== PARALLAX SUAVE NA HERO =====
window.addEventListener('scroll', () => {
  const heroSlider = document.getElementById('heroSlider');
  if (!heroSlider) return;
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight) {
    heroSlider.style.transform = `translateY(${scrolled * 0.35}px)`;
  }
});

// ===== EFEITO HOVER NO CURSOR (desktop only) =====
if (window.innerWidth > 768) {
  const cards = document.querySelectorAll('.card, .dep-card, .festival-info-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const tiltX = (y / rect.height) * 8;
      const tiltY = -(x / rect.width) * 8;
      card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

console.log('✨ Juliane Barreto Confeitaria — Site carregado com amor!');
