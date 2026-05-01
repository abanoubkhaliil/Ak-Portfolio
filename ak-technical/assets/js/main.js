/* ═══════════════════════════════════════════════════════════════
   AK Technical — main.js
   Scroll reveal · Work filter · Contact chips · Nav active state
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// ── Scroll reveal (IntersectionObserver) ─────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-scale');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el   = e.target;
      const delay = parseInt(el.dataset.stagger || '0', 10) * 70;
      if (delay) el.style.transitionDelay = delay + 'ms';
      el.classList.add('in');
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => io.observe(el));
}

// ── Work page filter ──────────────────────────────────────────────
function initWorkFilter() {
  const btns  = document.querySelectorAll('[data-filter]');
  const rows  = document.querySelectorAll('[data-work-stack]');
  const tiles = document.querySelectorAll('[data-work-tile]');
  const count = document.querySelector('.filter-count');

  if (!btns.length) return;

  const total = rows.length;

  function applyFilter(filter) {
    let visible = 0;

    rows.forEach(row => {
      const match = filter === 'all' || row.dataset.workStack.includes(filter);
      row.style.display = match ? '' : 'none';
      if (match) visible++;
    });

    tiles.forEach(tile => {
      const match = filter === 'all' || tile.dataset.workTile.includes(filter);
      tile.style.display = match ? '' : 'none';
    });

    if (count) count.textContent = `[${visible}/${total}] results`;

    // Re-observe newly visible reveals after a tick (fixes filter+reveal bug)
    requestAnimationFrame(() => {
      document.querySelectorAll('.reveal:not(.in), .reveal-scale:not(.in), .reveal-left:not(.in)')
        .forEach(el => {
          if (el.closest('[style*="display: none"]')) return;
          const delay = parseInt(el.dataset.stagger || '0', 10) * 70;
          if (delay) el.style.transitionDelay = delay + 'ms';
          el.classList.add('in');
        });
    });
  }

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
    });
  });
}

// ── Contact service chips ─────────────────────────────────────────
function initServiceChips() {
  const chips = document.querySelectorAll('.service-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });
}

// ── Contact form validation (basic) ──────────────────────────────
function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = 'var(--warn)';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });
    if (!valid) {
      e.preventDefault();
      const firstError = form.querySelector('[required]:placeholder-shown, [required][value=""]');
      if (firstError) firstError.focus();
    }
  });

  form.querySelectorAll('[required]').forEach(field => {
    field.addEventListener('input', () => {
      if (field.value.trim()) field.style.borderColor = '';
    });
  });
}

// ── Policy sidebar active link on scroll ─────────────────────────
function initPolicyToc() {
  const sections = document.querySelectorAll('.policy-section[id]');
  const links    = document.querySelectorAll('.policy-toc-item');
  if (!sections.length || !links.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.policy-toc-item[href="#${e.target.id}"]`);
      if (active) active.classList.add('active');
    });
  }, { rootMargin: '0px 0px -60% 0px', threshold: 0 });

  sections.forEach(s => io.observe(s));
}

// ── Smooth scroll for anchor links ───────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ── Mobile nav toggle (hamburger) ────────────────────────────────
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open);
    // Prevent body scroll when nav open
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

// ── Init all ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initWorkFilter();
  initServiceChips();
  initContactForm();
  initPolicyToc();
  initSmoothScroll();
  initMobileNav();
});
