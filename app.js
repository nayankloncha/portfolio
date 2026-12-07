/* ==========================================================================
   NAYAN LONCHA — EXECUTIVE PORTFOLIO ENGINE (GSAP + VANILLA FALLBACK)
   ========================================================================== */

(function () {
  'use strict';

  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;

  /* ── 1. THEME TOGGLE ─────────────────────────────────────────────────── */
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('nl_theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('nl_theme', next);
  });

  /* ── 2. TOAST ────────────────────────────────────────────────────────── */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  /* ── 3. SCROLL LINE, HEADER & ACTIVE NAV ─────────────────────────────── */
  const scrollLine = document.getElementById('scrollLine');
  const headerWrap = document.getElementById('headerWrap');

  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollLine) scrollLine.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
    if (headerWrap) headerWrap.classList.toggle('scrolled', y > 24);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if (sections.length && navLinks.length) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((s) => navObs.observe(s));
  }

  /* ── 4. MOBILE DRAWER ────────────────────────────────────────────────── */
  const menuBtn = document.getElementById('menuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawer(open) {
    if (!mobileDrawer || !menuBtn) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  menuBtn?.addEventListener('click', () => setDrawer(!mobileDrawer?.classList.contains('open')));
  mobileDrawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

  /* ── 5. HERO STUDIO REEL STAGE SWITCHER ──────────────────────────────── */
  const stageFrame = document.getElementById('stageFrame');
  const stageImg = document.getElementById('stageImg');
  const stageTag = document.getElementById('stageTag');
  const stageSub = document.getElementById('stageSub');
  const stageTitle = document.getElementById('stageTitle');
  const stageTabs = document.querySelectorAll('.stage-tab');

  stageTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      stageTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const poster = tab.dataset.poster;
      const video = tab.dataset.video;
      const fallback = tab.dataset.fallback;
      const tag = tab.dataset.tag;
      const sub = tab.dataset.sub;
      const title = tab.dataset.title;
      const crop = tab.dataset.crop === 'true';

      if (stageImg && poster) {
        stageImg.style.opacity = '0.25';
        setTimeout(() => {
          stageImg.src = poster;
          stageImg.alt = title || 'Reel preview';
          stageImg.style.opacity = '1';
        }, 120);
      }

      if (stageFrame) {
        stageFrame.classList.toggle('crop-bars', crop);
        if (video) stageFrame.dataset.video = video;
        if (fallback) stageFrame.dataset.fallbackVideo = fallback;
        if (poster) stageFrame.dataset.poster = poster;
        if (title) stageFrame.dataset.title = title;
        if (sub) stageFrame.dataset.subtitle = sub;
      }

      if (stageTag && tag) stageTag.textContent = tag;
      if (stageSub && sub) stageSub.textContent = sub;
      if (stageTitle && title) stageTitle.textContent = title;
    });
  });

  /* ── 6. SPECULAR CURSOR SPOTLIGHT ON GLASS CARDS ────────────────────── */
  if (!isTouch && !reducedMotion) {
    document.querySelectorAll('.glass').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  /* ── 7. WORK FILTER TABS ─────────────────────────────────────────────── */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const workCards = document.querySelectorAll('.work-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.filter;
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      workCards.forEach((card) => {
        const show = cat === 'all' || card.dataset.category === cat;
        card.classList.toggle('is-hidden', !show);
      });

      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
    });
  });

  /* ── 8. GSAP CHOREOGRAPHY (SAFE FALLBACK IF OFFLINE) ─────────────────── */
  function initMotion() {
    if (reducedMotion || typeof window.gsap === 'undefined') return;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    if (ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Above-the-fold hero stagger
    gsap.from('.hero-anim', {
      y: 22,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    // Animated counters
    document.querySelectorAll('.counter').forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.1,
        delay: 0.25,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = String(Math.round(obj.val));
        }
      });
    });

    if (ScrollTrigger) {
      // Section headings
      gsap.utils.toArray('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true
          }
        });
      });

      // Cards batched cleanly per viewport
      ScrollTrigger.batch('.gsap-card', {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
          });
        }
      });

      // Scrubbed vertical experience timeline progress bar
      const timelineFill = document.getElementById('timelineFill');
      const timelineWrap = document.getElementById('timelineWrap');
      if (timelineFill && timelineWrap) {
        gsap.to(timelineFill, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineWrap,
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: true
          }
        });
      }
    }
  }

  window.addEventListener('DOMContentLoaded', initMotion);

  /* ── 9. STUDIO MEDIA MODAL ───────────────────────────────────────────── */
  const modal = document.getElementById('mediaModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  function closeModal() {
    if (!modal || !modalBody) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    modalBody.innerHTML = '';
  }

  function renderFallback(poster, title, externalUrl) {
    if (!modalBody) return;
    modalBody.innerHTML = `
      <div class="modal-fallback">
        ${poster ? `<img src="${poster}" alt="${title}">` : ''}
        <p class="mono" style="font-size:12px;color:#a1a7b5;max-width:440px;line-height:1.65">
          Full MP4 file is not bundled in this web preview. Watch the live YouTube Short or request the full HD reel directly on WhatsApp.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">
          <a class="btn btn-solid" href="https://wa.me/917201912066?text=${encodeURIComponent(`Hi Nayan, please share the full video for "${title}".`)}" target="_blank" rel="noreferrer">Request Reel on WhatsApp ↗</a>
          ${externalUrl ? `<a class="btn btn-outline" href="${externalUrl}" target="_blank" rel="noreferrer">Watch on YouTube ↗</a>` : ''}
        </div>
      </div>
    `;
  }

  function openModal(el) {
    if (!modal || !modalBody) return;
    const type = el.dataset.modalType;
    const title = el.dataset.title || 'Project Preview';
    const subtitle = el.dataset.subtitle || '';
    const poster = el.dataset.poster || '';

    if (modalTitle) modalTitle.textContent = title;
    if (modalSubtitle) modalSubtitle.textContent = subtitle;
    modalBody.innerHTML = '';

    if (type === 'youtube') {
      const embedUrl = el.dataset.youtube;
      const externalUrl = el.dataset.external;
      const iframe = document.createElement('iframe');
      iframe.src = `${embedUrl}?autoplay=1&rel=0`;
      iframe.title = title;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      modalBody.appendChild(iframe);

      if (externalUrl) {
        const footer = document.createElement('div');
        footer.style.cssText = 'width:100%;padding:12px 18px;display:flex;justify-content:space-between;align-items:center;gap:12px;border-top:1px solid rgba(255,255,255,0.08)';
        footer.innerHTML = `<span class="mono" style="font-size:11px;color:#a1a7b5">Streamed via YouTube Shorts</span><a class="btn btn-outline" style="padding:7px 14px;font-size:12px" href="${externalUrl}" target="_blank" rel="noreferrer">Open in YouTube ↗</a>`;
        modalBody.appendChild(footer);
      }
    } else {
      const primary = el.dataset.video;
      const fallback = el.dataset.fallbackVideo;
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.autoplay = true;
      if (poster) video.poster = poster;

      let triedFallback = false;
      video.src = encodeURI(primary || '');
      video.addEventListener('error', () => {
        if (!triedFallback && fallback) {
          triedFallback = true;
          video.src = encodeURI(fallback);
          video.load();
        } else {
          renderFallback(poster, title, 'https://www.youtube.com/shorts/UV5MmScWe0A');
        }
      });

      modalBody.appendChild(video);
      video.play().catch(() => {});
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  document.querySelectorAll('[data-modal-type]').forEach((el) => {
    el.addEventListener('click', () => openModal(el));
  });

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      setDrawer(false);
    }
  });

  /* ── 10. COPY EMAIL & WHATSAPP BRIEF ─────────────────────────────────── */
  const copyBtn = document.getElementById('copyEmailBtn');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || 'socialbynayan@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      showToast(email);
    }
  });

  document.querySelectorAll('.scope-btn').forEach((btn) => {
    btn.addEventListener('click', () => btn.classList.toggle('selected'));
  });

  const briefForm = document.getElementById('briefForm');
  const briefNotes = document.getElementById('briefNotes');

  briefForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const scopes = Array.from(document.querySelectorAll('.scope-btn.selected')).map((b) => b.dataset.scope);
    const scopeStr = scopes.length ? scopes.join(', ') : 'Social Media & Video Editing';
    const notes = briefNotes?.value.trim();

    let msg = `Hi Nayan, I saw your portfolio and would like to discuss: ${scopeStr}.`;
    if (notes) msg += `\n\nDetails: ${notes}`;

    window.open(`https://wa.me/917201912066?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp...');
  });

  const yearNow = document.getElementById('yearNow');
  if (yearNow) yearNow.textContent = String(Math.max(2026, new Date().getFullYear()));
})();
