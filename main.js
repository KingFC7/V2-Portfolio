/* ============================================================
   main.js — Persistent Two-Column Intersection & Theme Module
   ============================================================ */

(function initSplitEngine() {

  // 1. DYNAMIC MOUSE CURSOR GLOW POINTER ENGINE
  const spotlight = document.getElementById('mouseSpotlight');
  if (spotlight && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('mousemove', (e) => {
      // Maps current absolute pointer vectors to CSS Root variables
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    }, { passive: true });
  }

  // 2. ACTIVE NAVIGATION INDICATOR CONTROLLER via IntersectionObserver
  const sections = document.querySelectorAll('.scroll-anchor');
  const navLinks = document.querySelectorAll('.indicator-nav a');

  if (sections.length && navLinks.length) {
    const streamObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            // Evaluates link mapping coordinates matching active viewport block
            const linkTarget = link.getAttribute('href') === `#${currentId}`;
            link.classList.toggle('active', linkTarget);
          });
        }
      });
    }, {
      // Bounds tracking calculations matched for wide sidebar scroll splits
      rootMargin: '-20% 0px -60% 0px'
    });

    sections.forEach(sec => streamObserver.observe(sec));
  }

  // 3. SECURE PERSISTENT UTILITY SYSTEM THEME CONTROLLER
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const floatingThemeToggle = document.getElementById('floatingThemeToggle');
  const floatingThemeIcon = document.getElementById('floatingThemeIcon');
  const rootElement = document.documentElement;
  const themeControl = themeToggle || floatingThemeToggle;
  const themeControlIcon = themeIcon || floatingThemeIcon;

  if (themeControl) {
    const savedTheme = localStorage.getItem('split-portfolio-theme');
    const nativeLightPref = window.matchMedia('(prefers-color-scheme: light)').matches;

    const applyTheme = (theme) => {
      rootElement.setAttribute('data-theme', theme);
      if (themeControlIcon) {
        themeControlIcon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
      }
    };

    if (savedTheme === 'light' || (!savedTheme && nativeLightPref)) {
      applyTheme('light');
    } else {
      applyTheme('dark');
    }

    const toggleTheme = () => {
      const currentThemeSetting = rootElement.getAttribute('data-theme');
      const nextTheme = currentThemeSetting === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      localStorage.setItem('split-portfolio-theme', nextTheme);
    };

    themeControl.addEventListener('click', toggleTheme);
  }

  // 4. TYPEWRITER EFFECT IMPLEMENTATION
  const typewriterElement = document.getElementById('typewriter');
  if (typewriterElement) {
    const typewriterTexts = [
      'Hello, World!',
      'Computer Engineer',
      'Hardware Specialist',
      'Web Developer',
      'UI/UX Designer',
      'Project Manager',
      'Tech Enthusiast',
      'Lifelong Learner'
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 80;
    const deletingSpeed = 50;
    const pauseDuration = 2000;

    function typewriterLoop() {
      const currentText = typewriterTexts[textIndex];
      
      if (isDeleting) {
        charIndex--;
      } else {
        charIndex++;
      }

      typewriterElement.textContent = currentText.substring(0, charIndex);

      let delay = isDeleting ? deletingSpeed : typingSpeed;

      if (!isDeleting && charIndex === currentText.length) {
        delay = pauseDuration;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typewriterTexts.length;
        delay = 500;
      }

      setTimeout(typewriterLoop, delay);
    }

    typewriterLoop();
  }

  // 5. CONTACT MODAL IMPLEMENTATION
  const connectBtn = document.getElementById('connectBtn');
  const closeModal = document.getElementById('closeModal');
  const connectModal = document.getElementById('connectModal');
  const contactForm = document.getElementById('contactForm');

  if (connectBtn && connectModal) {
    const openModal = (e) => {
      e.preventDefault();
      connectModal.classList.add('active');
      connectModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeModalHandler = () => {
      connectModal.classList.remove('active');
      connectModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = 'auto';
    };

    connectBtn.addEventListener('click', openModal);

    if (closeModal) {
      closeModal.addEventListener('click', closeModalHandler);
    }

    connectModal.addEventListener('click', (e) => {
      if (e.target === connectModal) {
        closeModalHandler();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && connectModal.classList.contains('active')) {
        closeModalHandler();
      }
    });

    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        const mailtoLink = `mailto:rvocapili@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
        window.location.href = mailtoLink;

        contactForm.reset();
        closeModalHandler();
      });
    }
  }

  // 6. SCROLL-TO-TOP BUTTON
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  function checkScrollTop() {
    if (!scrollTopBtn) return;
    if (window.scrollY > 320) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }
  }

  window.addEventListener('scroll', checkScrollTop, { passive: true });
  document.addEventListener('DOMContentLoaded', checkScrollTop);

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

})();