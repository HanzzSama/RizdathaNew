(function () {
  var DATA = window.RIZDATHA_DATA;

  function buildCapabilitySvg(type) {
    if (type === 'radar') {
      // Abstract Mortar & Spice Aroma
      return '<svg class="cap-svg" viewBox="0 0 120 72" fill="none" aria-hidden="true">' +
        '<path class="draw-path" d="M36 44 C36 58, 84 58, 84 44 Z" stroke="#171412" stroke-width="1.5"/>' +
        '<path class="draw-path" d="M68 42 L86 18" stroke="#E63900" stroke-width="2" stroke-linecap="round"/>' +
        '<circle cx="48" cy="24" r="2.5" fill="#E63900"/><circle cx="58" cy="18" r="1.5" fill="#171412"/>' +
        '</svg>';
    }
    if (type === 'bars') {
      // Abstract Wok Flame & Steam
      return '<svg class="cap-svg" viewBox="0 0 120 72" fill="none" aria-hidden="true">' +
        '<path class="draw-path" d="M34 52 Q60 62 86 52" stroke="#171412" stroke-width="2" stroke-linecap="round"/>' +
        '<path class="draw-path" d="M46 44 Q42 32 48 22 M60 44 Q56 28 62 16 M74 44 Q70 32 76 22" stroke="#E63900" stroke-width="1.75" stroke-linecap="round"/>' +
        '</svg>';
    }
    if (type === 'nodes') {
      // Abstract Plate & Chopsticks
      return '<svg class="cap-svg" viewBox="0 0 120 72" fill="none" aria-hidden="true">' +
        '<circle cx="60" cy="38" r="20" stroke="#171412" stroke-width="1.5"/>' +
        '<circle cx="60" cy="38" r="11" stroke="#E2DBD0" stroke-width="1"/>' +
        '<path class="draw-path" d="M30 20 L88 46 M34 14 L92 38" stroke="#E63900" stroke-width="1.5" stroke-linecap="round"/>' +
        '</svg>';
    }
    // Abstract Bowl & Night Steam
    return '<svg class="cap-svg" viewBox="0 0 120 72" fill="none" aria-hidden="true">' +
      '<path class="draw-path" d="M38 42 A22 18 0 0 0 82 42 Z" stroke="#171412" stroke-width="1.5"/>' +
      '<path class="draw-path" d="M50 32 Q54 22 48 14 M68 32 Q72 22 66 14" stroke="#E63900" stroke-width="1.5" stroke-linecap="round"/>' +
      '</svg>';
  }

  function buildAvatarSvg(seed) {
    var color = seed === 2 ? '#B93A0B' : '#111315';
    return '<svg class="author-avatar" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
      '<rect width="48" height="48" fill="#F4F4F1"/>' +
      '<circle cx="24" cy="18" r="' + (6 + seed) + '" stroke="' + color + '" stroke-width="1.5"/>' +
      '<path d="M10 42 C12 30, 36 30, 38 42" stroke="#FF5A1F" stroke-width="1.5"/>' +
      '</svg>';
  }

  function renderCapabilities() {
    var grid = document.getElementById('capabilities-grid');
    if (!grid || !DATA) return;
    grid.innerHTML = DATA.capabilities.map(function (cap, idx) {
      return '<article class="cap-card" style="transition-delay:' + (idx * 90) + 'ms">' +
        '<span class="mono-label">' + cap.code + '</span>' +
        buildCapabilitySvg(cap.svgType) +
        '<h3 class="cap-title">' + cap.title + '</h3>' +
        '<p class="cap-desc">' + cap.desc + '</p>' +
        '</article>';
    }).join('');

    var cards = Array.prototype.slice.call(grid.querySelectorAll('.cap-card'));
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      cards.forEach(function (c) { io.observe(c); });
    } else {
      cards.forEach(function (c) { c.classList.add('is-visible'); });
    }
  }

  function renderSystems() {
    var container = document.getElementById('systems-cards');
    if (!container || !DATA) return;
    var imgs = [
      'assets/images/download (72).jpg',
      'assets/images/download (73).jpg',
      'assets/images/Donut Pastry Bakery YouTube Thumbnail Design Canva Editable Template Digital Download.jpg'
    ];
    var activeIdx = 1; // Center card active by default

    container.innerHTML = DATA.systems.map(function (sys, sysIdx) {
      return '<article class="system-card" data-sys-idx="' + sysIdx + '">' +
        '<div class="system-thumb-wrap"><img class="system-thumb" src="' + imgs[sysIdx % imgs.length] + '" alt="' + sys.name + '" loading="lazy"></div>' +
        '<div class="system-card-bottom">' +
        '<div>' +
        '<h3 class="system-name">' + sys.name + '</h3>' +
        '<p class="system-brief">' + sys.brief + '</p>' +
        '</div>' +
        '<button type="button" class="system-plus-btn" data-system-id="' + sys.id + '" aria-label="Lihat detail sistem ' + sys.name + '">+</button>' +
        '</div>' +
        '</article>';
    }).join('');

    var cards = Array.prototype.slice.call(container.querySelectorAll('.system-card'));

    function renderCarousel() {
      var leftIdx = (activeIdx - 1 + DATA.systems.length) % DATA.systems.length;
      var rightIdx = (activeIdx + 1) % DATA.systems.length;

      cards.forEach(function (card, idx) {
        var isCenter = idx === activeIdx;
        card.classList.toggle('is-active', isCenter);
        if (idx === leftIdx) card.style.order = '0';
        else if (isCenter) card.style.order = '1';
        else if (idx === rightIdx) card.style.order = '2';
      });
    }

    renderCarousel();

    var modal = document.getElementById('system-modal');
    var modalCode = document.getElementById('modal-code');
    var modalTitle = document.getElementById('modal-title');
    var modalStatus = document.getElementById('modal-status');
    var modalDesc = document.getElementById('modal-desc');
    var modalSpecs = document.getElementById('modal-specs');
    var modalClose = document.getElementById('modal-close');
    var lastTrigger = null;

    function openModal(sys, trigger) {
      lastTrigger = trigger;
      modalCode.textContent = sys.code;
      modalTitle.textContent = sys.name;
      modalStatus.textContent = 'STATUS: ' + sys.status;
      modalDesc.textContent = sys.desc;
      modalSpecs.innerHTML = sys.specs.map(function (s) { return '<li>' + s + '</li>'; }).join('');
      modal.hidden = false;
      modalClose.focus();
    }

    function closeModal() {
      modal.hidden = true;
      if (lastTrigger) lastTrigger.focus();
    }

    container.addEventListener('click', function (e) {
      var btn = e.target.closest('.system-plus-btn');
      if (btn) {
        var id = btn.getAttribute('data-system-id');
        var sys = DATA.systems.find(function (s) { return s.id === id; });
        if (sys) openModal(sys, btn);
        return;
      }
      var card = e.target.closest('.system-card');
      if (card && !card.classList.contains('is-active')) {
        activeIdx = parseInt(card.getAttribute('data-sys-idx'), 10) || 0;
        renderCarousel();
      }
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
    });
  }

  function renderStats() {
    var list = document.getElementById('stats-list');
    if (!list || !DATA) return;
    list.innerHTML = DATA.stats.map(function (st, idx) {
      return '<div class="stat-item">' +
        '<span class="stat-value" data-target="' + st.value + '" id="stat-val-' + idx + '">0</span>' +
        '<span class="stat-label">' + st.label + '</span>' +
        '</div>';
    }).join('');

    var els = Array.prototype.slice.call(list.querySelectorAll('.stat-value'));
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.textContent = el.getAttribute('data-target'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-target'), 10) || 0;
        var start = performance.now();
        var dur = 900;
        function step(now) {
          var p = Math.min(1, (now - start) / dur);
          el.textContent = Math.round(target * p);
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  function initTransmissions() {
    var card = document.getElementById('testimonial-card');
    var counter = document.getElementById('transmission-counter');
    var prevBtn = document.getElementById('prev-transmission');
    var nextBtn = document.getElementById('next-transmission');
    var fill = document.getElementById('testimonial-progress-fill');
    var stage = document.querySelector('.transmissions-stage');
    if (!card || !DATA) return;

    var idx = 0;
    var duration = 10000; // 10 detik
    var startTime = performance.now();
    var paused = false;

    var txImgs = [
      'assets/images/download (72).jpg',
      'assets/images/download (73).jpg',
      'assets/images/Donut Pastry Bakery YouTube Thumbnail Design Canva Editable Template Digital Download.jpg'
    ];

    function renderSlide() {
      var item = DATA.transmissions[idx];
      card.innerHTML = '<div class="testimonial-copy">' +
        '<blockquote class="testimonial-quote">“' + item.quote + '”</blockquote>' +
        '<div class="testimonial-author">' +
        buildAvatarSvg(item.seed) +
        '<div>' +
        '<p class="author-name">' + item.author + '</p>' +
        '<p class="author-role">' + item.role + '</p>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="testimonial-visual"><img src="' + txImgs[idx % txImgs.length] + '" alt="' + item.author + '" loading="lazy"></div>';
      if (counter) counter.textContent = '0' + (idx + 1) + ' / 0' + DATA.transmissions.length;
      if (window.RIZDATHA_VISUALS) {
        window.RIZDATHA_VISUALS.setOscilloscope(item.waveFreq, item.waveAmp);
      }
      startTime = performance.now();
      if (fill) fill.style.width = '0%';
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        idx = (idx - 1 + DATA.transmissions.length) % DATA.transmissions.length;
        renderSlide();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        idx = (idx + 1) % DATA.transmissions.length;
        renderSlide();
      });
    }
    if (stage) {
      stage.addEventListener('pointerenter', function () { paused = true; });
      stage.addEventListener('pointerleave', function () { paused = false; startTime = performance.now(); });
    }

    function tickProgress(now) {
      if (!paused) {
        var elapsed = now - startTime;
        var pct = Math.min(100, (elapsed / duration) * 100);
        if (fill) fill.style.width = pct.toFixed(1) + '%';
        if (elapsed >= duration) {
          idx = (idx + 1) % DATA.transmissions.length;
          renderSlide();
        }
      }
      requestAnimationFrame(tickProgress);
    }

    renderSlide();
    if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      requestAnimationFrame(tickProgress);
    }
  }

  function initNavbarAndForm() {
    var header = document.getElementById('site-header');
    var island = document.getElementById('dynamic-island');
    var toggle = document.getElementById('nav-toggle');
    var mobileMenu = document.getElementById('mobile-menu');
    var lastScrollY = window.scrollY || 0;
    var upDelta = 0;

    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0;
      if (header) {
        if (y > 24) header.classList.add('is-scrolled');
        else header.classList.remove('is-scrolled');

        if (y > lastScrollY && y > 90) {
          upDelta = 0;
          header.classList.add('is-hidden');
          if (island) island.classList.add('is-docked');
        } else if (y < lastScrollY) {
          upDelta += (lastScrollY - y);
          if (upDelta > 40 || y <= 40) {
            header.classList.remove('is-hidden');
            if (island) island.classList.remove('is-docked');
          }
        }
      }
      lastScrollY = y;
    }, { passive: true });

    if (toggle && mobileMenu) {
      toggle.addEventListener('click', function () {
        var expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        mobileMenu.hidden = expanded;
      });
      mobileMenu.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
          toggle.setAttribute('aria-expanded', 'false');
          mobileMenu.hidden = true;
        }
      });
    }

    var patternBtns = Array.prototype.slice.call(document.querySelectorAll('.pattern-btn'));
    var patternModeName = document.getElementById('pattern-mode-name');
    patternBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = parseInt(btn.getAttribute('data-pattern'), 10) || 0;
        var name = btn.getAttribute('data-name') || '';
        patternBtns.forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        if (patternModeName && name) patternModeName.textContent = name;
        if (window.RIZDATHA_VISUALS) window.RIZDATHA_VISUALS.setPattern(p);
      });
    });

    var form = document.getElementById('contact-form');
    var emailInput = document.getElementById('contact-email');
    var feedback = document.getElementById('form-feedback');
    if (form && emailInput && feedback) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var val = emailInput.value.trim();
        var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        if (!valid) {
          feedback.classList.add('is-error');
          feedback.textContent = 'Format email belum valid. Contoh: nama@domain.id';
          emailInput.focus();
          return;
        }
        feedback.classList.remove('is-error');
        // Titik integrasi backend/API: kirim `val` ke endpoint kontak Anda di sini.
        feedback.textContent = 'Format email tervalidasi secara lokal (mode statis, belum terhubung ke server).';
      });
    }

    var footerWordmark = document.getElementById('footer-giant-wordmark');
    if (footerWordmark && 'IntersectionObserver' in window) {
      var fio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) footerWordmark.classList.add('is-revealed');
        });
      }, { threshold: 0.2 });
      fio.observe(footerWordmark);
    }
  }

  function initHud() {
    var hudScroll = document.getElementById('hud-scroll');
    var hudSection = document.getElementById('hud-section');
    var hudPointer = document.getElementById('hud-pointer');
    var hudTime = document.getElementById('hud-time');
    var sections = Array.prototype.slice.call(document.querySelectorAll('[data-section]'));

    function updateScroll() {
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var pct = Math.min(100, Math.round(((window.scrollY || 0) / max) * 100));
      if (hudScroll) hudScroll.textContent = String(pct).padStart(3, '0') + '%';

      var current = '00 ORIGIN';
      for (var i = 0; i < sections.length; i++) {
        var r = sections[i].getBoundingClientRect();
        if (r.top <= window.innerHeight * 0.45) {
          current = sections[i].getAttribute('data-section');
        }
      }
      if (hudSection) hudSection.textContent = current;
    }

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', function (e) {
      if (hudPointer) {
        hudPointer.textContent = String(Math.round(e.clientX)).padStart(4, '0') + ', ' + String(Math.round(e.clientY)).padStart(4, '0');
      }
    }, { passive: true });

    function updateClock() {
      if (!hudTime) return;
      var d = new Date();
      hudTime.textContent = d.toTimeString().slice(0, 8);
    }
    updateClock();
    setInterval(updateClock, 1000);
    updateScroll();
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderCapabilities();
    renderSystems();
    renderStats();
    initTransmissions();
    initStories();
    initCalendar();
    initLabAndDiagnostic();
    initI18n();
    initThemeSwitcher();
    initSmartScrollbar();
    initCommandPalette();
    initMagneticButtons();
    initCopyTelemetry();
    initInteractiveMap();
    initDynamicIsland();
    initTodayMenuScale();
    initMemoriesDeck();
    initReviewPopup();
    initInstagram();
    initNavbarAndForm();
    initHud();
    if (window.RIZDATHA_VISUALS) window.RIZDATHA_VISUALS.init();
    if (window.RIZDATHA_PARALLAX) window.RIZDATHA_PARALLAX.init();
  });

  function initStories() {
    var strip = document.getElementById('stories-strip');
    var viewer = document.getElementById('story-viewer');
    var progressRow = document.getElementById('story-progress-row');
    var tagEl = document.getElementById('story-viewer-tag');
    var titleEl = document.getElementById('story-viewer-title');
    var textEl = document.getElementById('story-text');
    var imgEl = document.getElementById('story-img');
    var canvasEl = document.getElementById('story-canvas');
    var closeBtn = document.getElementById('story-close');
    var prevBtn = document.getElementById('story-prev');
    var nextBtn = document.getElementById('story-next');
    if (!strip || !viewer || !DATA || !DATA.stories) return;

    strip.innerHTML = DATA.stories.map(function (st, idx) {
      var bars = st.slides.map(function () {
        return '<span class="story-tile-bar"></span>';
      }).join('');
      return '<button type="button" class="story-tile" data-story-idx="' + idx + '" role="listitem" aria-label="Buka story ' + st.title + '">' +
        '<span class="story-tile-top">' +
        '<span class="story-ring"><span class="story-core">' + st.label.slice(0, 2) + '</span></span>' +
        '<span class="mono-label story-count">0' + st.slides.length + '</span>' +
        '</span>' +
        '<span class="story-tile-pattern" aria-hidden="true"></span>' +
        '<span class="story-tile-bottom">' +
        '<span class="mono-label">' + st.label + '</span>' +
        '<span class="story-tile-title">' + st.title + '</span>' +
        '</span>' +
        '<span class="story-tile-bars" aria-hidden="true">' + bars + '</span>' +
        '</button>';
    }).join('');

    var activeStory = 0;
    var activeSlide = 0;
    var timer = null;
    var seenMap = {};

    function markSlideSeen(sIdx, slIdx) {
      if (!seenMap[sIdx]) seenMap[sIdx] = {};
      seenMap[sIdx][slIdx] = true;
      var tile = strip.querySelector('[data-story-idx="' + sIdx + '"]');
      if (!tile) return;
      var barEls = tile.querySelectorAll('.story-tile-bar');
      if (barEls[slIdx]) barEls[slIdx].classList.add('is-seen');
      var total = DATA.stories[sIdx].slides.length;
      if (Object.keys(seenMap[sIdx]).length >= total) {
        tile.classList.add('is-seen');
      }
    }

    function renderSlide() {
      var st = DATA.stories[activeStory];
      var sl = st.slides[activeSlide];
      tagEl.textContent = sl.tag;
      titleEl.textContent = st.title;
      textEl.textContent = sl.text;
      if (imgEl && canvasEl && sl.img) {
        var storyCardEl = viewer.querySelector('.story-card');
        imgEl.onload = function () {
          if (!storyCardEl) return;
          var isLand = imgEl.naturalWidth >= imgEl.naturalHeight;
          storyCardEl.classList.toggle('is-landscape', isLand);
          storyCardEl.classList.toggle('is-portrait', !isLand);
        };
        imgEl.src = sl.img;
        imgEl.alt = st.title;
        imgEl.hidden = false;
        canvasEl.hidden = true;
      } else if (imgEl && canvasEl) {
        imgEl.hidden = true;
        canvasEl.hidden = false;
      }
      if (window.RIZDATHA_VISUALS) window.RIZDATHA_VISUALS.setStoryVisual(sl.visual);

      progressRow.innerHTML = st.slides.map(function (_, i) {
        if (i < activeSlide) {
          return '<div class="story-seg"><div class="story-seg-fill" style="width:100%"></div></div>';
        }
        if (i === activeSlide) {
          return '<div class="story-seg"><div class="story-seg-fill is-active"></div></div>';
        }
        return '<div class="story-seg"><div class="story-seg-fill" style="width:0%"></div></div>';
      }).join('');

      clearTimeout(timer);
      markSlideSeen(activeStory, activeSlide);
      timer = setTimeout(nextSlide, 4000);
    }

    viewer.hidden = false;

    function openStory(idx) {
      activeStory = idx;
      activeSlide = 0;
      viewer.classList.add('is-open');
      renderSlide();
      setTimeout(function () { closeBtn.focus(); }, 100);
    }

    function closeStory() {
      clearTimeout(timer);
      viewer.classList.remove('is-open');
    }

    function nextSlide() {
      var st = DATA.stories[activeStory];
      if (activeSlide < st.slides.length - 1) {
        activeSlide++;
        renderSlide();
      } else if (activeStory < DATA.stories.length - 1) {
        openStory(activeStory + 1);
      } else {
        closeStory();
      }
    }

    function prevSlide() {
      if (activeSlide > 0) {
        activeSlide--;
        renderSlide();
      } else if (activeStory > 0) {
        openStory(activeStory - 1);
      }
    }

    strip.addEventListener('click', function (e) {
      var btn = e.target.closest('.story-tile');
      if (btn) openStory(parseInt(btn.getAttribute('data-story-idx'), 10) || 0);
    });
    if (closeBtn) closeBtn.addEventListener('click', closeStory);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    viewer.addEventListener('click', function (e) {
      if (e.target === viewer) closeStory();
    });
    document.addEventListener('keydown', function (e) {
      if (!viewer.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeStory();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    });
  }

  function initCalendar() {
    var grid = document.getElementById('calendar-grid');
    var monthLabel = document.getElementById('cal-month-label');
    var prevBtn = document.getElementById('cal-prev');
    var nextBtn = document.getElementById('cal-next');
    var dateTitle = document.getElementById('slots-date-title');
    var statusBadge = document.getElementById('cal-status-badge');
    var eventTag = document.getElementById('cal-event-tag');
    var eventTitle = document.getElementById('cal-event-title');
    var eventDesc = document.getElementById('cal-event-desc');
    if (!grid || !DATA || !DATA.calendarEvents) return;

    var months = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];
    var now = new Date();
    var todayYear = now.getFullYear();
    var todayMonth = now.getMonth();
    var todayDate = now.getDate();
    var viewYear = todayYear;
    var viewMonth = todayMonth;
    var selectedDay = todayDate;

    function renderDayInfo(day) {
      if (!day) {
        dateTitle.textContent = months[viewMonth] + ' ' + viewYear;
        if (statusBadge) {
          statusBadge.classList.remove('is-closed');
          statusBadge.textContent = 'PILIH TANGGAL';
        }
        eventTag.textContent = 'INFO';
        eventTitle.textContent = 'Pilih Tanggal';
        eventDesc.textContent = 'Klik salah satu tanggal pada kalender untuk melihat status buka/tutup dan event spesial.';
        return;
      }
      dateTitle.textContent = day + ' ' + months[viewMonth] + ' ' + viewYear;
      var isClosed = DATA.calendarEvents.closedDays.indexOf(day) !== -1;
      var ev = DATA.calendarEvents.events[day];

      if (statusBadge) {
        var isTodaySelected = (viewYear === todayYear && viewMonth === todayMonth && day === todayDate);
        var selTime = new Date(viewYear, viewMonth, day).getTime();
        var todayMidnight = new Date(todayYear, todayMonth, todayDate).getTime();
        var minsNow = now.getHours() * 60 + now.getMinutes();

        if (isClosed) {
          statusBadge.classList.add('is-closed');
          statusBadge.textContent = 'TUTUP • LIBUR OPERASIONAL';
        } else if (isTodaySelected) {
          if (minsNow < 5 * 60 + 20) {
            statusBadge.classList.add('is-closed');
            statusBadge.textContent = 'BELUM DIBUKA • BUKA 05.20 WIB';
          } else if (minsNow < 9 * 60) {
            statusBadge.classList.remove('is-closed');
            statusBadge.textContent = 'SEDANG BUKA • 05.20–09.00 WIB';
          } else {
            statusBadge.classList.add('is-closed');
            statusBadge.textContent = 'SUDAH TUTUP • BUKA BESOK 05.20';
          }
        } else if (selTime < todayMidnight) {
          statusBadge.classList.add('is-closed');
          statusBadge.textContent = 'SUDAH LEWAT • 05.20–09.00 WIB';
        } else {
          statusBadge.classList.remove('is-closed');
          statusBadge.textContent = 'JADWAL BUKA • 05.20–09.00 WIB';
        }
      }
      if (ev) {
        eventTag.textContent = ev.tag;
        eventTitle.textContent = ev.title;
        eventDesc.textContent = ev.desc;
      } else if (isClosed) {
        eventTag.textContent = 'LIBUR';
        eventTitle.textContent = 'Kedai Tutup Sementara';
        eventDesc.textContent = 'Istirahat operasional rutin. Buka kembali esok pagi pukul 05.20 WIB.';
      } else {
        eventTag.textContent = 'REGULER';
        eventTitle.textContent = 'Menu Harian Kedai';
        eventDesc.textContent = 'Seluruh menu utama tersedia dimasak dadakan dengan bumbu ulek segar.';
      }
    }

    function renderCalendar() {
      monthLabel.textContent = months[viewMonth] + ' ' + viewYear;
      var firstDay = new Date(viewYear, viewMonth, 1).getDay();
      var daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      var html = '';
      for (var i = 0; i < firstDay; i++) {
        html += '<div class="cal-day is-empty" aria-hidden="true"></div>';
      }
      for (var d = 1; d <= daysInMonth; d++) {
        var isClosed = DATA.calendarEvents.closedDays.indexOf(d) !== -1;
        var hasEvent = Boolean(DATA.calendarEvents.events[d]);
        var avail = !isClosed ? ' is-available' : ' is-closed';
        var evCls = hasEvent ? ' is-event' : '';
        var sel = (d === selectedDay) ? ' is-selected' : '';
        var isToday = (viewYear === todayYear && viewMonth === todayMonth && d === todayDate) ? ' is-today' : '';
        html += '<button type="button" class="cal-day' + avail + evCls + sel + isToday + '" data-day="' + d + '"><span class="cal-num">' + d + '</span></button>';
      }
      grid.innerHTML = html;
      renderDayInfo(selectedDay);
    }

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('.cal-day[data-day]');
      if (!btn) return;
      selectedDay = parseInt(btn.getAttribute('data-day'), 10);
      renderCalendar();
    });

    if (prevBtn) prevBtn.addEventListener('click', function () {
      viewMonth--;
      if (viewMonth < 0) { viewMonth = 11; viewYear--; }
      selectedDay = (viewYear === todayYear && viewMonth === todayMonth) ? todayDate : null;
      renderCalendar();
    });
    if (nextBtn) nextBtn.addEventListener('click', function () {
      viewMonth++;
      if (viewMonth > 11) { viewMonth = 0; viewYear++; }
      selectedDay = (viewYear === todayYear && viewMonth === todayMonth) ? todayDate : null;
      renderCalendar();
    });
    renderCalendar();
  }

  function initLabAndDiagnostic() {
    var freq = document.getElementById('lab-freq');
    var amp = document.getElementById('lab-amp');
    var dens = document.getElementById('lab-dens');
    var freqVal = document.getElementById('lab-freq-val');
    var ampVal = document.getElementById('lab-amp-val');
    var densVal = document.getElementById('lab-dens-val');

    function syncLab() {
      if (!freq || !amp || !dens) return;
      var f = parseFloat(freq.value);
      var a = parseFloat(amp.value);
      var d = parseInt(dens.value, 10);
      freqVal.textContent = f.toFixed(1);
      ampVal.textContent = a.toFixed(1);
      densVal.textContent = String(d);
      if (window.RIZDATHA_VISUALS) window.RIZDATHA_VISUALS.setLabParams(f, a, d);
    }
    if (freq) freq.addEventListener('input', syncLab);
    if (amp) amp.addEventListener('input', syncLab);
    if (dens) dens.addEventListener('input', syncLab);

    var qContainer = document.getElementById('diagnostic-questions');
    var recEl = document.getElementById('diagnostic-rec');
    var recDescEl = document.getElementById('diagnostic-rec-desc');
    if (!qContainer || !DATA || !DATA.diagnosticQuestions) return;

    var answers = {};
    qContainer.innerHTML = DATA.diagnosticQuestions.map(function (q) {
      return '<div><span class="diag-q-label">' + q.question + '</span><div class="diag-options">' +
        q.options.map(function (opt) {
          return '<button type="button" class="diag-opt-btn" data-qid="' + q.id + '" data-rec="' + opt.rec + '">' + opt.label + '</button>';
        }).join('') +
        '</div></div>';
    }).join('');

    qContainer.addEventListener('click', function (e) {
      var btn = e.target.closest('.diag-opt-btn');
      if (!btn) return;
      var qid = btn.getAttribute('data-qid');
      var rec = btn.getAttribute('data-rec');
      answers[qid] = rec;
      Array.prototype.slice.call(qContainer.querySelectorAll('[data-qid="' + qid + '"]')).forEach(function (b) {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');

      var counts = { atlas: 0, pulse: 0, lattice: 0 };
      Object.keys(answers).forEach(function (k) { counts[answers[k]]++; });
      var best = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; })[0];
      var sys = DATA.systems.find(function (s) { return s.id === best; });
      if (sys) {
        recEl.textContent = sys.name + ' (' + sys.code + ')';
        recDescEl.textContent = sys.brief;
      }
    });
  }

  function initI18n() {
    var switcher = document.getElementById('lang-switcher');
    var trigger = document.getElementById('lang-trigger');
    var currentEl = document.getElementById('lang-current');
    var popover = document.getElementById('lang-popover');
    var dict = window.RIZDATHA_I18N;
    if (!switcher || !trigger || !popover || !dict) return;

    var opts = Array.prototype.slice.call(popover.querySelectorAll('.lang-opt'));

    function applyLang(lang) {
      var t = dict[lang] || dict.id;
      document.documentElement.lang = lang;
      if (currentEl) currentEl.textContent = lang.toUpperCase();
      opts.forEach(function (o) {
        var active = o.getAttribute('data-lang') === lang;
        o.classList.toggle('is-active', active);
        o.setAttribute('aria-selected', String(active));
      });
      Array.prototype.slice.call(document.querySelectorAll('[data-i18n]')).forEach(function (el) {
        var key = el.getAttribute('data-i18n');
        if (t[key]) el.textContent = t[key];
      });
      try { localStorage.setItem('rizdatha_lang', lang); } catch (e) { }
    }

    function setOpen(open) {
      popover.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
    }

    var saved = 'id';
    try { saved = localStorage.getItem('rizdatha_lang') || 'id'; } catch (e) { }
    if (dict[saved]) applyLang(saved);

    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(popover.hidden);
    });

    popover.addEventListener('click', function (e) {
      var btn = e.target.closest('.lang-opt');
      if (!btn) return;
      applyLang(btn.getAttribute('data-lang'));
      setOpen(false);
      trigger.focus();
    });

    document.addEventListener('click', function (e) {
      if (!switcher.contains(e.target)) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !popover.hidden) {
        setOpen(false);
        trigger.focus();
      }
    });
  }

  function initThemeSwitcher() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    var root = document.documentElement;

    function setTheme(next) {
      if (next === 'obsidian') root.setAttribute('data-theme', 'obsidian');
      else root.removeAttribute('data-theme');
      try { localStorage.setItem('rizdatha_theme', next); } catch (e) { }
    }

    try {
      var saved = localStorage.getItem('rizdatha_theme');
      if (saved === 'obsidian') setTheme('obsidian');
    } catch (e) { }

    btn.addEventListener('click', function () {
      var isObsidian = root.getAttribute('data-theme') === 'obsidian';
      var next = isObsidian ? 'limestone' : 'obsidian';
      var rect = btn.getBoundingClientRect();
      var x = rect.left + rect.width / 2;
      var y = rect.top + rect.height / 2;
      var rMax = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

      var halo = document.createElement('span');
      halo.className = 'theme-wave-halo';
      halo.style.left = x + 'px';
      halo.style.top = y + 'px';
      document.body.appendChild(halo);
      setTimeout(function () { halo.remove(); }, 850);

      if (!document.startViewTransition || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        setTheme(next);
        return;
      }

      var transition = document.startViewTransition(function () {
        setTheme(next);
      });

      transition.ready.then(function () {
        document.documentElement.animate(
          {
            clipPath: [
              'circle(0px at ' + x + 'px ' + y + 'px)',
              'circle(' + rMax + 'px at ' + x + 'px ' + y + 'px)'
            ]
          },
          {
            duration: 820,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      });
    });
  }

  function initSmartScrollbar() {
    var rail = document.getElementById('signal-rail');
    var thumb = document.getElementById('signal-thumb');
    var tooltip = document.getElementById('signal-tooltip');
    if (!rail || !thumb || !tooltip) return;

    var dragging = false;
    var lastY = window.scrollY || 0;
    var velTimer = null;

    function syncThumb() {
      var curY = window.scrollY || 0;
      var vel = Math.min(28, Math.abs(curY - lastY) * 0.35);
      lastY = curY;
      thumb.style.height = (36 + vel).toFixed(1) + 'px';
      clearTimeout(velTimer);
      velTimer = setTimeout(function () { thumb.style.height = '36px'; }, 120);

      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var pct = Math.max(0, Math.min(1, curY / maxScroll));
      var trackH = rail.clientHeight - thumb.clientHeight;
      var y = pct * trackH;
      thumb.style.transform = 'translate(-50%, ' + y.toFixed(1) + 'px)';
      tooltip.style.top = (y + thumb.clientHeight / 2).toFixed(1) + 'px';
      tooltip.textContent = String(Math.round(pct * 100)).padStart(2, '0') + '%';
    }

    function scrubTo(clientY) {
      var rect = rail.getBoundingClientRect();
      var pct = Math.max(0, Math.min(1, (clientY - rect.top) / Math.max(1, rect.height)));
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({ top: pct * maxScroll, behavior: 'auto' });
    }

    window.addEventListener('scroll', syncThumb, { passive: true });
    window.addEventListener('resize', syncThumb, { passive: true });

    rail.addEventListener('pointerdown', function (e) {
      dragging = true;
      rail.classList.add('is-dragging');
      rail.setPointerCapture(e.pointerId);
      scrubTo(e.clientY);
    });

    rail.addEventListener('pointermove', function (e) {
      if (dragging) scrubTo(e.clientY);
    });

    rail.addEventListener('pointerup', function (e) {
      dragging = false;
      rail.classList.remove('is-dragging');
      if (rail.hasPointerCapture(e.pointerId)) rail.releasePointerCapture(e.pointerId);
    });

    syncThumb();
  }

  function showToast(msg) {
    var toast = document.getElementById('toast-banner');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toast.hidden = true; }, 2200);
  }

  function initCommandPalette() {
    var modal = document.getElementById('cmd-palette');
    var input = document.getElementById('cmd-input');
    var list = document.getElementById('cmd-list');
    if (!modal || !input || !list) return;

    var commands = [
      { label: '00 // BERANDA (Kedai Rizdatha)', tag: 'SECTION', action: function () { location.hash = '#origin'; } },
      { label: '02 // MENU ANDALAN', tag: 'SECTION', action: function () { location.hash = '#systems'; } },
      { label: '03 // CATATAN DAPUR', tag: 'SECTION', action: function () { location.hash = '#field-notes'; } },
      { label: '07 // KILAS DAPUR (Stories)', tag: 'SECTION', action: function () { location.hash = '#stories'; } },
      { label: '08 // JADWAL & RESERVASI', tag: 'SECTION', action: function () { location.hash = '#calendar'; } },
      { label: '09 // RACIK LEVEL PEDAS', tag: 'SECTION', action: function () { location.hash = '#signal-lab'; } },
      { label: 'Ganti Tema (Limestone / Obsidian)', tag: 'THEME', action: function () { var b = document.getElementById('theme-toggle'); if (b) b.click(); } }
    ];

    function renderList(q) {
      var term = (q || '').toLowerCase();
      var filtered = commands.filter(function (c) {
        return c.label.toLowerCase().indexOf(term) !== -1 || c.tag.toLowerCase().indexOf(term) !== -1;
      });
      list.innerHTML = filtered.map(function (c, i) {
        return '<button type="button" class="cmd-item" data-cmd-idx="' + commands.indexOf(c) + '" role="option">' +
          '<span>' + c.label + '</span><span class="mono-label">' + c.tag + '</span></button>';
      }).join('');
    }

    function openCmd() {
      modal.hidden = false;
      input.value = '';
      renderList('');
      input.focus();
    }

    function closeCmd() {
      modal.hidden = true;
    }

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.hidden) openCmd();
        else closeCmd();
      } else if (e.key === 'Escape' && !modal.hidden) {
        closeCmd();
      }
    });

    input.addEventListener('input', function () { renderList(input.value); });
    list.addEventListener('click', function (e) {
      var btn = e.target.closest('.cmd-item');
      if (!btn) return;
      var cmd = commands[parseInt(btn.getAttribute('data-cmd-idx'), 10)];
      closeCmd();
      if (cmd) cmd.action();
    });
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeCmd();
    });
  }

  function initMagneticButtons() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    document.addEventListener('pointermove', function (e) {
      var target = e.target.closest('.btn, .slot-btn, .diag-opt-btn');
      if (!target) return;
      var r = target.getBoundingClientRect();
      target.style.setProperty('--mx', (e.clientX - r.left).toFixed(1) + 'px');
      target.style.setProperty('--my', (e.clientY - r.top).toFixed(1) + 'px');
    }, { passive: true });

    if (window.innerWidth < 1024) return;
    var btns = Array.prototype.slice.call(document.querySelectorAll('.btn-primary, .btn-signal, .system-plus-btn'));
    btns.forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = ((e.clientX - r.left) / r.width - 0.5) * 10;
        var dy = ((e.clientY - r.top) / r.height - 0.5) * 10;
        btn.style.transform = 'translate(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px)';
      });
      btn.addEventListener('pointerleave', function () {
        btn.style.transform = '';
      });
    });
  }

  function initCopyTelemetry() {
    document.addEventListener('click', function (e) {
      var target = e.target.closest('.hero-coord, .system-card-top .mono-label');
      if (!target) return;
      var text = target.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast('DISALIN: ' + text);
        });
      } else {
        showToast('KODE: ' + text);
      }
    });
  }

  function initInteractiveMap() {
    var stage = document.getElementById('map-stage');
    var landmarksEl = document.getElementById('map-landmarks');
    var etaEl = document.getElementById('map-eta');
    if (!stage) return;

    var routes = {
      mrt: 'Bundaran Beringin • 1 Menit Jalan Kaki (80m)',
      halte: 'Jl. Beringin Raya • 2 Menit Jalan Kaki (150m)',
      parkir: 'Area Parkir • < 1 Menit (50m)'
    };

    if (landmarksEl) {
      landmarksEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-node]');
        if (!btn) return;
        var key = btn.getAttribute('data-node');
        Array.prototype.slice.call(landmarksEl.querySelectorAll('[data-node]')).forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        if (etaEl && routes[key]) etaEl.textContent = routes[key];
      });
    }

    stage.addEventListener('click', function (e) {
      var fbtn = e.target.closest('[data-map-filter]');
      if (!fbtn) return;
      var mode = fbtn.getAttribute('data-map-filter');
      Array.prototype.slice.call(stage.querySelectorAll('[data-map-filter]')).forEach(function (b) {
        b.classList.toggle('is-active', b === fbtn);
      });
      stage.classList.toggle('is-arch', mode === 'mono');
    });
  }

  function initDynamicIsland() {
    var island = document.getElementById('dynamic-island');
    var pill = document.getElementById('island-pill');
    var dot = document.getElementById('island-dot');
    var statusEl = document.getElementById('island-status');
    var hhEl = document.getElementById('island-hh');
    var mmEl = document.getElementById('island-mm');
    var drawer = document.getElementById('island-drawer');
    var noteEl = document.getElementById('island-note');
    if (!island || !pill || !drawer) return;

    function updateIsland() {
      var now = new Date();
      var hh = now.getHours();
      var mm = now.getMinutes();
      var mins = hh * 60 + mm;
      var isOpen = mins >= (5 * 60 + 20) && mins < (9 * 60);

      if (hhEl) hhEl.textContent = String(hh).padStart(2, '0');
      if (mmEl) mmEl.textContent = String(mm).padStart(2, '0');

      dot.classList.toggle('is-open', isOpen);
      statusEl.classList.toggle('is-open', isOpen);
      if (isOpen) {
        statusEl.textContent = 'Open';
        noteEl.textContent = 'Kompor menyala • Buka pagi 05.20–09.00 WIB.';
      } else {
        statusEl.textContent = 'Closed';
        noteEl.textContent = 'Buka kembali pagi pukul 05.20 WIB.';
      }
    }

    function setExpanded(open) {
      drawer.hidden = !open;
      pill.setAttribute('aria-expanded', String(open));
    }

    pill.addEventListener('click', function (e) {
      e.stopPropagation();
      setExpanded(drawer.hidden);
    });

    drawer.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setExpanded(false);
    });

    document.addEventListener('click', function (e) {
      if (!island.contains(e.target)) setExpanded(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) setExpanded(false);
    });

    updateIsland();
    setInterval(updateIsland, 30000);
  }

  function initTodayMenuScale() {
    var marquee = document.querySelector('.menu-marquee');
    if (!marquee) return;
    var cards = Array.prototype.slice.call(marquee.querySelectorAll('.today-card'));
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !cards.length) return;

    var inView = true;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
      }, { threshold: 0.01 });
      io.observe(marquee);
    }

    function updateScale() {
      if (inView) {
        var mRect = marquee.getBoundingClientRect();
        var center = mRect.left + mRect.width / 2;
        var half = Math.max(1, mRect.width / 2);

        for (var i = 0; i < cards.length; i++) {
          var c = cards[i];
          var r = c.getBoundingClientRect();
          var cardCenter = r.left + r.width / 2;
          var dist = Math.min(1, Math.abs(cardCenter - center) / half);
          var scale = 1 - Math.pow(dist, 1.4) * 0.45;
          var opacity = Math.max(0.15, 1 - Math.pow(dist, 1.3) * 0.85);
          c.style.transform = 'scale(' + scale.toFixed(3) + ')';
          c.style.opacity = opacity.toFixed(3);
        }
      }
      requestAnimationFrame(updateScale);
    }

    requestAnimationFrame(updateScale);
  }

  function initMemoriesDeck() {
    var deck = document.getElementById('memories-deck');
    var yearsEl = document.getElementById('memories-years');
    var quoteEl = document.getElementById('memories-quote');
    if (!deck) return;

    var cards = Array.prototype.slice.call(deck.querySelectorAll('.memory-card'));
    var quotes = {
      '2021': 'Bermula dari gerobak sederhana dan resep keluarga, Kedai Rizdatha menyalakan kompor setiap senja untuk menyajikan makanan hangat bagi pekerja malam dan mahasiswa.',
      '2023': 'Meja kayu terbuka di tepi jalan mulai ramai oleh obrolan larut malam, ditemani kepulan asap wajan dan kopi robusta giling kasar.',
      '2026': 'Kini hadir di Tambakaji dengan 14 menu andalan yang tetap dimasak dadakan menggunakan bumbu ulek segar setiap hari.'
    };
    var order = [0, 1, 2];

    function syncDeck() {
      var classes = ['is-front', 'is-mid', 'is-back'];
      cards.forEach(function (c, i) {
        c.classList.remove('is-front', 'is-mid', 'is-back');
        var pos = order.indexOf(i);
        c.classList.add(classes[pos]);
      });
      var frontYear = cards[order[0]].getAttribute('data-year');
      if (quoteEl && quotes[frontYear]) quoteEl.textContent = quotes[frontYear];
      if (yearsEl) {
        Array.prototype.slice.call(yearsEl.querySelectorAll('[data-year]')).forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-year') === frontYear);
        });
      }
    }

    deck.addEventListener('click', function () {
      order.push(order.shift());
      syncDeck();
    });

    if (yearsEl) {
      yearsEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-year]');
        if (!btn) return;
        var targetYear = btn.getAttribute('data-year');
        var targetIdx = cards.findIndex(function (c) { return c.getAttribute('data-year') === targetYear; });
        if (targetIdx !== -1) {
          while (order[0] !== targetIdx) order.push(order.shift());
          syncDeck();
        }
      });
    }
  }

  function initReviewPopup() {
    var widget = document.getElementById('review-widget');
    var fab = document.getElementById('review-fab');
    var popup = document.getElementById('review-popup');
    var closeBtn = document.getElementById('review-close');
    var starsWrap = document.getElementById('review-stars');
    var moodEl = document.getElementById('review-mood');
    var form = document.getElementById('review-form');
    var nameInput = document.getElementById('review-name');
    var textInput = document.getElementById('review-text');
    var photoInput = document.getElementById('review-photo');
    var photoPreview = document.getElementById('review-photo-preview');
    var uploadText = document.getElementById('review-upload-text');
    if (!widget || !fab || !popup || !form) return;

    var rating = 5;
    var photoUrl = '';
    var moods = ['KURANG', 'BIASA', 'CUKUP', 'MANTAP', 'LUAR BIASA'];
    var starBtns = Array.prototype.slice.call(starsWrap.querySelectorAll('.star-btn'));

    popup.hidden = false;
    function setOpen(open) {
      popup.classList.toggle('is-open', open);
      fab.setAttribute('aria-expanded', String(open));
      if (open && nameInput) setTimeout(function () { nameInput.focus(); }, 120);
    }

    fab.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!popup.classList.contains('is-open'));
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('click', function (e) {
      if (!widget.contains(e.target)) setOpen(false);
    });

    starsWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('.star-btn');
      if (!btn) return;
      rating = parseInt(btn.getAttribute('data-star'), 10) || 5;
      starBtns.forEach(function (b, i) {
        b.classList.toggle('is-active', i < rating);
      });
      if (moodEl) moodEl.textContent = moods[rating - 1] || 'LUAR BIASA';
    });

    if (photoInput && photoPreview) {
      photoInput.addEventListener('change', function () {
        var file = photoInput.files && photoInput.files[0];
        if (!file) return;
        photoUrl = URL.createObjectURL(file);
        photoPreview.src = photoUrl;
        photoPreview.hidden = false;
        if (uploadText) uploadText.textContent = 'Ganti Foto';
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = nameInput.value.trim();
      var text = textInput.value.trim();
      if (!name || !text) return;

      if (DATA && DATA.transmissions) {
        DATA.transmissions.unshift({
          id: 'tx-user-' + Date.now(),
          quote: text,
          author: name,
          role: 'Ulasan Pengunjung • ★ ' + rating + '/5',
          waveFreq: 2.5,
          waveAmp: 0.7,
          seed: 1
        });
      }
      form.reset();
      if (photoPreview) { photoPreview.hidden = true; photoPreview.src = ''; }
      if (uploadText) uploadText.textContent = '+ Tambah Foto (Opsional)';
      photoUrl = '';
      setOpen(false);
      showToast('TERIMA KASIH! ULASAN DITAMBAHKAN.');
    });
  }

  function initInstagram() {
    var grid = document.getElementById('ig-grid');
    if (!grid) return;

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('.ig-like-btn');
      if (!btn) return;
      var liked = btn.classList.toggle('is-liked');
      btn.setAttribute('aria-pressed', String(liked));
      var countEl = btn.querySelector('span');
      if (countEl) {
        var n = parseInt(countEl.textContent, 10) || 0;
        countEl.textContent = String(liked ? n + 1 : n - 1);
      }
    });
  }
})();
