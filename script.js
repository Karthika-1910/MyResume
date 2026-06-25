/* ===================================================
   KARTHIKA ANUMOLU — PORTFOLIO SCRIPTS
   Starfield · Typewriter · Scroll Reveal · Cursor
   =================================================== */

(() => {
  'use strict';

  /* ——————————————————————————————
     1. STARFIELD CANVAS
  —————————————————————————————— */
  function initStarfield() {
    const canvas = document.getElementById('starfield');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height, stars, shootingStars;

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }

    function createStars(count) {
      stars = [];
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.5 + 0.3,
          alpha: Math.random() * 0.8 + 0.2,
          speed: Math.random() * 0.0008 + 0.0002,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    function createShootingStars() {
      shootingStars = [];
    }

    function maybeAddShootingStar() {
      if (Math.random() < 0.002 && shootingStars.length < 2) {
        shootingStars.push({
          x: Math.random() * width * 0.8,
          y: Math.random() * height * 0.4,
          length: Math.random() * 80 + 40,
          speed: Math.random() * 6 + 4,
          angle: Math.PI / 6 + Math.random() * 0.3,
          alpha: 1,
          decay: 0.015 + Math.random() * 0.01,
        });
      }
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);

      // Draw ambient glow in upper region
      const gradient = ctx.createRadialGradient(
        width * 0.7, height * 0.15, 0,
        width * 0.7, height * 0.15, width * 0.5
      );
      gradient.addColorStop(0, 'rgba(255, 215, 0, 0.03)');
      gradient.addColorStop(0.5, 'rgba(255, 170, 0, 0.01)');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Draw stars
      for (const star of stars) {
        const twinkle = Math.sin(time * star.speed * 2 + star.phase) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 230, 150, ${star.alpha * twinkle})`;
        ctx.fill();
      }

      // Draw shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 215, 0, ${s.alpha})`);
        grad.addColorStop(1, 'rgba(255, 215, 0, 0)');

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Bright head dot
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.fill();

        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.alpha -= s.decay;

        if (s.alpha <= 0 || s.x > width || s.y > height) {
          shootingStars.splice(i, 1);
        }
      }

      maybeAddShootingStar();
      requestAnimationFrame(draw);
    }

    resize();
    createStars(200);
    createShootingStars();
    requestAnimationFrame(draw);

    window.addEventListener('resize', () => {
      resize();
      createStars(200);
    });
  }

  /* ——————————————————————————————
     2. TYPEWRITER EFFECT FOR RANKS
  —————————————————————————————— */
  function initTypewriter() {
    const targets = [
      { el: document.getElementById('rankMains'), text: 'AIR 2161', delay: 800 },
      { el: document.getElementById('rankAdvanced'), text: 'AIR 3007', delay: 2200 },
    ];

    targets.forEach(({ el, text, delay }) => {
      if (!el) return;
      el.textContent = '';
      const cursor = document.createElement('span');
      cursor.className = 'typewriter-cursor';
      el.appendChild(cursor);

      setTimeout(() => {
        let i = 0;
        const interval = setInterval(() => {
          if (i < text.length) {
            el.insertBefore(document.createTextNode(text[i]), cursor);
            i++;
          } else {
            clearInterval(interval);
            // Remove cursor after a brief pause
            setTimeout(() => {
              cursor.style.animation = 'blink 0.8s step-end 4';
              cursor.addEventListener('animationend', () => {
                cursor.style.opacity = '0';
              });
            }, 1500);
          }
        }, 90);
      }, delay);
    });
  }

  /* ——————————————————————————————
     3. SCROLL REVEAL (Intersection Observer)
  —————————————————————————————— */
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal-up');

    // Immediately reveal hero elements
    document.querySelectorAll('.hero .reveal-up').forEach(el => {
      el.classList.add('visible');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    reveals.forEach((el) => {
      if (!el.closest('.hero')) {
        observer.observe(el);
      }
    });
  }

  /* ——————————————————————————————
     4. ACTIVE NAV LINK HIGHLIGHT
  —————————————————————————————— */
  function initNavHighlight() {
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '-80px 0px -40% 0px',
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ——————————————————————————————
     5. NAVBAR SCROLL STYLE
  —————————————————————————————— */
  function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ——————————————————————————————
     6. MOBILE MENU TOGGLE
  —————————————————————————————— */
  function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });

    // Close on link click
    links.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        links.classList.remove('open');
      });
    });
  }

  /* ——————————————————————————————
     7. CUSTOM CURSOR
  —————————————————————————————— */
  function initCustomCursor() {
    // Only on non-touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover detection for interactive elements
    const interactiveSelectors = 'a, button, .btn, .tag, .chip, .social-btn, .project-card, .skill-category, .rank-card';
    document.querySelectorAll(interactiveSelectors).forEach((el) => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    });
  }

  /* ——————————————————————————————
     8. SMOOTH SCROLL FOR ANCHOR LINKS
  —————————————————————————————— */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ——————————————————————————————
     9. STAGGER REVEAL FOR TIMELINE
  —————————————————————————————— */
  function initTimelineStagger() {
    const items = document.querySelectorAll('.timeline-item.reveal-up');
    items.forEach((item, index) => {
      item.style.transitionDelay = `${index * 0.12}s`;
    });
  }

  /* ——————————————————————————————
     INIT
  —————————————————————————————— */
  document.addEventListener('DOMContentLoaded', () => {
    initStarfield();
    initTypewriter();
    initScrollReveal();
    initNavHighlight();
    initNavbarScroll();
    initMobileMenu();
    initCustomCursor();
    initSmoothScroll();
    initTimelineStagger();
  });
})();
