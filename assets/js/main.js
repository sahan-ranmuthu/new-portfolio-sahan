/**
 * SAHAN RANMUTHU — PORTFOLIO JAVASCRIPT
 * Vanilla ES6+ implementation with modern APIs
 */

(function() {
  'use strict';

  // ===== UTILITY FUNCTIONS =====
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const debounce = (fn, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(null, args), delay);
    };
  };

  const throttle = (fn, limit) => {
    let inThrottle;
    return (...args) => {
      if (!inThrottle) {
        fn.apply(null, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  };

  // ===== THEME MANAGEMENT =====
  const ThemeManager = (() => {
    const STORAGE_KEY = 'portfolio-theme';
    const THEME_ATTR = 'data-theme';
    const toggleBtn = $('#themeToggle');
    const html = document.documentElement;

    const getSystemTheme = () =>
      window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

    const getStoredTheme = () => localStorage.getItem(STORAGE_KEY);

    const applyTheme = (theme) => {
      html.setAttribute(THEME_ATTR, theme);
      localStorage.setItem(STORAGE_KEY, theme);
      updateToggleIcon(theme);
    };

    const updateToggleIcon = (theme) => {
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      }
    };

    const init = () => {
      const stored = getStoredTheme();
      const initialTheme = stored || getSystemTheme();
      applyTheme(initialTheme);

      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          const current = html.getAttribute(THEME_ATTR);
          const next = current === 'dark' ? 'light' : 'dark';
          applyTheme(next);
        });
      }

      // Listen for system theme changes
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!getStoredTheme()) {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      });
    };

    return { init, applyTheme };
  })();

  // ===== MOBILE NAVIGATION =====
  const MobileNav = (() => {
    const toggleBtn = $('#navToggle');
    const drawer = $('#navDrawer');
    const overlay = $('#navOverlay');
    const links = $$('.nav-drawer-link');
    let isOpen = false;

    const open = () => {
      isOpen = true;
      toggleBtn.setAttribute('aria-expanded', 'true');
      drawer.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const close = () => {
      isOpen = false;
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    const toggle = () => isOpen ? close() : open();

    const init = () => {
      if (toggleBtn) {
        toggleBtn.addEventListener('click', toggle);
      }

      overlay.addEventListener('click', close);

      links.forEach(link => {
        link.addEventListener('click', close);
      });

      // Close on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen) close();
      });

      // Handle resize
      window.addEventListener('resize', debounce(() => {
        if (window.innerWidth >= 768 && isOpen) close();
      }, 100));
    };

    return { init, open, close };
  })();

  // ===== SMOOTH SCROLL & ACTIVE NAV =====
  const ScrollSpy = (() => {
    const navLinks = $$('.nav-link');
    const sections = $$('section[id]');
    const nav = $('.nav');
    let ticking = false;

    const getScrollY = () => window.scrollY || document.documentElement.scrollTop;

    const updateActiveLink = () => {
      const scrollY = getScrollY() + 100; // Offset for nav height

      let currentSection = '';
      sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          currentSection = section.id;
        }
      });

      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === `#${currentSection}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });

      // Nav background on scroll
      if (nav) {
        if (getScrollY() > 50) {
          nav.style.boxShadow = 'var(--shadow-md)';
        } else {
          nav.style.boxShadow = 'none';
        }
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateActiveLink);
        ticking = true;
      }
    };

    const smoothScroll = (targetId) => {
      const target = $(targetId);
      if (!target) return;

      const navHeight = $('.nav')?.offsetHeight || 72;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    };

    const init = () => {
      // Smooth scroll for nav links
      navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          const href = link.getAttribute('href');
          if (href?.startsWith('#')) {
            e.preventDefault();
            smoothScroll(href);
          }
        });
      });

      // Smooth scroll for hero CTA
      $$('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
          const href = link.getAttribute('href');
          if (href !== '#' && href?.startsWith('#')) {
            e.preventDefault();
            smoothScroll(href);
          }
        });
      });

      window.addEventListener('scroll', throttle(onScroll, 50), { passive: true });
      updateActiveLink(); // Initial check
    };

    return { init, smoothScroll };
  })();

  // ===== SCROLL REVEAL ANIMATIONS =====
  const ScrollReveal = (() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const init = () => {
      if (prefersReducedMotion) {
        // Immediately show all elements
        $$('.reveal, .reveal-group > *').forEach(el => {
          el.style.opacity = '1';
          el.style.transform = 'none';
        });
        return;
      }

      const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      // Observe reveal elements
      $$('.reveal').forEach(el => observer.observe(el));

      // Observe reveal groups
      $$('.reveal-group').forEach(group => observer.observe(group));
    };

    // Helper to add reveal classes to elements
    const addRevealClasses = () => {
      // Section headers
      $$('.section-header').forEach((el, i) => {
        el.classList.add('reveal');
        if (i > 0) el.classList.add(`reveal-delay-${Math.min(i, 6)}`);
      });

      // About
      $('.about-content')?.classList.add('reveal');
      $$('.highlight-card').forEach((el, i) => {
        el.classList.add('reveal', `reveal-delay-${i + 1}`);
      });

      // Timeline items
      $$('.timeline-item').forEach((el, i) => {
        el.classList.add('reveal', `reveal-delay-${Math.min(i + 1, 6)}`);
      });

      // Experience cards
      $$('.experience-card').forEach((el, i) => {
        el.classList.add('reveal', `reveal-delay-${Math.min(i + 1, 6)}`);
      });

      // Skill categories
      $$('.skill-category').forEach((el, i) => {
        el.classList.add('reveal', `reveal-delay-${Math.min(i + 1, 6)}`);
      });

      // Publication cards
      $$('.publication-card').forEach((el, i) => {
        el.classList.add('reveal', `reveal-delay-${Math.min(i + 1, 6)}`);
      });

      // Contact
      $('.contact-info')?.classList.add('reveal');
      $('.contact-form')?.classList.add('reveal', 'reveal-delay-1');
    };

    return { init, addRevealClasses };
  })();

  // ===== BACK TO TOP BUTTON =====
  const BackToTop = (() => {
    const btn = $('#backToTop');
    let visible = false;

    const toggle = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const shouldShow = scrollY > 300;

      if (shouldShow && !visible) {
        visible = true;
        btn.classList.add('visible');
      } else if (!shouldShow && visible) {
        visible = false;
        btn.classList.remove('visible');
      }
    };

    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const init = () => {
      if (btn) {
        btn.addEventListener('click', scrollToTop);
        window.addEventListener('scroll', throttle(toggle, 100), { passive: true });
      }
    };

    return { init };
  })();

  // ===== CONTACT FORM =====
  const ContactForm = (() => {
    const form = $('#contactForm');
    const toastContainer = $('#toastContainer');

    const validators = {
      name: (value) => value.trim().length >= 2 || 'Name must be at least 2 characters',
      email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Please enter a valid email address',
      subject: (value) => value !== '' || 'Please select a subject',
      message: (value) => value.trim().length >= 10 || 'Message must be at least 10 characters'
    };

    const showError = (input, message) => {
      const formGroup = input.closest('.form-group');
      const errorEl = formGroup?.querySelector('.form-error');
      input.classList.add('error');
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add('visible');
      }
    };

    const clearError = (input) => {
      const formGroup = input.closest('.form-group');
      const errorEl = formGroup?.querySelector('.form-error');
      input.classList.remove('error');
      input.removeAttribute('aria-invalid');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('visible');
      }
    };

    const showToast = (message, type = 'success') => {
      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.innerHTML = `
        <svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          ${type === 'success'
            ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>'
            : '<circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line>'}
        </svg>
        <span class="toast-message">${message}</span>
        <button class="toast-close" aria-label="Dismiss notification">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      `;

      toastContainer.appendChild(toast);

      // Auto dismiss
      const dismissTimer = setTimeout(() => dismissToast(toast), 5000);

      // Manual dismiss
      toast.querySelector('.toast-close').addEventListener('click', () => {
        clearTimeout(dismissTimer);
        dismissToast(toast);
      });
    };

    const dismissToast = (toast) => {
      toast.style.animation = 'slideInRight 0.3s ease reverse forwards';
      setTimeout(() => toast.remove(), 300);
    };

    const validateField = (input) => {
      const validator = validators[input.name];
      if (!validator) return true;

      const result = validator(input.value);
      if (result === true) {
        clearError(input);
        return true;
      } else {
        showError(input, result);
        return false;
      }
    };

    const validateForm = () => {
      const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
      let isValid = true;

      inputs.forEach(input => {
        if (!validateField(input)) isValid = false;
      });

      return isValid;
    };

    const handleSubmit = async (e) => {
      e.preventDefault();

      if (!validateForm()) {
        showToast('Please fix the errors above', 'error');
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      try {
        const formData = new FormData(form);
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          showToast('Message sent successfully! I\'ll get back to you soon.');
          form.reset();
        } else {
          throw new Error('Form submission failed');
        }
      } catch (error) {
        console.error('Form error:', error);
        showToast('Failed to send message. Please email directly.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    };

    const init = () => {
      if (!form) return;

      // Real-time validation
      form.querySelectorAll('input, select, textarea').forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
          if (input.classList.contains('error')) validateField(input);
        });
      });

      form.addEventListener('submit', handleSubmit);
    };

    return { init };
  })();

  // ===== AVATAR FALLBACK =====
  const AvatarFallback = (() => {
    const avatar = $('.avatar');
    const fallback = $('.avatar-fallback');

    const init = () => {
      if (avatar && fallback) {
        avatar.addEventListener('error', () => {
          avatar.style.display = 'none';
          fallback.classList.add('visible');
        });

        // Check if image loads
        if (avatar.complete && avatar.naturalWidth === 0) {
          avatar.style.display = 'none';
          fallback.classList.add('visible');
        }
      }
    };

    return { init };
  })();

  // ===== PERFORMANCE: LAZY LOAD IMAGES =====
  const LazyImages = (() => {
    const init = () => {
      if ('loading' in HTMLImageElement.prototype) {
        // Native lazy loading supported
        $$('img[loading="lazy"]').forEach(img => {
          img.loading = 'lazy';
        });
      } else {
        // Fallback for older browsers
        const lazyImages = $$('img[loading="lazy"]');
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const img = entry.target;
              img.src = img.dataset.src || img.src;
              img.removeAttribute('loading');
              observer.unobserve(img);
            }
          });
        });
        lazyImages.forEach(img => observer.observe(img));
      }
    };
    return { init };
  })();

  // ===== INITIALIZATION =====
  const init = () => {
    // Add reveal classes before initializing scroll reveal
    ScrollReveal.addRevealClasses();

    // Initialize all modules
    ThemeManager.init();
    MobileNav.init();
    ScrollSpy.init();
    ScrollReveal.init();
    BackToTop.init();
    ContactForm.init();
    AvatarFallback.init();
    LazyImages.init();

    // Mark page as loaded for any CSS transitions
    document.body.classList.add('loaded');
  };

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();