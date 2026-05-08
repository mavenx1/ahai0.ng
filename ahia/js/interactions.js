/**
 * AHIA.ng – Premium Micro-interactions & Animation Layer
 * Loaded globally. Drop <script src="js/interactions.js"> before </body>
 */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────
   * 1. RIPPLE EFFECT on buttons & cards
   * ───────────────────────────────────────────── */
  function createRipple(e) {
    const el = e.currentTarget;
    const existing = el.querySelector('.ripple');
    if (existing) existing.remove();
    const circle = document.createElement('span');
    const d = Math.max(el.clientWidth, el.clientHeight);
    const rect = el.getBoundingClientRect();
    circle.className = 'ripple';
    circle.style.cssText = `
      position:absolute;pointer-events:none;border-radius:50%;
      width:${d}px;height:${d}px;
      left:${e.clientX - rect.left - d / 2}px;
      top:${e.clientY - rect.top - d / 2}px;
      background:rgba(255,255,255,0.25);
      transform:scale(0);animation:rippleAnim 0.55s ease-out forwards;
      z-index:10;
    `;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.style.overflow = 'hidden';
    el.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  }

  if (!document.getElementById('ripple-style')) {
    const s = document.createElement('style');
    s.id = 'ripple-style';
    s.textContent = '@keyframes rippleAnim{to{transform:scale(2.5);opacity:0}}';
    document.head.appendChild(s);
  }

  function initRipples() {
    document.querySelectorAll('.btn, .nav-sell-btn, .contact-btn, .send-btn').forEach(el => {
      if (!el.dataset.ripple) {
        el.dataset.ripple = '1';
        el.addEventListener('click', createRipple);
      }
    });
  }

  /* ─────────────────────────────────────────────
   * 2. SKELETON → CONTENT transition helper
   * ───────────────────────────────────────────── */
  window.revealSkeletons = function (containerId, html, delay = 400) {
    setTimeout(() => {
      const el = document.getElementById(containerId);
      if (!el) return;
      el.style.opacity = '0';
      el.innerHTML = html;
      requestAnimationFrame(() => {
        el.style.transition = 'opacity 0.4s ease';
        el.style.opacity = '1';
      });
    }, delay);
  };

  /* ─────────────────────────────────────────────
   * 3. SMOOTH SCROLL for in-page anchors
   * ───────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  /* ─────────────────────────────────────────────
   * 4. LAZY-LOAD images with blur-in
   * ───────────────────────────────────────────── */
  function initLazyImages() {
    const imgs = document.querySelectorAll('img[loading="lazy"]');
    if (!('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const img = entry.target;
        img.style.filter = 'blur(8px)';
        img.style.transition = 'filter 0.5s ease';
        img.addEventListener('load', () => { img.style.filter = 'none'; }, { once: true });
        obs.unobserve(img);
      });
    }, { rootMargin: '100px' });
    imgs.forEach(img => obs.observe(img));
  }

  /* ─────────────────────────────────────────────
   * 5. STICKY NAVBAR shrink on scroll
   * ───────────────────────────────────────────── */
  function initNavbarShrink() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const current = window.scrollY;
      if (current > 80) {
        navbar.style.boxShadow = '0 4px 20px rgba(22,163,74,0.35)';
      } else {
        navbar.style.boxShadow = '0 2px 12px rgba(22,163,74,0.3)';
      }
      // Hide on scroll down, show on scroll up (mobile)
      if (window.innerWidth < 768) {
        if (current > lastScroll && current > 100) {
          navbar.style.transform = 'translateY(-100%)';
        } else {
          navbar.style.transform = 'translateY(0)';
        }
      }
      lastScroll = current;
    }, { passive: true });
    navbar.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
  }

  /* ─────────────────────────────────────────────
   * 6. CARD hover tilt effect (subtle 3D)
   * ───────────────────────────────────────────── */
  function initCardTilt() {
    document.querySelectorAll('.listing-card, .how-card, .dash-card').forEach(card => {
      if (card.dataset.tilt) return;
      card.dataset.tilt = '1';
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-4px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
        card.style.transition = 'transform 0.1s ease';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease, border-color 0.2s ease';
      });
    });
  }

  /* ─────────────────────────────────────────────
   * 7. SEARCH bar focus expansion
   * ───────────────────────────────────────────── */
  function initSearchFocus() {
    const search = document.querySelector('.nav-search-wrap');
    const heroSearch = document.querySelector('.hero-search');
    if (search) {
      const inp = search.querySelector('input');
      inp?.addEventListener('focus', () => { search.style.boxShadow = '0 0 0 3px rgba(255,255,255,0.3)'; });
      inp?.addEventListener('blur', () => { search.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)'; });
    }
    if (heroSearch) {
      const inp = heroSearch.querySelector('input');
      inp?.addEventListener('focus', () => { heroSearch.style.boxShadow = '0 12px 40px rgba(0,0,0,0.2)'; });
      inp?.addEventListener('blur', () => { heroSearch.style.boxShadow = '0 8px 32px rgba(0,0,0,0.15)'; });
    }
  }

  /* ─────────────────────────────────────────────
   * 8. FAVORITES heart animation
   * ───────────────────────────────────────────── */
  document.addEventListener('click', e => {
    const btn = e.target.closest('.fav-btn');
    if (!btn) return;
    const icon = btn.querySelector('i');
    if (!icon) return;
    icon.style.transform = 'scale(1.5)';
    icon.style.transition = 'transform 0.2s cubic-bezier(0.34,1.56,0.64,1)';
    setTimeout(() => { icon.style.transform = 'scale(1)'; }, 250);
  });

  /* ─────────────────────────────────────────────
   * 9. SCROLL progress bar
   * ───────────────────────────────────────────── */
  function initScrollProgress() {
    const bar = document.createElement('div');
    bar.style.cssText = `
      position:fixed;top:0;left:0;height:3px;width:0;
      background:linear-gradient(90deg,#22c55e,#16a34a);
      z-index:9999;transition:width 0.1s linear;
      pointer-events:none;
    `;
    document.body.appendChild(bar);
    window.addEventListener('scroll', () => {
      const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      bar.style.width = Math.min(pct, 100) + '%';
    }, { passive: true });
  }

  /* ─────────────────────────────────────────────
   * 10. INPUT floating label animation
   * ───────────────────────────────────────────── */
  function initFloatingLabels() {
    document.querySelectorAll('.form-group').forEach(group => {
      const input = group.querySelector('input, textarea, select');
      const label = group.querySelector('label');
      if (!input || !label) return;
      const update = () => {
        const hasVal = input.value.length > 0;
        label.style.color = document.activeElement === input ? 'var(--primary)' : hasVal ? 'var(--text-secondary)' : '';
      };
      input.addEventListener('focus', update);
      input.addEventListener('blur', update);
      input.addEventListener('input', update);
    });
  }

  /* ─────────────────────────────────────────────
   * 11. BACK TO TOP button
   * ───────────────────────────────────────────── */
  function initBackToTop() {
    const btn = document.createElement('button');
    btn.innerHTML = '<i class="fa fa-arrow-up"></i>';
    btn.style.cssText = `
      position:fixed;bottom:90px;right:20px;z-index:80;
      width:40px;height:40px;border-radius:50%;
      background:#fff;border:1.5px solid var(--border);
      color:var(--primary);font-size:14px;cursor:pointer;
      display:none;align-items:center;justify-content:center;
      box-shadow:var(--shadow-md);
      transition:all 0.2s ease;
    `;
    btn.title = 'Back to top';
    document.body.appendChild(btn);
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    btn.addEventListener('mouseover', () => { btn.style.background = 'var(--primary)'; btn.style.color = '#fff'; });
    btn.addEventListener('mouseout', () => { btn.style.background = '#fff'; btn.style.color = 'var(--primary)'; });
    window.addEventListener('scroll', () => {
      btn.style.display = window.scrollY > 400 ? 'flex' : 'none';
    }, { passive: true });
  }

  /* ─────────────────────────────────────────────
   * 12. PRICE formatter while typing
   * ───────────────────────────────────────────── */
  window.formatPriceInput = function (input) {
    let v = input.value.replace(/\D/g, '');
    input.value = v ? parseInt(v).toLocaleString('en-NG') : '';
  };

  /* ─────────────────────────────────────────────
   * 13. CLICK-OUTSIDE helper
   * ───────────────────────────────────────────── */
  window.onClickOutside = function (selector, cb) {
    document.addEventListener('click', e => {
      if (!e.target.closest(selector)) cb();
    });
  };

  /* ─────────────────────────────────────────────
   * 14. STAGGER animation for grid children
   * ───────────────────────────────────────────── */
  function initStaggerGrids() {
    document.querySelectorAll('.listing-grid, .cat-grid, .wishlist-grid, .related-grid').forEach(grid => {
      if (grid.dataset.staggered) return;
      grid.dataset.staggered = '1';
      const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          Array.from(entry.target.children).forEach((child, i) => {
            setTimeout(() => {
              child.style.opacity = '1';
              child.style.transform = 'translateY(0)';
            }, i * 70);
          });
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.1 });
      Array.from(grid.children).forEach(child => {
        child.style.opacity = '0';
        child.style.transform = 'translateY(16px)';
        child.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      });
      obs.observe(grid);
    });
  }

  /* ─────────────────────────────────────────────
   * 15. IMAGE ZOOM on product page
   * ───────────────────────────────────────────── */
  window.initImageZoom = function (imgEl) {
    imgEl.style.cursor = 'zoom-in';
    imgEl.addEventListener('mousemove', e => {
      const rect = imgEl.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      imgEl.style.transformOrigin = `${x}% ${y}%`;
      imgEl.style.transform = 'scale(1.8)';
    });
    imgEl.addEventListener('mouseleave', () => {
      imgEl.style.transform = '';
      imgEl.style.transformOrigin = '';
    });
  };

  /* ─────────────────────────────────────────────
   * INIT – run everything on DOM ready
   * ───────────────────────────────────────────── */
  function init() {
    initRipples();
    initLazyImages();
    initNavbarShrink();
    initSearchFocus();
    initScrollProgress();
    initFloatingLabels();
    initBackToTop();
    // Defer heavier ones
    setTimeout(() => {
      initCardTilt();
      initStaggerGrids();
    }, 300);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Re-run ripples when DOM mutates (dynamic content)
  const mo = new MutationObserver(() => {
    initRipples();
    initStaggerGrids();
    initLazyImages();
  });
  mo.observe(document.body, { childList: true, subtree: true });

})();
