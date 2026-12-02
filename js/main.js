(function () {
  var DATA = window.RIZDATHA_DATA;

  function buildCapabilitySvg(type) {
    if (type === 'radar') {
      return '<svg class="cap-svg" viewBox="0 0 120 72" fill="none" aria-hidden="true">' +
        '<circle cx="60" cy="36" r="28" stroke="#DADBD6" stroke-width="1"/>' +
        '<circle cx="60" cy="36" r="18" stroke="#DADBD6" stroke-width="1"/>' +
        '<circle cx="60" cy="36" r="8" stroke="#FF5A1F" stroke-width="1.5"/>' +
        '<path class="draw-path" d="M60 36 L84 20" stroke="#111315" stroke-width="1.5"/>' +
        '</svg>';
    }
    if (type === 'bars') {
      return '<svg class="cap-svg" viewBox="0 0 120 72" fill="none" aria-hidden="true">' +
        '<path class="draw-path" d="M16 58 V38 M34 58 V22 M52 58 V30 M70 58 V14 M88 58 V26 M106 58 V42" stroke="#111315" stroke-width="4"/>' +
        '<line x1="10" y1="58" x2="112" y2="58" stroke="#FF5A1F" stroke-width="1.5"/>' +
        '</svg>';
    }
    if (type === 'nodes') {
      return '<svg class="cap-svg" viewBox="0 0 120 72" fill="none" aria-hidden="true">' +
        '<path class="draw-path" d="M20 50 L48 22 L78 44 L102 18" stroke="#111315" stroke-width="1.5"/>' +
        '<circle cx="20" cy="50" r="4" fill="#111315"/>' +
        '<circle cx="48" cy="22" r="4" fill="#FF5A1F"/>' +
        '<circle cx="78" cy="44" r="4" fill="#111315"/>' +
        '<circle cx="102" cy="18" r="4" fill="#111315"/>' +
        '</svg>';
    }
    return '<svg class="cap-svg" viewBox="0 0 120 72" fill="none" aria-hidden="true">' +
      '<path class="draw-path" d="M8 36 Q26 10 44 36 T80 36 T112 36" stroke="#FF5A1F" stroke-width="2" fill="none"/>' +
      '<line x1="8" y1="36" x2="112" y2="36" stroke="#DADBD6" stroke-width="1"/>' +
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
    container.innerHTML = DATA.systems.map(function (sys) {
      return '<article class="system-card">' +
        '<div class="system-card-top">' +
          '<span class="mono-label">' + sys.code + '</span>' +
          '<span class="system-status">' + sys.status + '</span>' +
        '</div>' +
        '<canvas class="system-canvas" data-visual="' + sys.visualType + '" aria-hidden="true"></canvas>' +
        '<div class="system-card-bottom">' +
          '<div>' +
            '<h3 class="system-name">' + sys.name + '</h3>' +
            '<p class="system-brief">' + sys.brief + '</p>' +
          '</div>' +
          '<button type="button" class="system-plus-btn" data-system-id="' + sys.id + '" aria-label="Lihat detail sistem ' + sys.name + '">+</button>' +
        '</div>' +
      '</article>';
    }).join('');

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
      if (!btn) return;
      var id = btn.getAttribute('data-system-id');
      var sys = DATA.systems.find(function (s) { return s.id === id; });
      if (sys) openModal(sys, btn);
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
    if (!card || !DATA) return;

    var idx = 0;
    function renderSlide() {
      var item = DATA.transmissions[idx];
      card.innerHTML = '<blockquote class="testimonial-quote">“' + item.quote + '”</blockquote>' +
        '<div class="testimonial-author">' +
          buildAvatarSvg(item.seed) +
          '<div>' +
            '<p class="author-name">' + item.author + '</p>' +
            '<p class="author-role">' + item.role + '</p>' +
          '</div>' +
        '</div>';
      if (counter) counter.textContent = '0' + (idx + 1) + ' / 0' + DATA.transmissions.length;
      if (window.RIZDATHA_VISUALS) {
        window.RIZDATHA_VISUALS.setOscilloscope(item.waveFreq, item.waveAmp);
      }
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
    renderSlide();
  }

  function initNavbarAndForm() {
    var header = document.getElementById('site-header');
    var toggle = document.getElementById('nav-toggle');
    var mobileMenu = document.getElementById('mobile-menu');

    window.addEventListener('scroll', function () {
      if (!header) return;
      if ((window.scrollY || 0) > 24) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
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
    patternBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = parseInt(btn.getAttribute('data-pattern'), 10) || 0;
        patternBtns.forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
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
    var closeBtn = document.getElementById('story-close');
    var prevBtn = document.getElementById('story-prev');
    var nextBtn = document.getElementById('story-next');
    if (!strip || !viewer || !DATA || !DATA.stories) return;

    strip.innerHTML = DATA.stories.map(function (st, idx) {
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
      '</button>';
    }).join('');

    var activeStory = 0;
    var activeSlide = 0;
    var timer = null;

    function renderSlide() {
      var st = DATA.stories[activeStory];
      var sl = st.slides[activeSlide];
      tagEl.textContent = sl.tag;
      titleEl.textContent = st.title;
      textEl.textContent = sl.text;
      if (window.RIZDATHA_VISUALS) window.RIZDATHA_VISUALS.setStoryVisual(sl.visual);

      progressRow.innerHTML = st.slides.map(function (_, i) {
        var w = i < activeSlide ? '100%' : (i === activeSlide ? '100%' : '0%');
        var op = i <= activeSlide ? '1' : '0.2';
        return '<div class="story-seg"><div class="story-seg-fill" style="width:' + w + ';opacity:' + op + '"></div></div>';
      }).join('');

      clearTimeout(timer);
      timer = setTimeout(nextSlide, 4000);
    }

    function openStory(idx) {
      activeStory = idx;
      activeSlide = 0;
      var btn = strip.querySelector('[data-story-idx="' + idx + '"]');
      if (btn) btn.classList.add('is-seen');
      viewer.hidden = false;
      renderSlide();
      closeBtn.focus();
    }

    function closeStory() {
      clearTimeout(timer);
      viewer.hidden = true;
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
      if (viewer.hidden) return;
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
    var slotsList = document.getElementById('slots-list');
    var slotsNote = document.getElementById('slots-note');
    if (!grid || !DATA || !DATA.calendarSlots) return;

    var months = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];
    var now = new Date();
    var todayYear = now.getFullYear();
    var todayMonth = now.getMonth();
    var todayDate = now.getDate();
    var viewYear = todayYear;
    var viewMonth = todayMonth;
    var selectedDay = todayDate;

    function renderSlots(day) {
      dateTitle.textContent = day + ' ' + months[viewMonth] + ' ' + viewYear;
      var slots = (day % 2 === 0) ? DATA.calendarSlots.defaultSlots : DATA.calendarSlots.altSlots;
      slotsList.innerHTML = slots.map(function (s) {
        var disabled = s.status !== 'Tersedia' ? ' disabled' : '';
        return '<button type="button" class="slot-btn" data-time="' + s.time + '"' + disabled + '>' +
          '<span><strong>' + s.time + '</strong> — ' + s.topic + '</span>' +
          '<span class="mono-label">' + s.status + '</span>' +
        '</button>';
      }).join('');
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
        var avail = (d % 3 !== 0) ? ' is-available' : '';
        var sel = (d === selectedDay) ? ' is-selected' : '';
        var isToday = (viewYear === todayYear && viewMonth === todayMonth && d === todayDate) ? ' is-today' : '';
        html += '<button type="button" class="cal-day' + avail + sel + isToday + '" data-day="' + d + '">' + d + '</button>';
      }
      grid.innerHTML = html;
      renderSlots(selectedDay);
    }

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('.cal-day[data-day]');
      if (!btn) return;
      selectedDay = parseInt(btn.getAttribute('data-day'), 10);
      renderCalendar();
    });

    slotsList.addEventListener('click', function (e) {
      var btn = e.target.closest('.slot-btn');
      if (!btn || btn.disabled) return;
      Array.prototype.slice.call(slotsList.querySelectorAll('.slot-btn')).forEach(function (b) { b.classList.remove('is-selected'); });
      btn.classList.add('is-selected');
      slotsNote.textContent = 'Slot ' + btn.getAttribute('data-time') + ' dipilih (simulasi lokal, belum terhubung ke server).';
    });

    if (prevBtn) prevBtn.addEventListener('click', function () {
      viewMonth--;
      if (viewMonth < 0) { viewMonth = 11; viewYear--; }
      selectedDay = 1;
      renderCalendar();
    });
    if (nextBtn) nextBtn.addEventListener('click', function () {
      viewMonth++;
      if (viewMonth > 11) { viewMonth = 0; viewYear++; }
      selectedDay = 1;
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
      try { localStorage.setItem('rizdatha_lang', lang); } catch (e) {}
    }

    function setOpen(open) {
      popover.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
    }

    var saved = 'id';
    try { saved = localStorage.getItem('rizdatha_lang') || 'id'; } catch (e) {}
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
      try { localStorage.setItem('rizdatha_theme', next); } catch (e) {}
    }

    try {
      var saved = localStorage.getItem('rizdatha_theme');
      if (saved === 'obsidian') setTheme('obsidian');
    } catch (e) {}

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
    var canvas = document.getElementById('map-canvas');
    var landmarksEl = document.getElementById('map-landmarks');
    var etaEl = document.getElementById('map-eta');
    var zoomIn = document.getElementById('map-zoom-in');
    var zoomOut = document.getElementById('map-zoom-out');
    var resetBtn = document.getElementById('map-reset');
    if (!canvas) return;

    var nodes = {
      mrt: { x: -130, y: -85, label: 'MRT', eta: '5 Menit Jalan Kaki • 400m' },
      halte: { x: 145, y: -60, label: 'HALTE', eta: '3 Menit Jalan Kaki • 250m' },
      parkir: { x: -75, y: 105, label: 'PARKIR', eta: '2 Menit Jalan Kaki • 120m' }
    };

    var activeNode = 'mrt';
    var zoom = 1;
    var panX = 0;
    var panY = 0;
    var dragging = false;
    var lastX = 0;
    var lastY = 0;
    var dashOffset = 0;

    function drawMap() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var rect = canvas.getBoundingClientRect();
      var w = Math.max(1, Math.floor(rect.width * dpr));
      var h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      var ctx = canvas.getContext('2d');
      var styles = getComputedStyle(document.documentElement);
      var paper = styles.getPropertyValue('--paper').trim() || '#F4F3EF';
      var ink = styles.getPropertyValue('--ink').trim() || '#111315';
      var line = styles.getPropertyValue('--line').trim() || '#DADBD6';
      var signal = styles.getPropertyValue('--signal').trim() || '#FF5A1F';

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, rect.width, rect.height);

      ctx.save();
      ctx.translate(rect.width / 2 + panX, rect.height / 2 + panY);
      ctx.scale(zoom, zoom);

      // Abstract street grid
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      for (var gx = -320; gx <= 320; gx += 64) {
        ctx.beginPath();
        ctx.moveTo(gx, -240);
        ctx.lineTo(gx, 240);
        ctx.stroke();
      }
      for (var gy = -240; gy <= 240; gy += 64) {
        ctx.beginPath();
        ctx.moveTo(-320, gy);
        ctx.lineTo(320, gy);
        ctx.stroke();
      }

      // Main diagonal avenue
      ctx.strokeStyle = ink;
      ctx.globalAlpha = 0.18;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-260, 140);
      ctx.lineTo(260, -140);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Animated route line from active node to Kedai (0,0)
      var src = nodes[activeNode];
      ctx.save();
      ctx.strokeStyle = signal;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.lineDashOffset = -dashOffset;
      ctx.beginPath();
      ctx.moveTo(src.x, src.y);
      ctx.quadraticCurveTo(src.x * 0.4, 0, 0, 0);
      ctx.stroke();
      ctx.restore();

      // Landmark nodes
      Object.keys(nodes).forEach(function (k) {
        var n = nodes[k];
        var isAct = k === activeNode;
        ctx.beginPath();
        ctx.arc(n.x, n.y, isAct ? 7 : 5, 0, Math.PI * 2);
        ctx.fillStyle = isAct ? signal : ink;
        ctx.fill();
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillStyle = ink;
        ctx.fillText(n.label, n.x + 10, n.y + 4);
      });

      // Kedai Rizdatha beacon at (0,0)
      ctx.beginPath();
      ctx.arc(0, 0, 16 + Math.sin(dashOffset * 0.1) * 3, 0, Math.PI * 2);
      ctx.strokeStyle = signal;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fillStyle = signal;
      ctx.fill();

      ctx.font = '600 11px "Space Grotesk", sans-serif';
      ctx.fillStyle = ink;
      ctx.fillText('KEDAI RIZDATHA', 12, -10);

      ctx.restore();

      dashOffset += 0.4;
      if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        requestAnimationFrame(drawMap);
      }
    }

    if (landmarksEl) {
      landmarksEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-node]');
        if (!btn) return;
        activeNode = btn.getAttribute('data-node');
        Array.prototype.slice.call(landmarksEl.querySelectorAll('[data-node]')).forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        if (etaEl && nodes[activeNode]) etaEl.textContent = nodes[activeNode].eta;
      });
    }

    if (zoomIn) zoomIn.addEventListener('click', function () { zoom = Math.min(2, zoom + 0.25); });
    if (zoomOut) zoomOut.addEventListener('click', function () { zoom = Math.max(0.6, zoom - 0.25); });
    if (resetBtn) resetBtn.addEventListener('click', function () { zoom = 1; panX = 0; panY = 0; });

    canvas.addEventListener('pointerdown', function (e) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      panX += e.clientX - lastX;
      panY += e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    canvas.addEventListener('pointerup', function (e) {
      dragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    });

    requestAnimationFrame(drawMap);
  }
})();
