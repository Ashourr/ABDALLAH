/* ==========================================================================
   ABDALLAH PORTFOLIO — MAIN ENGINE
   Shared Shell (Nav, Footer, Preloader, Transitions) + GSAP Choreography
   ========================================================================== */

(function initApp() {
  const pageId = document.body.dataset.page || 'home';

  const NAV_ITEMS = [
    { id: 'home', label: 'Home', href: 'index.html', num: '01' },
    { id: 'about', label: 'About', href: 'about.html', num: '02' },
    { id: 'services', label: 'Services', href: 'services.html', num: '03' },
    { id: 'skills', label: 'Skills', href: 'skills.html', num: '04' },
    { id: 'projects', label: 'Projects', href: 'projects.html', num: '05' },
    { id: 'testimonials', label: 'Testimonials', href: 'testimonials.html', num: '06' },
    { id: 'contact', label: 'Contact', href: 'contact.html', num: '07' }
  ];

  // ------------------------------------------------------------------------
  // 1. Inject Shared UI Shell (Navbar, Mobile Drawer, Footer, Overlays)
  // ------------------------------------------------------------------------
  function injectShell() {
    // Scroll Progress + Film Grain + WebGL Canvas
    if (!document.getElementById('webgl-canvas')) {
      const canvas = document.createElement('canvas');
      canvas.id = 'webgl-canvas';
      document.body.prepend(canvas);
    }

    const overlays = document.createElement('div');
    overlays.innerHTML = `
      <div class="ambient-orbs" aria-hidden="true">
        <div class="ambient-orb orb-1"></div>
        <div class="ambient-orb orb-2"></div>
        <div class="ambient-orb orb-3"></div>
      </div>
      <div class="film-grain"></div>
      <div class="scroll-progress" id="scrollProgress"></div>
      <div class="cursor-dot" id="cursorDot"></div>
      <div class="cursor-ring" id="cursorRing"></div>
      <button class="scroll-top-btn" id="scrollTopBtn" aria-label="Scroll to top" title="Back to Top">
        <svg class="scroll-ring-svg" viewBox="0 0 56 56">
          <defs>
            <linearGradient id="goldRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f7dc79"/>
              <stop offset="50%" stop-color="#d4af37"/>
              <stop offset="100%" stop-color="#9c7a22"/>
            </linearGradient>
          </defs>
          <circle class="scroll-ring-bg" cx="28" cy="28" r="26"></circle>
          <circle class="scroll-ring-fill" id="scrollRingFill" cx="28" cy="28" r="26"></circle>
        </svg>
        <svg class="scroll-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7"/>
        </svg>
      </button>
      <div class="toast" id="toastNotify"></div>
    `;
    document.body.prepend(overlays);

    // Navbar
    const headerMount = document.getElementById('site-header');
    if (headerMount) {
      const linksHtml = NAV_ITEMS.map(
        (item) => `<a href="${item.href}" class="nav-link ${item.id === pageId ? 'active' : ''}" data-transition>${item.label}</a>`
      ).join('');

      const mobileLinksHtml = [
        ...NAV_ITEMS,
        { id: 'booking', label: 'Booking & Pricing', href: 'booking.html', num: '08' }
      ].map(
        (item) => `<a href="${item.href}" class="mobile-drawer-link ${item.id === pageId ? 'active' : ''}" data-transition><span>${item.num}</span>${item.label}</a>`
      ).join('');

      headerMount.innerHTML = `
        <nav class="navbar" id="navbar">
          <div class="nav-container">
            <a href="index.html" class="nav-brand" data-transition>
              <div class="nav-logo-frame">
                <img src="imges/IMG_4282.PNG" alt="ABDALLAH Logo" />
              </div>
              <div class="nav-brand-text">
                <span class="nav-brand-name">ABDALLAH</span>
                <span class="nav-brand-tag">Create • Capture • Inspire</span>
              </div>
            </a>

            <div class="nav-links">${linksHtml}</div>

            <div class="nav-actions">
              <a href="booking.html" class="nav-cta ${pageId === 'booking' ? 'active' : ''}" data-transition>Book Now</a>
              <button class="nav-toggle" id="navToggle" aria-label="Toggle Menu">
                <span></span><span></span><span></span>
              </button>
            </div>
          </div>
        </nav>

        <div class="mobile-drawer" id="mobileDrawer">
          <div class="mobile-drawer-links">${mobileLinksHtml}</div>
          <div class="mobile-drawer-footer">
            <span>Cairo, Egypt</span>
            <span>Create • Capture • Inspire</span>
          </div>
        </div>
      `;
    }

    // Footer
    const footerMount = document.getElementById('site-footer');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-brand">
                <a href="index.html" class="nav-brand" data-transition>
                  <div class="nav-logo-frame">
                    <img src="imges/IMG_4282.PNG" alt="ABDALLAH Logo" />
                  </div>
                  <div class="nav-brand-text">
                    <span class="nav-brand-name">ABDALLAH</span>
                    <span class="nav-brand-tag">Create • Capture • Inspire</span>
                  </div>
                </a>
                <p>Turning ideas into visual stories through cinematic photography, videography, high-end retouching, and luxury brand design from Egypt to the world.</p>
              </div>

              <div class="footer-col">
                <h4>Navigation</h4>
                <ul>
                  <li><a href="index.html" data-transition>Home</a></li>
                  <li><a href="about.html" data-transition>About Me</a></li>
                  <li><a href="services.html" data-transition>Services</a></li>
                  <li><a href="skills.html" data-transition>Skills</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Showcase</h4>
                <ul>
                  <li><a href="projects.html" data-transition>Projects (20 Works)</a></li>
                  <li><a href="testimonials.html" data-transition>Testimonials</a></li>
                  <li><a href="booking.html" data-transition>Booking & Pricing</a></li>
                  <li><a href="contact.html" data-transition>Contact Me</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Direct Connect</h4>
                <ul>
                  <li><a href="mailto:hello@abdallahvisuals.com">hello@abdallahvisuals.com</a></li>
                  <li><a href="tel:+201028459120">+20 102 845 9120</a></li>
                  <li><a href="https://instagram.com/abdallah.visuals" target="_blank" rel="noopener">Instagram</a></li>
                  <li><a href="https://behance.net/abdallahvisuals" target="_blank" rel="noopener">Behance</a></li>
                </ul>
              </div>
            </div>

            <div class="footer-bottom">
              <span>© ${new Date().getFullYear()} ABDALLAH — Photographer & Visual Designer. All Rights Reserved.</span>
              <span class="text-gold">Create • Capture • Inspire</span>
            </div>
          </div>
        </footer>
      `;
    }
  }

  // ------------------------------------------------------------------------
  // 2. Initial Preloader (First Visit Only) & Direct Page Entrance
  // ------------------------------------------------------------------------
  function initPreloaderAndTransitions() {
    const hasVisited = sessionStorage.getItem('abdallah_visited');

    // Hide hero elements immediately before entrance to prevent flash
    if (typeof gsap !== 'undefined') {
      const heroEls = document.querySelectorAll('[data-hero]');
      if (heroEls.length) {
        gsap.set(heroEls, { opacity: 0, y: 34 });
      }
    }

    if (!hasVisited && pageId === 'home') {
      sessionStorage.setItem('abdallah_visited', '1');
      const preloader = document.createElement('div');
      preloader.className = 'preloader';
      preloader.innerHTML = `
        <div class="preloader-logo-wrap">
          <div class="preloader-ring"></div>
          <div class="preloader-ring-inner"></div>
          <img src="imges/IMG_4282.PNG" alt="ABDALLAH" class="preloader-logo" />
        </div>
        <div class="preloader-brand">ABDALLAH</div>
        <div class="preloader-bar-wrap"><div class="preloader-bar" id="preloaderBar"></div></div>
        <div class="preloader-percent" id="preloaderPercent">00%</div>
      `;
      document.body.appendChild(preloader);
      document.body.classList.add('no-scroll');

      const bar = document.getElementById('preloaderBar');
      const pct = document.getElementById('preloaderPercent');
      const counter = { val: 0 };

      if (typeof gsap !== 'undefined') {
        const tl = gsap.timeline({
          onComplete: () => {
            document.body.classList.remove('no-scroll');
            preloader.remove();
          }
        });
        tl.to(counter, {
          val: 100,
          duration: 1.0,
          ease: 'power2.inOut',
          onUpdate: () => {
            const v = Math.round(counter.val);
            bar.style.width = v + '%';
            pct.textContent = String(v).padStart(2, '0') + '%';
          }
        })
        .to(preloader, {
          yPercent: -100,
          duration: 0.72,
          ease: 'expo.inOut',
          onStart: () => {
            setTimeout(runPageEntrance, 220);
          }
        });
      } else {
        setTimeout(() => {
          document.body.classList.remove('no-scroll');
          preloader.remove();
          runPageEntrance();
        }, 500);
      }
    } else {
      runPageEntrance();
    }
  }

  // ------------------------------------------------------------------------
  // 3. Navbar Scroll + Mobile Drawer
  // ------------------------------------------------------------------------
  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('navToggle');
    const drawer = document.getElementById('mobileDrawer');
    const progress = document.getElementById('scrollProgress');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const scrollRingFill = document.getElementById('scrollRingFill');
    const ringCircumference = 163.36;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (navbar) navbar.classList.toggle('scrolled', y > 30);

      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docH > 0 ? Math.min(Math.max(y / docH, 0), 1) : 0;

      if (progress) {
        progress.style.width = (ratio * 100) + '%';
      }
      if (scrollTopBtn) {
        scrollTopBtn.classList.toggle('visible', y > 320);
      }
      if (scrollRingFill) {
        scrollRingFill.style.strokeDashoffset = ringCircumference * (1 - ratio);
      }
    }, { passive: true });

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Subtle Golden Aperture Ripple on Click
    document.addEventListener('click', (e) => {
      const ripple = document.createElement('span');
      ripple.className = 'click-ripple';
      ripple.style.left = e.clientX + 'px';
      ripple.style.top = e.clientY + 'px';
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 680);
    }, { passive: true });

    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        const open = toggle.classList.toggle('is-open');
        drawer.classList.toggle('is-open', open);
        document.body.classList.toggle('no-scroll', open);
      });

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          toggle.classList.remove('is-open');
          drawer.classList.remove('is-open');
          document.body.classList.remove('no-scroll');
        });
      });
    }
  }

  // ------------------------------------------------------------------------
  // 4. Custom Magnetic Cursor & Gold Card Spotlight + 3D Tilt
  // ------------------------------------------------------------------------
  function initInteractiveEffects() {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (isFinePointer) {
      document.body.classList.add('has-cursor');
      const dot = document.getElementById('cursorDot');
      const ring = document.getElementById('cursorRing');
      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let ringX = mouseX;
      let ringY = mouseY;

      window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (dot) {
          dot.style.opacity = '1';
          dot.style.left = mouseX + 'px';
          dot.style.top = mouseY + 'px';
        }
        if (ring) ring.style.opacity = '1';
      }, { passive: true });

      function tickCursor() {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        if (ring) {
          ring.style.left = ringX + 'px';
          ring.style.top = ringY + 'px';
        }
        requestAnimationFrame(tickCursor);
      }
      tickCursor();

      document.addEventListener('mouseover', (e) => {
        const labeled = e.target.closest('[data-cursor]');
        const interactive = e.target.closest('a, button, .project-card, .filter-btn, .service-chip');
        if (!ring) return;

        if (labeled) {
          ring.classList.add('is-label');
          ring.classList.remove('is-hover');
          ring.textContent = labeled.dataset.cursor;
        } else if (interactive) {
          ring.classList.add('is-hover');
          ring.classList.remove('is-label');
          ring.textContent = '';
        } else {
          ring.classList.remove('is-hover', 'is-label');
          ring.textContent = '';
        }
      });
    }

    // Dynamic Gold Spotlight on .lux-card
    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.lux-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    }, { passive: true });

    // Subtle 3D Tilt on [data-tilt] (Desktop / Fine Pointer Only)
    if (isFinePointer) {
      document.querySelectorAll('[data-tilt]').forEach((el) => {
        el.addEventListener('mousemove', (e) => {
          const rect = el.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          el.style.transform = `perspective(1000px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) scale3d(1.015, 1.015, 1.015)`;
        });
        el.addEventListener('mouseleave', () => {
          el.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)';
        });
      });
    }

    // Magnetic Pull on Luxury Buttons
    if (isFinePointer && typeof gsap !== 'undefined') {
      document.querySelectorAll('.btn, .nav-cta').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
          gsap.to(btn, { x: dx, y: dy, duration: 0.35, ease: 'power3.out' });
        });
        btn.addEventListener('mouseleave', () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1, 0.45)' });
        });
      });
    }
  }

  // ------------------------------------------------------------------------
  // 5. GSAP Page Entrance, Clip Reveals, Parallax & ScrollTrigger Choreography
  // ------------------------------------------------------------------------
  function runPageEntrance() {
    if (typeof gsap === 'undefined') return;
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Hero staggered entrance (single clean reveal, no duplicate)
    const heroItems = document.querySelectorAll('[data-hero]');
    if (heroItems.length) {
      gsap.to(heroItems, {
        y: 0,
        opacity: 1,
        duration: 0.95,
        stagger: 0.085,
        ease: 'expo.out',
        clearProps: 'transform'
      });
    }

    // Continuous living kinetic wave animation on Hero Name (ABDALLAH)
    const heroName = document.querySelector('.hero-name');
    if (heroName && !heroName.dataset.animated) {
      heroName.dataset.animated = '1';
      const rawText = heroName.textContent.trim();
      heroName.innerHTML = rawText
        .split('')
        .map((ch) => (ch === ' ' ? '&nbsp;' : `<span class="char">${ch}</span>`))
        .join('');

      const chars = heroName.querySelectorAll('.char');
      gsap.to(chars, {
        y: -7,
        duration: 1.35,
        ease: 'sine.inOut',
        stagger: {
          each: 0.12,
          repeat: -1,
          yoyo: true
        },
        delay: 0.7
      });
    }

    // Cinematic Clip-Path Reveal for Hero & Portrait Frames
    document.querySelectorAll('[data-img-reveal]').forEach((wrap) => {
      const img = wrap.querySelector('img');
      gsap.fromTo(
        wrap,
        { clipPath: 'inset(14% 0% 14% 0% round 20px)', opacity: 0.2 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 20px)',
          opacity: 1,
          duration: 1.25,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 88%',
            once: true
          }
        }
      );
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.14 },
          {
            scale: 1,
            duration: 1.5,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 88%',
              once: true
            }
          }
        );
      }
    });

    // Ambient Levitation on Hero Floating Cards
    if (document.querySelector('.hero-float-stat')) {
      gsap.to('.hero-float-stat', {
        y: -10,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }
    if (document.querySelector('.hero-float-card')) {
      gsap.to('.hero-float-card', {
        y: 8,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }

    // Smooth Scroll Parallax on Hero & Portrait Media
    document.querySelectorAll('[data-parallax]').forEach((el) => {
      const amt = parseFloat(el.dataset.parallax) || -28;
      gsap.to(el, {
        y: amt,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.15
        }
      });
    });

    // Scroll reveal items
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 89%',
            once: true
          }
        }
      );
    });

    // Staggered grids
    document.querySelectorAll('[data-stagger]').forEach((container) => {
      const children = container.children;
      if (!children.length) return;
      gsap.fromTo(
        children,
        { y: 38, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          stagger: 0.075,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: container,
            start: 'top 87%',
            once: true
          }
        }
      );
    });

    // Animated Counters
    document.querySelectorAll('[data-counter]').forEach((el) => {
      const target = parseInt(el.dataset.counter, 10) || 0;
      const suffix = el.dataset.suffix || '';
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true
        },
        onUpdate: () => {
          el.textContent = Math.round(obj.val) + suffix;
        }
      });
    });

    // Skill progress bars
    document.querySelectorAll('.skill-fill').forEach((bar) => {
      const width = bar.dataset.level || '90%';
      gsap.to(bar, {
        width,
        duration: 1.5,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: bar,
          start: 'top 92%',
          once: true
        }
      });
    });

    if (typeof ScrollTrigger !== 'undefined') {
      setTimeout(() => ScrollTrigger.refresh(), 300);
    }
  }

  // Global Toast Helper
  window.showToast = function showToast(msg) {
    const toast = document.getElementById('toastNotify');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  };

  // Boot
  injectShell();
  initNavigation();
  initInteractiveEffects();
  initPreloaderAndTransitions();
})();
