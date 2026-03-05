/* ========================================
   COZIEST — Scroll Animations & Smooth UX
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Intersection Observer for scroll reveals ---- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger');

  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => observer.observe(el));
  }

  /* ---- Navbar scroll effect (glass → solid) ---- */
  const nav = document.querySelector('.coz-nav');
  if (nav) {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          nav.classList.toggle('scrolled', window.scrollY > 30);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Subtle parallax on hero / promo banners ---- */
  const hero = document.querySelector('.coz-hero, .about-hero-section');
  if (hero) {
    let rafId = null;
    window.addEventListener('scroll', () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
          hero.style.setProperty('--parallax', scrolled * 0.35 + 'px');
        }
        rafId = null;
      });
    }, { passive: true });
  }

  /* ---- Smooth scroll for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---- Close mobile nav on link click ---- */
  document.querySelectorAll('.nav-center a').forEach(link => {
    link.addEventListener('click', () => {
      const navCenter = document.querySelector('.nav-center');
      if (navCenter) navCenter.classList.remove('open');
    });
  });

  /* ---- Wishlist heart toggle ---- */
  document.querySelectorAll('.wish').forEach(btn => {
    btn.addEventListener('click', () => {
      const icon = btn.querySelector('i');
      icon.classList.toggle('fa-regular');
      icon.classList.toggle('fa-solid');
      btn.style.color = icon.classList.contains('fa-solid') ? '#e74c3c' : '';
    });
  });

});
