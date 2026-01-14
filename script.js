// Shared JS for index.html, browse.html, and package.html
(function () {
  // ---------- Mobile nav toggle ----------
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      mobileNav.setAttribute('aria-hidden', !open);
    });
    mobileToggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        mobileToggle.click();
      }
    });
  }

  // ---------- Index: Search UX ----------
  const searchForm = document.querySelector('.search-card');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = searchForm.querySelector('.btn-search') || searchForm.querySelector('.btn-primary');
      if (!btn) return;
      btn.setAttribute('disabled', 'true');
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Searching...';
      setTimeout(() => {
        btn.removeAttribute('disabled');
        btn.innerHTML = original;
      }, 900);
    });
  }
  
  // ---------- Browse: Filter ----------
  const priceRange = document.getElementById('priceRange');
  const currentPrice = document.getElementById('currentPrice');
  if (priceRange && currentPrice) {
    const updatePrice = () => {
      const v = Number(priceRange.value);
      const formatted = v >= 1000 ? '£' + v.toLocaleString() : '£' + v;
      currentPrice.textContent = formatted;
    };
    updatePrice();
    priceRange.addEventListener('input', updatePrice);
  }

  const resetBtn = document.getElementById('resetFilters');
  if (resetBtn) {
    resetBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (priceRange) {
        priceRange.value = priceRange.max;
        priceRange.dispatchEvent(new Event('input'));
      }
      const boxes = document.querySelectorAll('.checkbox-list input[type="checkbox"]');
      boxes.forEach(b => b.checked = false);
      const countryside = document.querySelector('.checkbox-list input[value="countryside"]');
      if (countryside) countryside.checked = true;
    });
  }

  document.addEventListener('click', (e) => {
    const pageBtn = e.target.closest('.page-btn');
    if (!pageBtn) return;
    const container = pageBtn.parentElement;
    if (!container) return;
    container.querySelectorAll('.page-btn').forEach(b => b.classList.remove('active'));
    pageBtn.classList.add('active');
  });

  const tabs = document.querySelectorAll('.tabs .tab');
  const panels = document.querySelectorAll('.tab-panel');
  if (tabs.length) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.style.display = 'none');
        tab.classList.add('active');
        const target = document.querySelector(tab.dataset.target);
        if (target) target.style.display = 'block';
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // ---------- Package: Gallery + Lightbox (images open in lightbox; video opens custom player) ----------
  const gallery = document.querySelector('.gallery-grid');
  if (gallery) {
    const main = gallery.querySelector('.media-main');
    const thumbs = gallery.querySelectorAll('.media-thumb');
    const videoBtn = gallery.querySelector('.video-btn');
    const lightbox = document.getElementById('mediaLightbox');
    const lightboxMedia = document.getElementById('lightboxMedia');
    const lightboxClose = document.getElementById('lightboxClose');

    function openLightboxImage(src, alt = 'Image') {
      if (!lightbox || !lightboxMedia) return;
      lightboxMedia.innerHTML = '';
      const img = document.createElement('img');
      img.src = src;
      img.alt = alt;
      lightboxMedia.appendChild(img);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    }

    function openLightboxVideo(src) {
      if (!lightbox || !lightboxMedia) return;
      lightboxMedia.innerHTML = '';

      const playerWrap = document.createElement('div');
      playerWrap.className = 'video-player';

      const v = document.createElement('video');
      v.src = src;
      v.controls = false;
      v.autoplay = true;
      v.playsInline = true;
      v.preload = 'metadata';
      v.style.width = '100%';
      v.style.borderRadius = '8px';
      v.setAttribute('aria-label', 'Video tour');

      const controls = document.createElement('div');
      controls.className = 'video-controls';

      const playBtn = document.createElement('button');
      playBtn.className = 'vc-btn vc-play';
      playBtn.setAttribute('aria-label', 'Pause');
      playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';

      const muteBtn = document.createElement('button');
      muteBtn.className = 'vc-btn vc-mute';
      muteBtn.setAttribute('aria-label', 'Mute');
      muteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';

      const fsBtn = document.createElement('button');
      fsBtn.className = 'vc-btn vc-fs';
      fsBtn.setAttribute('aria-label', 'Enter fullscreen');
      fsBtn.innerHTML = '<i class="fa-solid fa-expand"></i>';

      controls.appendChild(playBtn);
      controls.appendChild(muteBtn);
      controls.appendChild(fsBtn);

      playerWrap.appendChild(v);
      playerWrap.appendChild(controls);
      lightboxMedia.appendChild(playerWrap);

      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');

      const setMuteIcon = () => {
        if (v.muted || v.volume === 0) {
          muteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
          muteBtn.setAttribute('aria-label', 'Unmute');
        } else {
          muteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
          muteBtn.setAttribute('aria-label', 'Mute');
        }
      };

      const setPlayIcon = () => {
        if (v.paused) {
          playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
          playBtn.setAttribute('aria-label', 'Play');
        } else {
          playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
          playBtn.setAttribute('aria-label', 'Pause');
        }
      };

      const setFsIcon = () => {
        if (document.fullscreenElement) {
          fsBtn.innerHTML = '<i class="fa-solid fa-compress"></i>';
          fsBtn.setAttribute('aria-label', 'Exit fullscreen');
        } else {
          fsBtn.innerHTML = '<i class="fa-solid fa-expand"></i>';
          fsBtn.setAttribute('aria-label', 'Enter fullscreen');
        }
      };

      // Play/pause toggle
      playBtn.addEventListener('click', () => {
        if (v.paused) v.play().catch(()=>{});
        else v.pause();
        setPlayIcon();
      });
      v.addEventListener('click', () => {
        if (v.paused) v.play().catch(()=>{});
        else v.pause();
        setPlayIcon();
      });

      // Mute/unmute
      muteBtn.addEventListener('click', () => {
        v.muted = !v.muted;
        setMuteIcon();
      });

      // Fullscreen toggle
      fsBtn.addEventListener('click', async () => {
        const el = playerWrap;
        if (!document.fullscreenElement) {
          if (el.requestFullscreen) await el.requestFullscreen();
          else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
        } else {
          if (document.exitFullscreen) await document.exitFullscreen();
        }
        setFsIcon();
      });

      v.addEventListener('play', setPlayIcon);
      v.addEventListener('pause', setPlayIcon);
      v.addEventListener('volumechange', setMuteIcon);
      v.addEventListener('ended', setPlayIcon);
      document.addEventListener('fullscreenchange', setFsIcon);

      const cleanup = () => {
        try { v.pause(); } catch(_) {}
        v.src = '';
        v.load();
        document.removeEventListener('fullscreenchange', setFsIcon);
      };

      if (lightboxClose) {
        lightboxClose._cleanup = cleanup;
      }
    }

    if (main) {
      main.addEventListener('click', () => {
        const type = main.dataset.mediaType;
        const src = main.dataset.src;
        if (type === 'video') openLightboxVideo(src);
        else openLightboxImage(src);
      });
      main.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          main.click();
        }
      });
    }

    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        const type = thumb.dataset.mediaType;
        const src = thumb.dataset.src;
        if (type === 'video') openLightboxVideo(src);
        else openLightboxImage(src);
      });
      thumb.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          thumb.click();
        }
      });
    });

    if (videoBtn) {
      videoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const src = videoBtn.dataset.videoSrc;
        openLightboxVideo(src);
      });
    }

    function closeLightbox() {
      if (!lightbox || !lightboxMedia) return;
      if (lightboxClose && typeof lightboxClose._cleanup === 'function') {
        try { lightboxClose._cleanup(); } catch(_) {}
        delete lightboxClose._cleanup;
      }
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxMedia.innerHTML = '';
    }
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
      });
    }
  }

  const guestsSelect = document.getElementById('packageGuests');
  const guestsCount = document.getElementById('guestsCount');
  const bookingTotal = document.getElementById('bookingTotal');
  if (guestsSelect && guestsCount && bookingTotal) {
    const pricePerPerson = 699;
    function updateBookingTotals() {
      const v = guestsSelect.value;
      let n = 2;
      if (v.match(/1\b/)) n = 1;
      else if (v.match(/2\b/)) n = 2;
      else if (v.toLowerCase().includes('family')) n = 4;
      else if (v.toLowerCase().includes('group')) n = 5;
      guestsCount.textContent = n;
      const base = pricePerPerson * n;
      bookingTotal.textContent = '£' + (base).toLocaleString();
    }
    updateBookingTotals();
    guestsSelect.addEventListener('change', updateBookingTotals);
  }

  document.querySelectorAll('select').forEach(s => {
    s.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') s.blur();
    });
  });

})();