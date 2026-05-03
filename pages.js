/* pages.js — shared JS for all Fantastic Nutrition section pages */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Sticky header shrink ── */
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
  }

  /* ── Hamburger / mobile nav ── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
  }

  /* ── Pill selection ── */
  document.querySelectorAll('.pill-row').forEach(row => {
    row.querySelectorAll('.pill').forEach(pill => {
      pill.addEventListener('click', () => {
        row.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
      });
    });
  });

  /* ── Subscribe / one-time toggle ── */
  document.querySelectorAll('.pdp-sub-box').forEach(box => {
    box.querySelectorAll('.sub-opt').forEach(opt => {
      opt.addEventListener('click', () => {
        box.querySelectorAll('.sub-opt').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
      });
    });
  });

  /* ── Thumbnail image swap ── */
  document.querySelectorAll('.pdp-thumbs-row .thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      const mainImg = document.getElementById('mainImg');
      if (!mainImg) return;
      // Update active thumb
      document.querySelectorAll('.pdp-thumbs-row .thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      // Fade swap
      mainImg.style.opacity = '0';
      setTimeout(() => {
        mainImg.src = thumb.src;
        mainImg.style.opacity = '1';
      }, 180);
    });
  });

});

/* Global swapImg for any inline onclick (fallback) */
function swapImg(src) {
  const mainImg = document.getElementById('mainImg');
  if (!mainImg) return;
  mainImg.style.opacity = '0';
  setTimeout(() => { mainImg.src = src; mainImg.style.opacity = '1'; }, 180);
}
