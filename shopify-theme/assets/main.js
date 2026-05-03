/* ===== FANTASTIC NUTRITION — PREMIUM JS (mobile-first + rich animations) ===== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── SCROLL PROGRESS BAR ── */
  const progressBar = document.createElement('div');
  progressBar.id = 'scroll-progress';
  document.body.prepend(progressBar);
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${(window.scrollY / max) * 100}%`;
  }, { passive: true });

  /* ── HEADER SCROLL ── */
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    if (backToTop) backToTop.classList.toggle('visible', y > 400);
  }, { passive: true });
  if (backToTop) backToTop.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── MOBILE NAV ── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    // close nav on link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  /* ── SMOOTH ANCHOR LINKS ── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (id === '#') { e.preventDefault(); return; }
      try {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } catch (err) {}
    });
  });

  /* ── CLOSE SAVE BADGE ── */
  const closeSave = document.querySelector('.close-save');
  const saveBadge = document.querySelector('.save-badge');
  if (closeSave && saveBadge) {
    closeSave.addEventListener('click', () => {
      saveBadge.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
      saveBadge.style.transform = 'scale(0) rotate(20deg)';
      saveBadge.style.opacity = '0';
      setTimeout(() => saveBadge.remove(), 450);
    });
  }

  /* ══════════════════════════════════════════════════════════
     SCROLL ANIMATIONS — IntersectionObserver engine
     ══════════════════════════════════════════════════════════ */

  /* 1. New data-anim system */
  const animObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('anim-in');
        animObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-anim]').forEach(el => animObserver.observe(el));

  /* 2. Legacy reveal-up / reveal-left / reveal-right / reveal-scale */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale')
    .forEach(el => revealObserver.observe(el));

  /* 3. Section-level reveal */
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        sectionObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.07 });

  document.querySelectorAll('.reveal-section').forEach(el => sectionObserver.observe(el));

  /* 4. Stagger parent + children */
  const staggerObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const children = entry.target.querySelectorAll('.stagger-child');
        children.forEach((ch, i) => ch.style.setProperty('--i', i));
        entry.target.classList.add('anim-in');
        staggerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.stagger-parent').forEach(el => staggerObserver.observe(el));

  /* 5. Animated dividers */
  const divObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('anim-in');
        divObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.animated-divider').forEach(el => divObserver.observe(el));

  /* ── WORD-BY-WORD SPLIT REVEAL ── */
  document.querySelectorAll('.split-title').forEach(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w, i) =>
      `<span class="split-word"><span class="split-word-inner" style="transition-delay:${i * 0.08}s">${w}&nbsp;</span></span>`
    ).join('');

    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.querySelectorAll('.split-word-inner').forEach(s => s.classList.add('revealed'));
      }
    }, { threshold: 0.3 }).observe(el);
  });

  /* ── STATS COUNTER with easeOut ── */
  function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

  document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimal || 0);
    const suffix = target >= 100 ? '+' : '';
    let started = false;

    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      const duration = 2200;
      const start = performance.now();
      function tick(now) {
        const t = Math.min((now - start) / duration, 1);
        const val = target * easeOutQuart(t);
        el.textContent = decimals
          ? val.toFixed(decimals)
          : Math.floor(val).toLocaleString() + (t === 1 ? suffix : '');
        if (t < 1) requestAnimationFrame(tick);
        else { el.classList.add('popped'); setTimeout(() => el.classList.remove('popped'), 400); }
      }
      requestAnimationFrame(tick);
    }, { threshold: 0.6 }).observe(el);
  });

  /* ── PARALLAX HERO (desktop only to save mobile perf) ── */
  const heroImg = document.querySelector('.hero-img');
  if (heroImg && window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches) {
    window.addEventListener('scroll', () => {
      heroImg.style.transform = `scale(1) translateY(${window.scrollY * 0.18}px)`;
    }, { passive: true });
  }

  /* ── PRODUCT CARD 3D TILT (desktop only) ── */
  if (window.matchMedia('(hover: hover) and (min-width: 768px)').matches) {
    document.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.6s cubic-bezier(0.4,0,0.2,1)';
        card.style.transform = '';
      });
      card.addEventListener('mouseenter', () => {
        card.style.transition = 'transform 0.15s ease';
      });
    });
  }

  /* ── MAGNETIC BUTTONS (desktop only) ── */
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.25;
        const dy = (e.clientY - r.top - r.height / 2) * 0.25;
        btn.style.transform = `translate(${dx}px, ${dy}px) translateY(-3px)`;
      });
      btn.addEventListener('mouseleave', () => btn.style.transform = '');
    });
  }

  /* ── GOAL CARDS STAGGER ── */
  const goalCards = document.querySelectorAll('.goal-card');
  if (goalCards.length) {
    goalCards.forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(40px) scale(0.96)';
      card.style.transition = `opacity 0.6s ease ${i * 0.11}s, transform 0.6s cubic-bezier(0.4,0,0.2,1) ${i * 0.11}s`;
    });

    const goalsGrid = document.querySelector('.goals-grid');
    if (goalsGrid) {
      new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        goalCards.forEach(card => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0) scale(1)';
        });
      }, { threshold: 0.1 }).observe(goalsGrid);
    }
  }

  /* ── PRESS LOGOS STAGGER (SVGs) ── */
  const pressSVGs = document.querySelectorAll('.press-logos-svg svg');
  pressSVGs.forEach(svg => {
    svg.style.opacity = '0';
    svg.style.transform = 'translateY(20px) scale(0.9)';
    svg.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.22,1,0.36,1)';
  });
  const pressSection = document.querySelector('.press-section');
  if (pressSection) {
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      pressSVGs.forEach((svg, i) =>
        setTimeout(() => {
          svg.style.opacity = '1';
          svg.style.transform = 'translateY(0) scale(1)';
        }, i * 90)
      );
    }, { threshold: 0.3 }).observe(pressSection);
  }

  /* ── TESTIMONIAL CARD STAGGER ── */
  const testiCards = document.querySelectorAll('.testimonial-card');
  testiCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(48px)';
    card.style.transition = `opacity 0.65s ease ${i * 0.13}s, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${i * 0.13}s`;
  });
  const testiSection = document.querySelector('.testimonials-section');
  if (testiSection) {
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      testiCards.forEach(c => { c.style.opacity='1'; c.style.transform='none'; });
    }, { threshold: 0.1 }).observe(testiSection);
  }

  /* ── WHY POINTS SLIDE-IN ── */
  const whyPoints = document.querySelectorAll('.why-point');
  whyPoints.forEach((pt, i) => {
    pt.style.opacity = '0';
    pt.style.transform = 'translateX(-28px)';
    pt.style.transition = `opacity 0.55s ease ${i * 0.1 + 0.15}s, transform 0.55s cubic-bezier(0.22,1,0.36,1) ${i * 0.1 + 0.15}s`;
  });
  const whySection = document.querySelector('.why-section');
  if (whySection) {
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      whyPoints.forEach(pt => { pt.style.opacity='1'; pt.style.transform='none'; });
    }, { threshold: 0.2 }).observe(whySection);
  }

  /* ── STATS SECTION FADE ── */
  const statSection = document.querySelector('.stats-section');
  if (statSection) {
    new IntersectionObserver(([e]) => {
      statSection.style.transition = 'opacity 1s ease';
      statSection.style.opacity = e.isIntersecting ? '1' : '0.6';
    }, { threshold: 0.3 }).observe(statSection);
  }

  /* ── FLOATING PARTICLES (hero section) ── */
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    for (let i = 0; i < 14; i++) {
      const dot = document.createElement('span');
      dot.style.cssText = `
        position:absolute;
        width:${4 + Math.random() * 8}px;
        height:${4 + Math.random() * 8}px;
        border-radius:50%;
        background:rgba(27,94,32,${0.10 + Math.random() * 0.15});
        left:${Math.random() * 100}%;
        top:${40 + Math.random() * 55}%;
        animation: floatParticle ${3 + Math.random() * 5}s linear ${Math.random() * 4}s infinite;
        pointer-events:none;
        z-index:1;
      `;
      heroSection.appendChild(dot);
    }
  }

  /* ── VIDEO WALL — scroll-reveal each video item ── */
  const vidItems = document.querySelectorAll('.video-item');
  vidItems.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'scale(0.88) translateY(30px)';
    item.style.transition = `opacity 0.55s ease ${i * 0.08}s, transform 0.55s cubic-bezier(0.22,1,0.36,1) ${i * 0.08}s`;
  });
  const videoWall = document.querySelector('.video-wall');
  if (videoWall) {
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      vidItems.forEach(v => { v.style.opacity='1'; v.style.transform='none'; });
    }, { threshold: 0.1 }).observe(videoWall);
    // Hover pause
    vidItems.forEach(item => {
      const vid = item.querySelector('video');
      if (!vid) return;
      item.addEventListener('mouseenter', () => vid.pause());
      item.addEventListener('mouseleave', () => vid.play());
    });
  }

  /* ── GUARANTEE SECTION ENTRANCE ── */
  const guaranteeInner = document.querySelector('.guarantee-inner');
  if (guaranteeInner) {
    guaranteeInner.style.opacity = '0';
    guaranteeInner.style.transform = 'scale(0.95) translateY(24px)';
    guaranteeInner.style.transition = 'opacity 0.85s cubic-bezier(0.22,1,0.36,1), transform 0.85s cubic-bezier(0.22,1,0.36,1)';
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { guaranteeInner.style.opacity='1'; guaranteeInner.style.transform='none'; }
    }, { threshold: 0.3 }).observe(guaranteeInner);
  }

  /* ── ANNOUNCEMENT BAR HOVER PAUSE ── */
  const track = document.querySelector('.announcement-track');
  if (track) {
    track.parentElement.addEventListener('mouseenter', () =>
      track.style.animationPlayState = 'paused');
    track.parentElement.addEventListener('mouseleave', () =>
      track.style.animationPlayState = 'running');
  }

  /* ── NEWSLETTER FORM ── */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      const btn = newsletterForm.querySelector('button');
      btn.textContent = '✓ You\'re in!';
      btn.style.background = 'linear-gradient(135deg,#27ae60,#2ecc71)';
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'Sign up →';
        btn.style.background = '';
      }, 3500);
    });
  }

  /* ── FOOTER LINKS STAGGER ── */
  const footerLinks = document.querySelectorAll('.footer-col a');
  footerLinks.forEach((link, i) => {
    link.style.opacity = '0';
    link.style.transform = 'translateX(-12px)';
    link.style.transition = `opacity 0.4s ease ${i * 0.05}s, transform 0.4s ease ${i * 0.05}s`;
  });
  const footer = document.querySelector('.footer');
  if (footer) {
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      footerLinks.forEach(l => { l.style.opacity='1'; l.style.transform='none'; });
    }, { threshold: 0.1 }).observe(footer);
  }

  /* ── PAGE OVERLAY SYSTEM ── */
  const backdrop = document.getElementById('pageBackdrop');

  function openPage(id) {
    document.querySelectorAll('.page-overlay').forEach(p => p.classList.remove('active'));
    const panel = document.getElementById('page-' + id);
    if (!panel) return;
    panel.classList.add('active');
    if (backdrop) backdrop.classList.add('show');
    document.body.style.overflow = 'hidden';
    panel.querySelector('.page-overlay-inner').scrollTop = 0;
  }

  function closePage() {
    document.querySelectorAll('.page-overlay').forEach(p => p.classList.remove('active'));
    if (backdrop) backdrop.classList.remove('show');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      openPage(el.dataset.page);
      document.getElementById('mobileNav')?.classList.remove('open');
      document.getElementById('hamburger')?.classList.remove('open');
    });
  });

  document.querySelectorAll('.po-shop-card[data-open]').forEach(card => {
    card.addEventListener('click', () => openPage(card.dataset.open));
  });

  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', closePage);
  });

  if (backdrop) backdrop.addEventListener('click', closePage);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePage(); });

  /* Pill selection */
  document.querySelectorAll('.pill-row').forEach(row => {
    row.querySelectorAll('.pill').forEach(pill => {
      pill.addEventListener('click', () => {
        row.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
      });
    });
  });

  /* Subscribe toggle */
  document.querySelectorAll('.pdp-sub-box').forEach(box => {
    box.querySelectorAll('.sub-opt').forEach(opt => {
      opt.addEventListener('click', () => {
        box.querySelectorAll('.sub-opt').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
      });
    });
  });

  /* ── ADD ring-pulse to primary CTA ── */
  document.querySelectorAll('.btn-primary').forEach(b => b.classList.add('ring-pulse'));
  /* ── ADD btn-glow to first hero CTA ── */
  const heroShop = document.querySelector('.hero-btns .btn-primary');
  if (heroShop) heroShop.classList.add('btn-glow');

});

/* ── GLOBAL THUMBNAIL SWAP ── */
function swapImg(id, src) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.transition = 'opacity 0.2s';
  el.style.opacity = '0';
  setTimeout(() => { el.src = src; el.style.opacity = '1'; }, 200);
}
