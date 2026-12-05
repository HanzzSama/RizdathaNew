(function () {
  var DATA = window.RIZDATHA_DATA;
  var STORE = window.RIZDATHA_STORE;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showToast(msg) {
    var toast = document.getElementById('toast-banner');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toast.hidden = true; }, 2400);
  }

  function buildCapabilitySvg(type) {
    if (type === 'mortar') {
      return '<svg class="pillar-icon" viewBox="0 0 56 38" fill="none" aria-hidden="true">' +
        '<path class="draw-path" d="M2 23 H36 C36 32, 2 32, 2 23 Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/>' +
        '<path class="draw-path" d="M19 22 L35 9" stroke="var(--signal)" stroke-width="1.3" stroke-linecap="round"/>' +
        '<circle cx="11" cy="17" r="1.5" fill="var(--signal)"/>' +
        '<circle cx="18" cy="13.5" r="1.5" fill="#D59A38"/>' +
        '</svg>';
    }
    if (type === 'wok') {
      return '<svg class="pillar-icon" viewBox="0 0 56 38" fill="none" aria-hidden="true">' +
        '<path class="draw-path" d="M2 28 Q20 35.5 38 28" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>' +
        '<path class="draw-path" d="M11 23 C8.5 17.5, 13.5 13.5, 11 8 M20 24 C17.5 17.5, 22.5 13.5, 20 7 M29 23 C26.5 17.5, 31.5 13.5, 29 8" stroke="var(--signal)" stroke-width="1.15" stroke-linecap="round"/>' +
        '</svg>';
    }
    if (type === 'plate') {
      return '<svg class="pillar-icon" viewBox="0 0 56 38" fill="none" aria-hidden="true">' +
        '<circle cx="22" cy="19" r="12" stroke="currentColor" stroke-width="1.2"/>' +
        '<circle cx="22" cy="19" r="6.5" stroke="#CFA163" stroke-width="1.05"/>' +
        '<circle cx="22" cy="19" r="2.2" fill="var(--signal)"/>' +
        '<path class="draw-path" d="M2 9.5 L42 28.5" stroke="var(--signal)" stroke-width="1" stroke-linecap="round"/>' +
        '</svg>';
    }
    return '<svg class="pillar-icon" viewBox="0 0 56 38" fill="none" aria-hidden="true">' +
      '<line x1="2" y1="30" x2="38" y2="30" stroke="var(--grey)" stroke-width="1.1" stroke-linecap="round"/>' +
      '<path class="draw-path" d="M7 30 A13 13 0 0 1 33 30 Z" fill="rgba(229, 200, 160, 0.45)" stroke="var(--signal)" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<circle cx="20" cy="15" r="1.6" fill="var(--signal)"/>' +
      '</svg>';
  }

  function buildAvatarSvg(seed) {
    var color = seed === 2 ? '#B82900' : '#171412';
    return '<svg class="author-avatar" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
      '<rect width="48" height="48" fill="#F7F3EC"/>' +
      '<circle cx="24" cy="18" r="' + (6 + (seed || 1)) + '" stroke="' + color + '" stroke-width="1.5"/>' +
      '<path d="M10 42 C12 30, 36 30, 38 42" stroke="#E63900" stroke-width="1.5"/>' +
      '</svg>';
  }

  function renderCapabilities() {
    var grid = document.getElementById('pillars-grid');
    if (!grid || !DATA) return;
    grid.innerHTML = DATA.capabilities.map(function (cap, idx) {
      return '<article class="pillar-item" style="transition-delay:' + (idx * 80) + 'ms">' +
        '<span class="pillar-num">' + cap.code + '</span>' +
        buildCapabilitySvg(cap.svgType) +
        '<h3 class="pillar-name">' + cap.title + '</h3>' +
        '<p class="pillar-desc">' + cap.desc + '</p>' +
        '</article>';
    }).join('');

    var cards = Array.prototype.slice.call(grid.querySelectorAll('.pillar-item'));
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

  function renderTodayMenu() {
    var track = document.getElementById('today-marquee-track');
    if (!track || !DATA || !DATA.todayMenu) return;

    function buildCard(item, isDup) {
      return '<article class="today-card"' + (isDup ? ' aria-hidden="true"' : '') + '>' +
        '<img class="today-thumb" src="' + item.img + '" alt="' + (isDup ? '' : item.name) + '" loading="lazy">' +
        '<div class="today-card-top"><span class="mono-label">' + item.tag + '</span><span class="today-price">' + item.priceLabel + '</span></div>' +
        '<h3 class="today-title">' + item.name + '</h3>' +
        '<p class="today-desc">' + item.desc + '</p>' +
        '</article>';
    }

    var primary = DATA.todayMenu.map(function (m) { return buildCard(m, false); }).join('');
    var dup = DATA.todayMenu.map(function (m) { return buildCard(m, true); }).join('');
    track.innerHTML = primary + dup;

    var marquee = document.querySelector('.menu-marquee');
    var cards = Array.prototype.slice.call(track.querySelectorAll('.today-card'));
    if (reducedMotion || !marquee || !cards.length) return;

    var inView = false;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
      }, { threshold: 0.01 });
      io.observe(marquee);
    } else {
      inView = true;
    }

    var lastFrame = 0;
    function updateScale(now) {
      if (!document.hidden && inView && now - lastFrame >= 30) {
        lastFrame = now;
        var mRect = marquee.getBoundingClientRect();
        var center = mRect.left + mRect.width / 2;
        var half = Math.max(1, mRect.width / 2);
        for (var i = 0; i < cards.length; i++) {
          var c = cards[i];
          var r = c.getBoundingClientRect();
          var dist = Math.min(1, Math.abs(r.left + r.width / 2 - center) / half);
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

  function renderSystems() {
    var container = document.getElementById('systems-cards');
    if (!container || !DATA) return;

    container.innerHTML = DATA.systems.map(function (sys, sysIdx) {
      return '<article class="system-card" data-sys-idx="' + sysIdx + '">' +
        '<div class="system-thumb-wrap"><img class="system-thumb" src="' + sys.img + '" alt="' + sys.name + '" loading="lazy"></div>' +
        '<div class="system-card-bottom">' +
        '<div>' +
        '<h3 class="system-name">' + sys.name + '</h3>' +
        '<p class="system-brief">' + sys.brief + '</p>' +
        '</div>' +
        '<button type="button" class="system-plus-btn" data-system-id="' + sys.id + '" aria-label="Lihat detail menu ' + sys.name + '">+</button>' +
        '</div>' +
        '</article>';
    }).join('');

    var cards = Array.prototype.slice.call(container.querySelectorAll('.system-card'));
    var activeIdx = 1;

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
        '<span class="stat-value" data-target="' + st.value + '" data-suffix="' + (st.suffix || '') + '" id="stat-val-' + idx + '">0</span>' +
        '<span class="stat-label">' + st.label + '</span>' +
        '</div>';
    }).join('');

    var els = Array.prototype.slice.call(list.querySelectorAll('.stat-value'));
    if (reducedMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.textContent = el.getAttribute('data-target') + (el.getAttribute('data-suffix') || ''); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-target'), 10) || 0;
        var suffix = el.getAttribute('data-suffix') || '';
        var start = performance.now();
        function step(now) {
          var p = Math.min(1, (now - start) / 900);
          el.textContent = Math.round(target * p) + (p === 1 ? suffix : '');
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  function initKitchenOrder() {
    var listEl = document.getElementById('stock-list');
    var filtersEl = document.getElementById('stock-filters');
    var cartListEl = document.getElementById('order-cart-list');
    var modeEl = document.getElementById('order-mode');
    var metaEl = document.getElementById('order-slip-meta');
    var totalEl = document.getElementById('order-slip-total');
    var ticketCodeEl = document.getElementById('ticket-live-code');
    var bookBtn = document.getElementById('book-order-btn');
    var copyBtn = document.getElementById('copy-order-btn');
    var bookingListEl = document.getElementById('booking-list');
    if (!listEl || !DATA || !DATA.pantryMenu) return;

    var menuList = DATA.pantryMenu;
    var stockMap = (STORE && STORE.get('stockMap')) || {};
    menuList.forEach(function (m) {
      if (typeof stockMap[m.id] !== 'number') stockMap[m.id] = m.stockCount;
    });
    if (STORE) STORE.set('stockMap', stockMap);

    var bookings = (STORE && STORE.get('bookings')) || [];
    var selectedCat = 'semua';
    var cart = { 'nasi-putih': 1 }; // Nasi Putih sebagai porsi awal default
    var mode = 'Makan di Kedai';

    function formatRp(n) {
      return 'Rp ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }

    function getAvail(item) {
      return Math.max(0, stockMap[item.id] || 0);
    }

    function renderCart() {
      var keys = Object.keys(cart).filter(function (id) { return cart[id] > 0; });
      if (!keys.length) {
        if (cartListEl) cartListEl.innerHTML = '<p class="mono-label mono-label-light" style="margin:0;opacity:0.7;">Klik + pada menu di kiri untuk menambah porsi.</p>';
        if (metaEl) metaEl.textContent = '0 ITEM DIPILIH';
        if (totalEl) totalEl.textContent = 'Rp 0';
        if (bookBtn) bookBtn.disabled = true;
        return;
      }

      var totalRp = 0;
      var totalItems = 0;
      var totalMins = 0;

      if (cartListEl) {
        cartListEl.innerHTML = keys.map(function (id) {
          var item = menuList.find(function (m) { return m.id === id; });
          if (!item) return '';
          var q = cart[id];
          var sub = item.price * q;
          totalRp += sub;
          totalItems += q;
          totalMins = Math.max(totalMins, item.prepMins);
          return '<div class="cart-row">' +
            '<div><span class="cart-row-name">' + item.name + '</span>' +
            '<span class="cart-row-price">' + formatRp(sub) + ' (' + q + ' ' + item.unit + ')</span></div>' +
            '<div class="cart-qty-ctrl">' +
            '<button type="button" class="cart-qty-btn" data-cart-dec="' + id + '" aria-label="Kurangi ' + item.name + '">−</button>' +
            '<span class="mono-label mono-label-light">' + q + '</span>' +
            '<button type="button" class="cart-qty-btn" data-cart-inc="' + id + '" aria-label="Tambah ' + item.name + '">+</button>' +
            '</div>' +
            '</div>';
        }).join('');
      }

      if (metaEl) metaEl.textContent = totalItems + ' UNIT • ESTIMASI ±' + (totalMins + 2) + ' MENIT • ' + mode.toUpperCase();
      if (totalEl) totalEl.textContent = formatRp(totalRp);
      if (bookBtn) bookBtn.disabled = false;
    }

    function renderStock() {
      var items = menuList.filter(function (m) {
        return selectedCat === 'semua' || m.category === selectedCat;
      });
      listEl.innerHTML = items.map(function (m) {
        var avail = getAvail(m);
        var inCart = cart[m.id] || 0;
        var pct = Math.max(0, Math.min(100, Math.round((avail / m.stockMax) * 100)));
        var cls = avail === 0 ? ' is-empty' : (avail <= 4 ? ' is-limited' : '');
        var label = avail === 0 ? 'HABIS' : (avail <= 4 ? 'Sisa ' + avail + ' ' + m.unit : avail + ' ' + m.unit);
        return '<div class="stock-item' + (inCart > 0 ? ' is-selected' : '') + '">' +
          '<div class="stock-item-row">' +
          '<div><span class="stock-item-name">' + m.name + '</span>' +
          '<span class="stock-item-meta">' + m.priceLabel + ' / ' + m.unit + ' • ' + m.tag + '</span></div>' +
          '<div class="stock-item-right">' +
          '<span class="stock-pill' + cls + '">' + label + '</span>' +
          '<button type="button" class="stock-add-btn" data-add-id="' + m.id + '" aria-label="Tambah ' + m.name + '"' + (avail <= inCart ? ' disabled' : '') + '>+</button>' +
          '</div>' +
          '</div>' +
          '<div class="stock-meter"><div class="stock-meter-fill' + cls + '" style="width:' + pct + '%"></div></div>' +
          '</div>';
      }).join('');
    }

    function renderBookings() {
      if (!bookingListEl) return;
      if (!bookings.length) {
        bookingListEl.innerHTML = '';
        if (ticketCodeEl) ticketCodeEl.textContent = '#KDR-NEW';
        return;
      }
      if (ticketCodeEl) ticketCodeEl.textContent = bookings[0].code;
      bookingListEl.innerHTML = bookings.map(function (bk, i) {
        return '<div class="booking-chip">' +
          '<span>' + bk.code + ' • ' + bk.summary + ' (' + formatRp(bk.total) + ')</span>' +
          '<button type="button" class="booking-cancel-btn" data-cancel-idx="' + i + '">Batal</button>' +
          '</div>';
      }).join('');
    }

    if (filtersEl) {
      filtersEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-cat]');
        if (!btn) return;
        selectedCat = btn.getAttribute('data-cat');
        Array.prototype.slice.call(filtersEl.querySelectorAll('[data-cat]')).forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        renderStock();
      });
    }

    listEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-add-id]');
      if (!btn || btn.disabled) return;
      var id = btn.getAttribute('data-add-id');
      var item = menuList.find(function (m) { return m.id === id; });
      if (!item) return;
      var cur = cart[id] || 0;
      if (cur < getAvail(item)) {
        cart[id] = cur + 1;
        renderStock();
        renderCart();
      }
    });

    if (cartListEl) {
      cartListEl.addEventListener('click', function (e) {
        var inc = e.target.closest('[data-cart-inc]');
        var dec = e.target.closest('[data-cart-dec]');
        if (inc) {
          var id = inc.getAttribute('data-cart-inc');
          var item = menuList.find(function (m) { return m.id === id; });
          if (item && (cart[id] || 0) < getAvail(item)) {
            cart[id]++;
            renderStock();
            renderCart();
          } else {
            showToast('MAKSIMAL SESUAI SISA STOK');
          }
        } else if (dec) {
          var did = dec.getAttribute('data-cart-dec');
          if (cart[did] > 1) cart[did]--;
          else delete cart[did];
          renderStock();
          renderCart();
        }
      });
    }

    if (modeEl) {
      modeEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-mode]');
        if (!btn) return;
        mode = btn.getAttribute('data-mode') || 'Makan di Kedai';
        Array.prototype.slice.call(modeEl.querySelectorAll('[data-mode]')).forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        renderCart();
      });
    }

    if (bookBtn) {
      bookBtn.addEventListener('click', function () {
        var keys = Object.keys(cart).filter(function (id) { return cart[id] > 0; });
        if (!keys.length) return;
        var itemsToDeduct = [];
        var totalRp = 0;
        var summaryParts = [];

        for (var i = 0; i < keys.length; i++) {
          var id = keys[i];
          var item = menuList.find(function (m) { return m.id === id; });
          if (!item || getAvail(item) < cart[id]) {
            showToast('STOK ' + (item ? item.name.toUpperCase() : '') + ' TIDAK CUKUP');
            return;
          }
          itemsToDeduct.push({ id: id, qty: cart[id] });
          totalRp += item.price * cart[id];
          summaryParts.push(cart[id] + 'x ' + item.name);
        }

        itemsToDeduct.forEach(function (d) {
          stockMap[d.id] = Math.max(0, (stockMap[d.id] || 0) - d.qty);
        });
        if (STORE) STORE.set('stockMap', stockMap);

        var code = '#KDR-' + String(Math.floor(100 + Math.random() * 900));
        bookings.unshift({
          code: code,
          items: itemsToDeduct,
          summary: summaryParts.join(', '),
          mode: mode,
          total: totalRp
        });
        if (bookings.length > 4) bookings.pop();
        if (STORE) STORE.set('bookings', bookings);

        cart = {};
        renderStock();
        renderCart();
        renderBookings();
        showToast('BOOKING ' + code + ' BERHASIL! STOK DIPERBARUI.');
      });
    }

    if (bookingListEl) {
      bookingListEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-cancel-idx]');
        if (!btn) return;
        var idx = parseInt(btn.getAttribute('data-cancel-idx'), 10);
        var bk = bookings[idx];
        if (!bk) return;
        (bk.items || []).forEach(function (d) {
          stockMap[d.id] = (stockMap[d.id] || 0) + d.qty;
        });
        bookings.splice(idx, 1);
        if (STORE) {
          STORE.set('stockMap', stockMap);
          STORE.set('bookings', bookings);
        }
        renderStock();
        renderCart();
        renderBookings();
        showToast('BOOKING ' + bk.code + ' DIBATALKAN • STOK DIKEMBALIKAN.');
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var keys = Object.keys(cart).filter(function (id) { return cart[id] > 0; });
        if (!keys.length && bookings.length) {
          var latest = bookings[0];
          var txt = latest.code + ' • Kedai Rizdatha: ' + latest.summary + ' (' + latest.mode + ') — Total ' + formatRp(latest.total);
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast('STRUK DISALIN KE CLIPBOARD'); });
          return;
        }
        var total = 0;
        var parts = keys.map(function (id) {
          var item = menuList.find(function (m) { return m.id === id; });
          total += item.price * cart[id];
          return cart[id] + 'x ' + item.name;
        });
        var slipText = 'Kedai Rizdatha: ' + parts.join(', ') + ' (' + mode + ') — Total ' + formatRp(total);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(slipText).then(function () { showToast('STRUK DISALIN KE CLIPBOARD'); });
        } else {
          showToast(slipText);
        }
      });
    }

    renderStock();
    renderCart();
    renderBookings();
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
    var duration = 10000;
    var startTime = performance.now();
    var paused = false;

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
        '<div class="testimonial-visual"><img src="' + (item.img || 'assets/images/download (72).jpg') + '" alt="' + item.author + '" loading="lazy"></div>';
      if (counter) counter.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(DATA.transmissions.length).padStart(2, '0');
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
      if (!document.hidden && !paused) {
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
    if (!reducedMotion) {
      requestAnimationFrame(tickProgress);
    }
  }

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

    var seenMap = (STORE && STORE.get('seenStories')) || {};
    if (!seenMap || typeof seenMap !== 'object' || Array.isArray(seenMap)) seenMap = {};

    function getStoryReadState(sIdx) {
      var st = DATA.stories[sIdx];
      var sSeen = seenMap[sIdx] || {};
      var slides = (st && st.slides) || [];
      var seenCount = 0;
      for (var i = 0; i < slides.length; i++) {
        if (sSeen[i]) seenCount++;
      }
      return {
        seenCount: seenCount,
        total: slides.length,
        allSeen: slides.length > 0 && seenCount >= slides.length,
        partial: seenCount > 0 && seenCount < slides.length
      };
    }

    function formatStatusPill(stInfo) {
      if (stInfo.allSeen) return '✓ DIBACA';
      if (stInfo.partial) return stInfo.seenCount + '/' + stInfo.total + ' DIBACA';
      return '<span class="story-status-dot" aria-hidden="true"></span>BARU · 0' + stInfo.total;
    }

    strip.innerHTML = DATA.stories.map(function (st, idx) {
      var info = getStoryReadState(idx);
      var statusCls = info.allSeen ? ' is-seen' : (info.partial ? ' is-partial' : '');
      return '<button type="button" class="story-tile' + statusCls + '" data-story-idx="' + idx + '" role="listitem" aria-label="Buka story ' + st.title + (info.allSeen ? ' (Sudah dibaca)' : '') + '">' +
        '<span class="story-tile-top">' +
        '<span class="story-ring"><span class="story-core">' + st.label.slice(0, 2) + '</span><span class="story-check" aria-hidden="true">✓</span></span>' +
        '<span class="mono-label story-status-pill' + statusCls + '">' + formatStatusPill(info) + '</span>' +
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
    viewer.hidden = false;

    function markSlideSeen(sIdx, slIdx) {
      if (!seenMap[sIdx] || typeof seenMap[sIdx] !== 'object') seenMap[sIdx] = {};
      seenMap[sIdx][slIdx] = true;
      if (STORE) {
        STORE.set('seenStories', seenMap);
      } else {
        try { localStorage.setItem('rizdatha_seen_stories', JSON.stringify(seenMap)); } catch (e) { }
      }

      var tile = strip.querySelector('[data-story-idx="' + sIdx + '"]');
      if (!tile) return;
      var info = getStoryReadState(sIdx);
      tile.classList.toggle('is-seen', info.allSeen);
      tile.classList.toggle('is-partial', info.partial);
      var pill = tile.querySelector('.story-status-pill');
      if (pill) {
        pill.classList.toggle('is-seen', info.allSeen);
        pill.classList.toggle('is-partial', info.partial);
        pill.innerHTML = formatStatusPill(info);
      }
      var stTitle = (DATA.stories[sIdx] && DATA.stories[sIdx].title) || '';
      tile.setAttribute('aria-label', 'Buka story ' + stTitle + (info.allSeen ? ' (Sudah dibaca)' : ''));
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
        if (i < activeSlide) return '<div class="story-seg"><div class="story-seg-fill" style="width:100%"></div></div>';
        if (i === activeSlide) return '<div class="story-seg"><div class="story-seg-fill is-active"></div></div>';
        return '<div class="story-seg"><div class="story-seg-fill" style="width:0%"></div></div>';
      }).join('');

      clearTimeout(timer);
      markSlideSeen(activeStory, activeSlide);
      timer = setTimeout(nextSlide, 4000);
    }

    function openStory(idx, startSlide) {
      activeStory = idx;
      if (typeof startSlide === 'number') {
        activeSlide = startSlide;
      } else if (!getStoryReadState(idx).allSeen) {
        var sSeen = seenMap[idx] || {};
        var slides = (DATA.stories[idx] && DATA.stories[idx].slides) || [];
        var firstUnseen = slides.findIndex(function (_, i) { return !sSeen[i]; });
        activeSlide = firstUnseen >= 0 ? firstUnseen : 0;
      } else {
        activeSlide = 0;
      }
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
        openStory(activeStory + 1, 0);
      } else {
        closeStory();
      }
    }

    function prevSlide() {
      if (activeSlide > 0) {
        activeSlide--;
        renderSlide();
      } else if (activeStory > 0) {
        var prevSlides = (DATA.stories[activeStory - 1] && DATA.stories[activeStory - 1].slides) || [];
        openStory(activeStory - 1, Math.max(0, prevSlides.length - 1));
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

  function initMemoriesDeck() {
    var deck = document.getElementById('memories-deck');
    var yearsEl = document.getElementById('memories-years');
    var quoteEl = document.getElementById('memories-quote');
    if (!deck) return;

    var cards = Array.prototype.slice.call(deck.querySelectorAll('.memory-card'));
    var quotes = {
      '2021': 'Bermula dari gerobak sederhana dan resep keluarga, Kedai Rizdatha menyalakan kompor setiap pagi untuk menyajikan sarapan hangat bagi pekerja dan mahasiswa.',
      '2023': 'Meja kayu terbuka di tepi jalan mulai ramai oleh obrolan pagi, ditemani kepulan asap wajan dan kopi robusta giling kasar.',
      '2026': 'Kini hadir di Tambakaji dengan 14 menu andalan yang tetap dimasak dadakan menggunakan bumbu ulek segar setiap pagi.'
    };
    var order = [0, 1, 2];

    function syncDeck() {
      var classes = ['is-front', 'is-mid', 'is-back'];
      cards.forEach(function (c, i) {
        c.classList.remove('is-front', 'is-mid', 'is-back');
        c.classList.add(classes[order.indexOf(i)]);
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

  function initAmbientSound() {
    var btn = document.getElementById('sound-toggle');
    if (!btn) return;
    var ctx = null;
    var gain = null;
    var filter = null;
    var src = null;
    var playing = false;
    var presets = [
      { id: 'warm', name: 'Api & Wajan', sub: 'Hangat · 240Hz', freq: 240, pct: 33 },
      { id: 'morning', name: 'Suara Pagi Kedai', sub: 'Ambien Pagi · 380Hz', freq: 380, pct: 66 },
      { id: 'crisp', name: 'Angin Tambakaji', sub: 'Jernih · 760Hz', freq: 760, pct: 100 }
    ];
    var presetIdx = 1;

    function toggleSound() {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        showToast('AUDIO WEB TIDAK DIDUKUNG BROWSER');
        return;
      }
      if (!playing) {
        if (!ctx) {
          ctx = new AudioCtx();
          var bufSize = ctx.sampleRate * 2;
          var buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
          var data = buf.getChannelData(0);
          var lastOut = 0;
          for (var i = 0; i < bufSize; i++) {
            var white = Math.random() * 2 - 1;
            data[i] = (lastOut + (0.02 * white)) / 1.02;
            lastOut = data[i];
            data[i] *= 1.5;
          }
          src = ctx.createBufferSource();
          src.buffer = buf;
          src.loop = true;

          filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.value = presets[presetIdx].freq;

          gain = ctx.createGain();
          gain.gain.value = 0.08;

          src.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          src.start();
        } else {
          ctx.resume();
        }
        playing = true;
        btn.classList.add('is-playing');
        btn.setAttribute('aria-pressed', 'true');
        btn.textContent = '♪ Aktif';
      } else {
        if (ctx) ctx.suspend();
        playing = false;
        btn.classList.remove('is-playing');
        btn.setAttribute('aria-pressed', 'false');
        btn.textContent = '♪ Pagi';
      }
    }

    function setPreset(nextIdx) {
      presetIdx = ((nextIdx % presets.length) + presets.length) % presets.length;
      if (filter && ctx) {
        filter.frequency.setTargetAtTime(presets[presetIdx].freq, ctx.currentTime, 0.08);
      }
      return presets[presetIdx];
    }

    window.RIZDATHA_AUDIO = {
      toggle: toggleSound,
      isPlaying: function () { return playing; },
      getPreset: function () { return presets[presetIdx]; },
      getPresetIndex: function () { return presetIdx; },
      nextPreset: function () { return setPreset(presetIdx + 1); },
      prevPreset: function () { return setPreset(presetIdx - 1); }
    };

    btn.addEventListener('click', toggleSound);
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
      if (STORE) STORE.set('lang', lang);
    }

    window.RIZDATHA_I18N_SET = applyLang;

    function setOpen(open) {
      popover.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
    }

    var saved = (STORE && STORE.get('lang')) || 'id';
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
      if (STORE) STORE.set('theme', next);
    }

    if (STORE && STORE.get('theme') === 'obsidian') setTheme('obsidian');

    var activeTransition = null;

    function toggleTheme(anchorEl) {
      var isObsidian = root.getAttribute('data-theme') === 'obsidian';
      var next = isObsidian ? 'limestone' : 'obsidian';
      var refEl = anchorEl && anchorEl.getBoundingClientRect ? anchorEl : btn;
      var rect = refEl.getBoundingClientRect();
      var x = Math.round(rect.left + rect.width / 2);
      var y = Math.round(rect.top + rect.height / 2);
      var rMax = Math.ceil(Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))) + 4;

      if (!document.startViewTransition || reducedMotion) {
        setTheme(next);
        return;
      }

      if (activeTransition && typeof activeTransition.skipTransition === 'function') {
        try { activeTransition.skipTransition(); } catch (e) { }
      }

      root.classList.add('theme-switching');
      var transition = document.startViewTransition(function () {
        setTheme(next);
      });
      activeTransition = transition;

      function cleanupThemeWave() {
        if (activeTransition === transition) activeTransition = null;
        root.classList.remove('theme-switching');
      }

      transition.ready.then(function () {
        var anim = root.animate(
          {
            clipPath: [
              'circle(0px at ' + x + 'px ' + y + 'px)',
              'circle(' + rMax + 'px at ' + x + 'px ' + y + 'px)'
            ]
          },
          {
            duration: 760,
            easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
            fill: 'both',
            pseudoElement: '::view-transition-new(root)'
          }
        );
        return anim.finished;
      }).then(cleanupThemeWave, cleanupThemeWave);

      if (transition.finished && typeof transition.finished.then === 'function') {
        transition.finished.then(cleanupThemeWave, cleanupThemeWave);
      }
    }

    window.RIZDATHA_THEME = { toggle: toggleTheme };

    btn.addEventListener('click', function () {
      toggleTheme(btn);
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

  function initCommandPalette() {
    var modal = document.getElementById('cmd-palette');
    var input = document.getElementById('cmd-input');
    var list = document.getElementById('cmd-list');
    if (!modal || !input || !list) return;

    var commands = [
      { label: '00 // BERANDA', tag: 'SECTION', action: function () { location.hash = '#origin'; } },
      { label: '02 // MENU HARI INI', tag: 'SECTION', action: function () { location.hash = '#today-menu'; } },
      { label: '03 // MENU PILIHAN', tag: 'SECTION', action: function () { location.hash = '#systems'; } },
      { label: '04 // CATATAN DAPUR', tag: 'SECTION', action: function () { location.hash = '#field-notes'; } },
      { label: '05 // PESAN & BUNGKUS', tag: 'SECTION', action: function () { location.hash = '#open-channel'; } },
      { label: '06 // KILAS DAPUR (Stories)', tag: 'SECTION', action: function () { location.hash = '#stories'; } },
      { label: '07 // JADWAL KEDAI', tag: 'SECTION', action: function () { location.hash = '#calendar'; } },
      { label: '08 // KATA MEREKA', tag: 'SECTION', action: function () { location.hash = '#transmissions'; } },
      { label: '09 // INSTAGRAM @kedairizdatha', tag: 'SECTION', action: function () { location.hash = '#instagram'; } },
      { label: '10 // LOKASI KEDAI', tag: 'SECTION', action: function () { location.hash = '#location-map'; } },
      { label: 'Ganti Tema (Limestone / Obsidian)', tag: 'THEME', action: function () { var b = document.getElementById('theme-toggle'); if (b) b.click(); } },
      { label: 'Putar Ulang Intro Wave (Loadscreen)', tag: 'INTRO', action: function () { if (window.RIZDATHA_LOADER && window.RIZDATHA_LOADER.replay) window.RIZDATHA_LOADER.replay(); } },
      { label: 'Buka Popup Beri Ulasan', tag: 'ACTION', action: function () { var f = document.getElementById('review-fab'); if (f) f.click(); } }
    ];

    var activeCmd = 0;

    function renderList(q) {
      var term = (q || '').toLowerCase();
      var filtered = commands.filter(function (c) {
        return c.label.toLowerCase().indexOf(term) !== -1 || c.tag.toLowerCase().indexOf(term) !== -1;
      });
      if (activeCmd >= filtered.length) activeCmd = 0;
      list.innerHTML = filtered.map(function (c, i) {
        return '<button type="button" class="cmd-item' + (i === activeCmd ? ' is-selected' : '') + '" data-cmd-idx="' + commands.indexOf(c) + '" role="option">' +
          '<span>' + c.label + '</span><span class="mono-label">' + c.tag + '</span></button>';
      }).join('');
    }

    function openCmd() {
      modal.hidden = false;
      input.value = '';
      activeCmd = 0;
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
      } else if (!modal.hidden) {
        var items = list.querySelectorAll('.cmd-item');
        if (e.key === 'Escape') {
          closeCmd();
        } else if (e.key === 'ArrowDown' && items.length) {
          e.preventDefault();
          activeCmd = (activeCmd + 1) % items.length;
          renderList(input.value);
          if (list.children[activeCmd]) list.children[activeCmd].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'ArrowUp' && items.length) {
          e.preventDefault();
          activeCmd = (activeCmd - 1 + items.length) % items.length;
          renderList(input.value);
          if (list.children[activeCmd]) list.children[activeCmd].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter' && items[activeCmd]) {
          e.preventDefault();
          items[activeCmd].click();
        }
      }
    });

    input.addEventListener('input', function () { activeCmd = 0; renderList(input.value); });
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
    if (reducedMotion) return;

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
      var target = e.target.closest('.hero-coord');
      if (!target) return;
      var text = target.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast('DISALIN: ' + text);
        });
      } else {
        showToast('INFO: ' + text);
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
    var etaPillEl = document.getElementById('island-eta-pill');
    var meterFillEl = document.getElementById('island-meter-fill');
    if (!island || !pill || !drawer) return;

    drawer.hidden = false;

    function updateIsland() {
      var now = new Date();
      var hh = now.getHours();
      var mm = now.getMinutes();
      var mins = hh * 60 + mm;
      var openMin = 5 * 60 + 20;
      var closeMin = 9 * 60;
      var isOpen = mins >= openMin && mins < closeMin;

      if (hhEl) hhEl.textContent = String(hh).padStart(2, '0');
      if (mmEl) mmEl.textContent = String(mm).padStart(2, '0');

      dot.classList.toggle('is-open', isOpen);
      statusEl.classList.toggle('is-open', isOpen);
      if (meterFillEl) meterFillEl.classList.toggle('is-open', isOpen);

      if (isOpen) {
        var leftC = closeMin - mins;
        var pctOpen = Math.min(100, Math.max(5, Math.round(((mins - openMin) / (closeMin - openMin)) * 100)));
        statusEl.textContent = 'Open';
        if (etaPillEl) etaPillEl.textContent = 'TUTUP ' + Math.floor(leftC / 60) + 'J ' + (leftC % 60) + 'M';
        if (meterFillEl) meterFillEl.style.width = pctOpen + '%';
        noteEl.textContent = 'Kompor menyala • Siap saji hangat di Tambakaji.';
      } else {
        var leftO = mins < openMin ? (openMin - mins) : (24 * 60 - mins + openMin);
        statusEl.textContent = 'Closed';
        if (etaPillEl) etaPillEl.textContent = 'BUKA ' + Math.floor(leftO / 60) + 'J ' + (leftO % 60) + 'M';
        if (meterFillEl) meterFillEl.style.width = '18%';
        noteEl.textContent = 'Buka kembali pagi pukul 05.20 WIB.';
      }
    }

    function setExpanded(open) {
      drawer.classList.toggle('is-open', open);
      pill.setAttribute('aria-expanded', String(open));
    }

    pill.addEventListener('click', function (e) {
      e.stopPropagation();
      setExpanded(!drawer.classList.contains('is-open'));
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setExpanded(false);
    });
    document.addEventListener('click', function (e) {
      if (!island.contains(e.target)) setExpanded(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) setExpanded(false);
    });

    updateIsland();
    setInterval(updateIsland, 30000);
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
          img: photoUrl || 'assets/images/download (72).jpg',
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
    if (!grid || !DATA || !DATA.instagramPosts) return;

    var likedMap = (STORE && STORE.get('likedIg')) || {};

    grid.innerHTML = DATA.instagramPosts.map(function (post) {
      var isLiked = Boolean(likedMap[post.id]);
      var count = post.likes + (isLiked ? 1 : 0);
      return '<article class="ig-card ' + post.cls + '">' +
        '<img src="' + post.img + '" alt="' + post.alt + '" loading="lazy">' +
        '<div class="ig-overlay">' +
        '<p class="ig-caption">' + post.caption + '</p>' +
        '<button type="button" class="ig-like-btn' + (isLiked ? ' is-liked' : '') + '" data-ig-id="' + post.id + '" aria-pressed="' + isLiked + '" aria-label="Suka postingan ini">♥ <span>' + count + '</span></button>' +
        '</div>' +
        '</article>';
    }).join('');

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('.ig-like-btn');
      if (!btn) return;
      var id = btn.getAttribute('data-ig-id');
      var liked = btn.classList.toggle('is-liked');
      btn.setAttribute('aria-pressed', String(liked));
      likedMap[id] = liked;
      if (STORE) STORE.set('likedIg', likedMap);

      var countEl = btn.querySelector('span');
      if (countEl) {
        var n = parseInt(countEl.textContent, 10) || 0;
        countEl.textContent = String(liked ? n + 1 : n - 1);
      }
    });
  }

  function initNavbarAndForm() {
    var header = document.getElementById('site-header');
    var island = document.getElementById('dynamic-island');
    var reviewWidget = document.getElementById('review-widget');
    var reviewPopup = document.getElementById('review-popup');
    var hud = document.getElementById('hud-telemetry');
    var toggle = document.getElementById('nav-toggle');
    var mobileMenu = document.getElementById('mobile-menu');
    var lastScrollY = window.scrollY || 0;
    var upDelta = 0;
    var idleTimer = null;

    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0;
      if (reviewWidget) reviewWidget.classList.add('is-active');
      if (hud) hud.classList.add('is-active');
      clearTimeout(idleTimer);
      idleTimer = setTimeout(function () {
        if (reviewWidget && (!reviewPopup || !reviewPopup.classList.contains('is-open'))) {
          reviewWidget.classList.remove('is-active');
        }
        if (hud) hud.classList.remove('is-active');
      }, 1600);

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

    var settingsSwitcher = document.getElementById('settings-switcher');
    var settingsTrigger = document.getElementById('settings-trigger');
    var settingsPopover = document.getElementById('settings-popover');
    var qsCloseBtn = document.getElementById('qs-close-btn');
    var qsResetBtn = document.getElementById('qs-reset-btn');
    var qsFlowSlider = document.getElementById('qs-flow-slider');
    var qsFlowTrack = document.getElementById('qs-flow-track');
    var qsFlowVal = document.getElementById('qs-flow-val');
    var qsThemeTile = document.getElementById('qs-theme-tile');
    var qsThemeVal = document.getElementById('qs-theme-val');
    var qsSoundTile = document.getElementById('qs-sound-tile');
    var qsSoundVal = document.getElementById('qs-sound-val');
    var qsPlayIcon = document.getElementById('qs-play-icon');
    var qsEqBars = document.getElementById('qs-eq-bars');
    var qsMediaCard = document.getElementById('qs-media-card');
    var qsAudioTitle = document.getElementById('qs-audio-title');
    var qsAudioSub = document.getElementById('qs-audio-sub');
    var qsAudioProgress = document.getElementById('qs-audio-progress');
    var qsAudioPrev = document.getElementById('qs-audio-prev');
    var qsAudioNext = document.getElementById('qs-audio-next');
    var qsLangTile = document.getElementById('qs-lang-tile');
    var qsLangVal = document.getElementById('qs-lang-val');
    var qsParallaxTile = document.getElementById('qs-parallax-tile');
    var qsHudTile = document.getElementById('qs-hud-tile');
    var qsIslandTile = document.getElementById('qs-island-tile');
    var qsScaleCapsule = document.getElementById('qs-scale-capsule');
    var qsScaleBtns = Array.prototype.slice.call(document.querySelectorAll('.qs-seg-btn'));
    var qsCmdBtn = document.getElementById('qs-cmd-btn');
    var qsPulseBtn = document.getElementById('qs-pulse-btn');
    var qsOrderBtn = document.getElementById('qs-order-btn');
    var qsContourWidget = document.getElementById('qs-contour-widget');
    var qsContourSvg = document.getElementById('qs-contour-svg');
    var qsHoverHint = document.getElementById('qs-hover-hint');
    var qsLiveClock = document.getElementById('qs-live-clock');

    var defaultQsPrefs = { flowSpeed: 100, parallax: true, hud: true, island: true, textScale: '1', pattern: 0 };
    var qsPrefs = Object.assign({}, defaultQsPrefs);
    try {
      var savedQs = JSON.parse(localStorage.getItem('rizdatha_qs_prefs') || 'null');
      if (savedQs && typeof savedQs === 'object') qsPrefs = Object.assign({}, defaultQsPrefs, savedQs);
    } catch (e) { }

    function saveQsPrefs() {
      try { localStorage.setItem('rizdatha_qs_prefs', JSON.stringify(qsPrefs)); } catch (e) { }
    }

    var LANG_LABELS = { id: 'ID · Indonesia', en: 'EN · English', zh: 'ZH · 中文', ja: 'JA · 日本語', de: 'DE · Deutsch' };
    var CONTOUR_SVGS = [
      '<path d="M6 52C26 18 46 18 66 42C84 62 100 32 114 14" stroke="var(--signal)" stroke-width="2.2" stroke-linecap="round"/><path d="M6 38C28 10 52 10 74 32C92 48 104 28 114 8" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4" stroke-linecap="round"/><circle cx="66" cy="42" r="3" fill="var(--signal)"/>',
      '<path d="M6 16C26 52 44 52 60 32C76 12 94 12 114 48" stroke="var(--signal)" stroke-width="2.2" stroke-linecap="round"/><path d="M6 28C28 58 48 58 66 38C84 18 98 24 114 54" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4" stroke-linecap="round"/><circle cx="60" cy="32" r="3" fill="var(--signal)"/>',
      '<circle cx="60" cy="32" r="24" stroke="currentColor" stroke-opacity="0.28" stroke-width="1.3"/><circle cx="60" cy="32" r="15" stroke="var(--signal)" stroke-width="2"/><circle cx="60" cy="32" r="5" fill="var(--signal)"/>',
      '<path d="M12 14H108M22 26H98M34 38H86M46 50H74" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.6" stroke-linecap="round"/><path d="M22 26H98" stroke="var(--signal)" stroke-width="2.4" stroke-linecap="round"/>'
    ];

    function setHint(text) {
      if (qsHoverHint && text) qsHoverHint.textContent = text;
    }

    function updateQsClock() {
      if (!qsLiveClock) return;
      try {
        var now = new Date();
        var fmt = new Intl.DateTimeFormat('id-ID', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(now).replace('.', ':');
        qsLiveClock.textContent = fmt + ' WIB';
      } catch (e) { }
    }

    function syncQuickTiles() {
      var isObsidian = document.documentElement.getAttribute('data-theme') === 'obsidian';
      if (qsThemeTile) {
        qsThemeTile.classList.toggle('is-active', isObsidian);
        qsThemeTile.setAttribute('aria-pressed', String(isObsidian));
      }
      if (qsThemeVal) qsThemeVal.textContent = isObsidian ? 'Obsidian' : 'Limestone';

      var navSoundBtn = document.getElementById('sound-toggle');
      var soundOn = navSoundBtn ? navSoundBtn.getAttribute('aria-pressed') === 'true' : false;
      var preset = window.RIZDATHA_AUDIO ? window.RIZDATHA_AUDIO.getPreset() : { name: 'Suara Pagi Kedai', sub: 'Ambien Pagi · 380Hz', freq: 380, pct: 66 };
      if (qsSoundTile) {
        qsSoundTile.classList.toggle('is-active', soundOn);
        qsSoundTile.setAttribute('aria-pressed', String(soundOn));
      }
      if (qsPlayIcon) qsPlayIcon.textContent = soundOn ? '❚❚' : '▶';
      if (qsEqBars) qsEqBars.classList.toggle('is-playing', soundOn);
      if (qsMediaCard) qsMediaCard.classList.toggle('is-playing', soundOn);
      if (qsSoundVal) qsSoundVal.textContent = (soundOn ? 'AKTIF · ' : 'MATI · ') + preset.freq + 'Hz';
      if (qsAudioTitle) qsAudioTitle.textContent = preset.name;
      if (qsAudioSub) qsAudioSub.textContent = preset.sub;
      if (qsAudioProgress) qsAudioProgress.style.width = preset.pct + '%';

      var curLang = (STORE && STORE.get('lang')) || document.documentElement.lang || 'id';
      if (qsLangTile && qsLangVal) {
        qsLangVal.textContent = LANG_LABELS[curLang] || curLang.toUpperCase();
      }

      if (qsParallaxTile) {
        qsParallaxTile.classList.toggle('is-active', !!qsPrefs.parallax);
        qsParallaxTile.setAttribute('aria-pressed', String(!!qsPrefs.parallax));
      }
      if (qsHudTile) {
        qsHudTile.classList.toggle('is-active', !!qsPrefs.hud);
        qsHudTile.setAttribute('aria-pressed', String(!!qsPrefs.hud));
      }
      if (qsIslandTile) {
        qsIslandTile.classList.toggle('is-active', !!qsPrefs.island);
        qsIslandTile.setAttribute('aria-pressed', String(!!qsPrefs.island));
      }
    }

    function applyFlowSpeed(val) {
      var clamped = Math.max(0, Math.min(150, parseInt(val, 10)));
      if (isNaN(clamped)) clamped = 100;
      qsPrefs.flowSpeed = clamped;
      var pct = Math.min(100, Math.max(0, (clamped / 150) * 100));
      if (qsFlowSlider) qsFlowSlider.value = String(clamped);
      if (qsFlowTrack) qsFlowTrack.style.setProperty('--flow-pct', pct.toFixed(1) + '%');
      if (qsFlowVal) qsFlowVal.textContent = clamped === 0 ? 'Jeda' : (clamped + '%');
      if (window.RIZDATHA_VISUALS && window.RIZDATHA_VISUALS.setFlowSpeed) {
        window.RIZDATHA_VISUALS.setFlowSpeed(clamped / 100);
      }
    }

    function applyTextScale(scaleStr) {
      var scale = String(scaleStr || '1');
      qsPrefs.textScale = scale;
      document.documentElement.style.fontSize = scale === '1' ? '' : (parseFloat(scale) * 16).toFixed(2) + 'px';
      var activeIdx = 1;
      qsScaleBtns.forEach(function (b) {
        var on = b.getAttribute('data-scale') === scale;
        if (on && b.getAttribute('data-idx')) activeIdx = parseInt(b.getAttribute('data-idx'), 10);
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      if (qsScaleCapsule) qsScaleCapsule.style.setProperty('--scale-idx', String(activeIdx));
    }

    function applyVisibilityAndMotionPrefs() {
      document.body.classList.toggle('hide-hud', !qsPrefs.hud);
      document.body.classList.toggle('hide-island', !qsPrefs.island);
      document.documentElement.classList.toggle('no-parallax', !qsPrefs.parallax);
      if (window.RIZDATHA_PARALLAX && window.RIZDATHA_PARALLAX.setEnabled) {
        window.RIZDATHA_PARALLAX.setEnabled(!!qsPrefs.parallax);
      }
    }

    if (settingsSwitcher && settingsTrigger && settingsPopover) {
      function setSettingsOpen(open) {
        settingsPopover.classList.toggle('is-open', open);
        settingsPopover.setAttribute('aria-hidden', String(!open));
        settingsTrigger.setAttribute('aria-expanded', String(open));
        if (open) {
          updateQsClock();
          syncQuickTiles();
          setHint('CONTROL CENTER · SIAP');
        }
      }

      settingsTrigger.addEventListener('click', function (e) {
        e.stopPropagation();
        setSettingsOpen(!settingsPopover.classList.contains('is-open'));
      });

      settingsPopover.addEventListener('click', function (e) {
        e.stopPropagation();
      });

      if (qsCloseBtn) {
        qsCloseBtn.addEventListener('click', function () {
          setSettingsOpen(false);
          settingsTrigger.focus();
        });
      }

      document.addEventListener('click', function (e) {
        if (!settingsSwitcher.contains(e.target)) setSettingsOpen(false);
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && settingsPopover.classList.contains('is-open')) {
          setSettingsOpen(false);
          settingsTrigger.focus();
        }
      });

      settingsPopover.addEventListener('pointerover', function (e) {
        var target = e.target.closest('[data-qs-hint]');
        if (target) setHint(target.getAttribute('data-qs-hint'));
      });

      settingsPopover.addEventListener('pointerleave', function () {
        setHint('CONTROL CENTER · SIAP');
      });

      if (qsFlowSlider) {
        qsFlowSlider.addEventListener('input', function () {
          applyFlowSpeed(qsFlowSlider.value);
          setHint('ALIRAN VISUAL · ' + (qsPrefs.flowSpeed === 0 ? 'JEDA' : qsPrefs.flowSpeed + '%'));
          saveQsPrefs();
        });
      }

      if (qsThemeTile) {
        qsThemeTile.addEventListener('click', function () {
          if (window.RIZDATHA_THEME && window.RIZDATHA_THEME.toggle) {
            window.RIZDATHA_THEME.toggle(qsThemeTile);
          } else {
            var tBtn = document.getElementById('theme-toggle');
            if (tBtn) tBtn.click();
          }
          setTimeout(function () {
            syncQuickTiles();
            var isObs = document.documentElement.getAttribute('data-theme') === 'obsidian';
            setHint('TEMA VISUAL · ' + (isObs ? 'OBSIDIAN' : 'LIMESTONE'));
          }, 30);
        });
      }

      if (qsSoundTile) {
        qsSoundTile.addEventListener('click', function () {
          if (window.RIZDATHA_AUDIO && window.RIZDATHA_AUDIO.toggle) {
            window.RIZDATHA_AUDIO.toggle();
          } else {
            var sBtn = document.getElementById('sound-toggle');
            if (sBtn) sBtn.click();
          }
          syncQuickTiles();
          var playingNow = window.RIZDATHA_AUDIO && window.RIZDATHA_AUDIO.isPlaying();
          setHint('AUDIO PAGI · ' + (playingNow ? 'DIPUTAR' : 'JEDA'));
        });
      }

      if (qsAudioPrev) {
        qsAudioPrev.addEventListener('click', function () {
          if (window.RIZDATHA_AUDIO && window.RIZDATHA_AUDIO.prevPreset) {
            var p = window.RIZDATHA_AUDIO.prevPreset();
            syncQuickTiles();
            setHint('PROFIL AUDIO · ' + p.name.toUpperCase());
          }
        });
      }

      if (qsAudioNext) {
        qsAudioNext.addEventListener('click', function () {
          if (window.RIZDATHA_AUDIO && window.RIZDATHA_AUDIO.nextPreset) {
            var p = window.RIZDATHA_AUDIO.nextPreset();
            syncQuickTiles();
            setHint('PROFIL AUDIO · ' + p.name.toUpperCase());
          }
        });
      }

      var navSoundBtnRef = document.getElementById('sound-toggle');
      if (navSoundBtnRef) {
        navSoundBtnRef.addEventListener('click', function () {
          setTimeout(syncQuickTiles, 20);
        });
      }

      if (qsLangTile) {
        qsLangTile.addEventListener('click', function () {
          var langOpts = Array.prototype.slice.call(document.querySelectorAll('#lang-popover .lang-opt'));
          if (!langOpts.length) return;
          var cur = (STORE && STORE.get('lang')) || document.documentElement.lang || 'id';
          var curIdx = langOpts.findIndex(function (o) { return o.getAttribute('data-lang') === cur; });
          var nextOpt = langOpts[(curIdx + 1) % langOpts.length];
          var nextCode = nextOpt ? nextOpt.getAttribute('data-lang') : 'id';
          if (window.RIZDATHA_I18N_SET) {
            window.RIZDATHA_I18N_SET(nextCode);
          } else if (nextOpt) {
            nextOpt.click();
          }
          syncQuickTiles();
          var nextLang = (STORE && STORE.get('lang')) || document.documentElement.lang || 'id';
          setHint('BAHASA · ' + (LANG_LABELS[nextLang] || nextLang).toUpperCase());
        });
      }

      if (qsParallaxTile) {
        qsParallaxTile.addEventListener('click', function () {
          qsPrefs.parallax = !qsPrefs.parallax;
          applyVisibilityAndMotionPrefs();
          saveQsPrefs();
          syncQuickTiles();
          setHint('PARALLAX 2D · ' + (qsPrefs.parallax ? 'AKTIF' : 'MATI'));
        });
      }

      if (qsHudTile) {
        qsHudTile.addEventListener('click', function () {
          qsPrefs.hud = !qsPrefs.hud;
          applyVisibilityAndMotionPrefs();
          saveQsPrefs();
          syncQuickTiles();
          setHint('TELEMETRI HUD · ' + (qsPrefs.hud ? 'TAMPIL' : 'TERSEMBUNYI'));
        });
      }

      if (qsIslandTile) {
        qsIslandTile.addEventListener('click', function () {
          qsPrefs.island = !qsPrefs.island;
          applyVisibilityAndMotionPrefs();
          saveQsPrefs();
          syncQuickTiles();
          setHint('PULAU STATUS · ' + (qsPrefs.island ? 'TAMPIL' : 'TERSEMBUNYI'));
        });
      }

      qsScaleBtns.forEach(function (b) {
        b.addEventListener('click', function () {
          applyTextScale(b.getAttribute('data-scale'));
          saveQsPrefs();
          setHint('SKALA TEKS · ' + b.textContent);
        });
      });

      if (qsCmdBtn) {
        qsCmdBtn.addEventListener('click', function () {
          setSettingsOpen(false);
          document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
        });
      }

      if (qsPulseBtn) {
        qsPulseBtn.addEventListener('click', function () {
          if (window.RIZDATHA_VISUALS && window.RIZDATHA_VISUALS.triggerPulse) {
            window.RIZDATHA_VISUALS.triggerPulse(0.55, 0.45);
          }
          setHint('PULSA · GELOMBANG KONTUR DIKIRIM');
        });
      }

      if (qsOrderBtn) {
        qsOrderBtn.addEventListener('click', function () {
          setSettingsOpen(false);
          var dest = document.getElementById('end-of-signal');
          if (dest) dest.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        });
      }

      if (qsResetBtn) {
        qsResetBtn.addEventListener('click', function () {
          qsPrefs = Object.assign({}, defaultQsPrefs);
          applyFlowSpeed(qsPrefs.flowSpeed);
          applyTextScale(qsPrefs.textScale);
          applyVisibilityAndMotionPrefs();
          selectHeroPattern(0);
          saveQsPrefs();
          syncQuickTiles();
          setHint('RESET · SETELAN KEMBALI DEFAULT');
          showToast('SETELAN DIKEMBALIKAN KE DEFAULT');
        });
      }

      if (STORE && STORE.on) {
        STORE.on('theme', syncQuickTiles);
        STORE.on('lang', syncQuickTiles);
      }

      applyFlowSpeed(qsPrefs.flowSpeed);
      applyTextScale(qsPrefs.textScale);
      applyVisibilityAndMotionPrefs();
      syncQuickTiles();
    }

    var patternBtns = Array.prototype.slice.call(document.querySelectorAll('.pattern-btn'));
    var patternModeName = document.getElementById('pattern-mode-name');
    var fluxReadout = document.getElementById('hero-flux-readout');
    var monolithTrigger = document.getElementById('hero-monolith-trigger');
    var originSection = document.getElementById('origin');
    var activePatternIdx = 0;

    function selectHeroPattern(p) {
      if (!patternBtns.length) return;
      activePatternIdx = ((p % patternBtns.length) + patternBtns.length) % patternBtns.length;
      var targetBtn = patternBtns[activePatternIdx];
      var name = targetBtn.getAttribute('data-name') || '';
      patternBtns.forEach(function (b, idx) {
        var on = idx === activePatternIdx;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (patternModeName && name) patternModeName.textContent = name;
      if (qsContourSvg && CONTOUR_SVGS[activePatternIdx]) {
        qsContourSvg.innerHTML = CONTOUR_SVGS[activePatternIdx];
      }
      if (fluxReadout) fluxReadout.textContent = 'FLUX 0' + (activePatternIdx + 1);
      if (window.RIZDATHA_VISUALS) {
        window.RIZDATHA_VISUALS.setPattern(activePatternIdx);
        window.RIZDATHA_VISUALS.triggerPulse(0.68, 0.46);
      }
      setHint('KONTUR 0' + (activePatternIdx + 1) + ' · ' + name);
    }

    if (qsContourWidget) {
      qsContourWidget.addEventListener('click', function (e) {
        if (e.target.closest('.pattern-btn')) return;
        selectHeroPattern(activePatternIdx + 1);
      });
    }

    patternBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = parseInt(btn.getAttribute('data-pattern'), 10) || 0;
        selectHeroPattern(p);
      });
    });

    if (monolithTrigger) {
      monolithTrigger.addEventListener('click', function () {
        selectHeroPattern(activePatternIdx + 1);
      });
      monolithTrigger.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectHeroPattern(activePatternIdx + 1);
        }
      });
    }

    if (originSection) {
      originSection.addEventListener('click', function (e) {
        if (e.target.closest('a, button, [role="button"]')) return;
        var rect = originSection.getBoundingClientRect();
        var nx = (e.clientX - rect.left) / Math.max(1, rect.width);
        var ny = (e.clientY - rect.top) / Math.max(1, rect.height);
        if (window.RIZDATHA_VISUALS && window.RIZDATHA_VISUALS.triggerPulse) {
          window.RIZDATHA_VISUALS.triggerPulse(nx, ny);
        }
      });
    }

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

      var current = '00 BERANDA';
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
      hudTime.textContent = new Date().toTimeString().slice(0, 8);
    }
    updateClock();
    setInterval(updateClock, 1000);
    updateScroll();
  }

  function initGlobalImageLock() {
    var root = document.documentElement;
    root.addEventListener('dragstart', function (e) {
      if (e.target && e.target.tagName === 'IMG') e.preventDefault();
    });
    root.addEventListener('selectstart', function (e) {
      if (e.target && e.target.tagName === 'IMG') e.preventDefault();
    });
  }

  function initLoadscreen() {
    var root = document.documentElement;
    var loader = document.getElementById('page-loader');
    if (!loader) {
      root.classList.remove('is-loading');
      return;
    }

    var canvas = document.getElementById('loader-wave-canvas');
    var arcEl = document.getElementById('loader-arc-progress');
    var barFillEl = document.getElementById('loader-bar-fill');
    var liquidBack = document.getElementById('loader-liquid-back');
    var liquidFront = document.getElementById('loader-liquid-front');
    var liquidLine = document.getElementById('loader-liquid-line');
    var strata1 = document.getElementById('loader-strata-1');
    var strata2 = document.getElementById('loader-strata-2');
    var strata3 = document.getElementById('loader-strata-3');
    var pctEl = document.getElementById('loader-pct');
    var phaseEl = document.getElementById('loader-phase');
    var skipBtn = document.getElementById('loader-skip');
    var curtainPath = document.getElementById('loader-curtain-path');
    var ARC_CIRC = 578.05;

    var PHASES = [
      { min: 0, text: 'MENYALAKAN TUNGKU' },
      { min: 30, text: 'MENGULEK SAMBAL' },
      { min: 60, text: 'MENYEDUH KOPI' },
      { min: 90, text: 'SIAP DISAJIKAN' }
    ];

    var rafId = 0;
    var running = false;
    var exiting = false;
    var exitScheduled = false;
    var failSafeTimer = 0;
    var assetsReady = document.readyState === 'complete';
    var startTime = performance.now();
    var exitStartTime = 0;
    var progress = 0;
    var pointerX = 0.5;
    var pointerY = 0.5;
    var targetX = 0.5;
    var targetY = 0.5;
    var slosh = 0;
    var ripples = [];

    if (!assetsReady) {
      window.addEventListener('load', function () { assetsReady = true; }, { once: true });
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { assetsReady = true; });
    }

    function padPct(n) {
      var v = Math.max(0, Math.min(100, Math.round(n)));
      if (v < 10) return '00' + v + '%';
      if (v < 100) return '0' + v + '%';
      return '100%';
    }

    function buildWaveLine(waterY, t, amp, tilt, freq, speed, phaseOffset) {
      var d = '';
      for (var x = 40; x <= 180; x += 10) {
        var nx = (x - 40) / 140;
        var y = waterY + (nx - 0.5) * tilt +
          Math.sin(nx * freq + t * speed + phaseOffset) * amp +
          Math.cos(nx * (freq * 0.55) - t * (speed * 0.65) + phaseOffset) * (amp * 0.35);
        d += (x === 40 ? 'M ' : ' L ') + x + ' ' + y.toFixed(1);
      }
      return d;
    }

    function updateLiquidD(t, p) {
      if (arcEl) {
        arcEl.style.strokeDashoffset = (ARC_CIRC * (1 - p)).toFixed(2);
      }
      if (barFillEl) {
        barFillEl.style.width = (p * 100).toFixed(1) + '%';
      }
      if (!liquidFront || !liquidBack || !liquidLine) return;

      var waterY = 168 - p * 136;
      var amp = reducedMotion ? 0 : (3.4 + slosh) * (1 - p * 0.35);
      var tilt = (pointerX - 0.5) * 8;

      var frontLine = buildWaveLine(waterY, t, amp, tilt, 5.2, 3.6, 0);
      var backLine = buildWaveLine(waterY + 2, t, amp * 0.9, -tilt * 0.6, 4.4, -2.9, 1.3);

      liquidFront.setAttribute('d', frontLine + ' L 180 180 L 40 180 Z');
      liquidBack.setAttribute('d', backLine + ' L 180 180 L 40 180 Z');
      liquidLine.setAttribute('d', frontLine);

      if (strata1) strata1.setAttribute('d', buildWaveLine(waterY + 18, t, amp * 0.85, tilt * 0.5, 4.8, 2.7, 1.1));
      if (strata2) strata2.setAttribute('d', buildWaveLine(waterY + 38, t, amp * 0.95, -tilt * 0.4, 5.6, -2.4, 2.4));
      if (strata3) strata3.setAttribute('d', buildWaveLine(waterY + 58, t, amp * 0.75, tilt * 0.3, 4.2, 2.1, 3.7));
    }

    function updateCurtainWave(t, exitProgress) {
      if (!curtainPath) return;
      var bell = Math.sin(Math.min(1, Math.max(0, exitProgress)) * Math.PI);
      var base = 24 + bell * 62;
      var amp = (14 + bell * 46) * (reducedMotion ? 0 : 1);
      var y0 = base + Math.sin(t * 7.5) * amp;
      var yMid = base + Math.sin(t * 7.5 + 1.8) * amp;
      var yEnd = base + Math.sin(t * 7.5 + 3.4) * amp;
      var c1y = base + amp * 1.45 * Math.cos(t * 6.2);
      var d = 'M0 0 L1440 0 L1440 ' + yEnd.toFixed(1) +
        ' Q1080 ' + (base + c1y).toFixed(1) + ' 720 ' + yMid.toFixed(1) +
        ' T0 ' + y0.toFixed(1) + ' Z';
      curtainPath.setAttribute('d', d);
    }

    function drawBgWaves(t) {
      if (!canvas) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = window.innerWidth;
      var h = window.innerHeight;
      var cw = Math.max(1, Math.floor(w * dpr));
      var ch = Math.max(1, Math.floor(h * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      var ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      var cs = window.getComputedStyle ? window.getComputedStyle(root) : null;
      var signalColor = (cs && cs.getPropertyValue('--signal').trim()) || '#E63900';
      var isDark = root.getAttribute('data-theme') === 'obsidian';
      var lineStroke = isDark ? 'rgba(180, 190, 183, 0.14)' : 'rgba(23, 20, 18, 0.09)';

      var lines = 7;
      for (var l = 0; l < lines; l++) {
        var baseY = h * (0.14 + l * 0.12);
        var isAccent = l === 3;
        ctx.beginPath();
        ctx.strokeStyle = isAccent ? signalColor : lineStroke;
        ctx.globalAlpha = isAccent ? 0.24 : 1;
        ctx.lineWidth = isAccent ? 1.2 : 0.95;

        var step = w < 768 ? 22 : 16;
        for (var x = 0; x <= w + step; x += step) {
          var nx = x / Math.max(1, w);
          var dx = nx - pointerX;
          var dy = (baseY / Math.max(1, h)) - pointerY;
          var dist = Math.sqrt(dx * dx + dy * dy);
          var pull = Math.exp(-dist * dist * 14) * (pointerY - 0.5) * 56;
          var arch = Math.sin(nx * Math.PI) * ((l - 3) * 14);
          var y = baseY + arch +
            Math.sin(nx * (4.2 + l * 0.35) + t * (0.75 + l * 0.15) + l * 1.1) * (14 + l * 2.5) +
            Math.cos(nx * 2.6 - t * 0.6 + l) * 8 +
            pull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      for (var r = ripples.length - 1; r >= 0; r--) {
        var rp = ripples[r];
        var age = (performance.now() - rp.born) * 0.001;
        if (age > 0.95) {
          ripples.splice(r, 1);
          continue;
        }
        var rad = age * 260;
        ctx.beginPath();
        ctx.strokeStyle = signalColor;
        ctx.globalAlpha = Math.max(0, 0.45 * (1 - age / 0.95));
        ctx.lineWidth = 1.2;
        ctx.arc(rp.x, rp.y, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function finishExit() {
      loader.hidden = true;
      loader.classList.remove('is-exiting');
      root.classList.remove('is-loading');
      running = false;
      exiting = false;
      exitScheduled = false;
      clearTimeout(failSafeTimer);
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    }

    function triggerExit() {
      if (exiting) return;
      exiting = true;
      progress = 1;
      if (pctEl) pctEl.textContent = '100%';
      if (phaseEl) phaseEl.textContent = 'SIAP DISAJIKAN';
      if (skipBtn) skipBtn.hidden = true;
      updateLiquidD((performance.now() - startTime) * 0.001, 1);

      exitStartTime = performance.now();
      loader.classList.add('is-exiting');

      setTimeout(function () {
        root.classList.remove('is-loading');
      }, reducedMotion ? 60 : 380);

      setTimeout(finishExit, reducedMotion ? 240 : 920);
    }

    function tick(now) {
      if (!running) return;
      var elapsed = now - startTime;
      var t = elapsed * 0.001;

      pointerX += (targetX - pointerX) * 0.1;
      pointerY += (targetY - pointerY) * 0.1;
      slosh *= 0.93;

      if (!exiting) {
        var readyGate = assetsReady || elapsed > 2100;
        var cap = readyGate ? 1 : 0.86;
        var easeTarget = readyGate
          ? Math.min(1, progress + 0.055)
          : Math.min(cap, (elapsed / 1150) * 0.86);
        progress += (easeTarget - progress) * 0.14;
        if (readyGate && elapsed >= 1050 && progress > 0.985) progress = 1;
        if (reducedMotion && readyGate) progress = 1;

        var pctNum = Math.round(progress * 100);
        if (pctEl) pctEl.textContent = padPct(pctNum);

        if (phaseEl) {
          var currentPhase = PHASES[0].text;
          for (var i = 0; i < PHASES.length; i++) {
            if (pctNum >= PHASES[i].min) currentPhase = PHASES[i].text;
          }
          phaseEl.textContent = currentPhase;
        }

        if (skipBtn && pctNum >= 35 && skipBtn.hidden) {
          skipBtn.hidden = false;
        }

        updateLiquidD(t, progress);
        drawBgWaves(t);

        if (progress >= 1 && !exitScheduled) {
          exitScheduled = true;
          setTimeout(triggerExit, reducedMotion ? 20 : 110);
        }
      } else {
        var exitElapsed = now - exitStartTime;
        var exitP = Math.min(1, exitElapsed / 880);
        updateCurtainWave(t, exitP);
        drawBgWaves(t);
      }

      if (running) rafId = requestAnimationFrame(tick);
    }

    function startLoader(isReplay) {
      if (running) return;
      loader.hidden = false;
      loader.classList.remove('is-exiting');
      root.classList.add('is-loading');
      if (skipBtn) skipBtn.hidden = true;
      startTime = performance.now();
      exiting = false;
      exitScheduled = false;
      progress = isReplay ? 0.05 : 0;
      slosh = isReplay ? 4 : 0;
      ripples = [];
      if (isReplay) assetsReady = true;
      running = true;
      clearTimeout(failSafeTimer);
      failSafeTimer = setTimeout(function () {
        if (running && !exiting) {
          assetsReady = true;
          triggerExit();
        }
      }, 3200);
      updateCurtainWave(0, 0);
      rafId = requestAnimationFrame(tick);
    }

    loader.addEventListener('pointermove', function (e) {
      targetX = e.clientX / Math.max(1, window.innerWidth);
      targetY = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    loader.addEventListener('pointerdown', function (e) {
      if (e.target.closest('#loader-skip')) return;
      targetX = e.clientX / Math.max(1, window.innerWidth);
      targetY = e.clientY / Math.max(1, window.innerHeight);
      slosh = Math.min(10, slosh + 5.5);
      ripples.push({ x: e.clientX, y: e.clientY, born: performance.now() });
      if (!exiting && progress < 0.94) {
        progress = Math.min(0.95, progress + 0.18);
      }
    });

    if (skipBtn) {
      skipBtn.addEventListener('click', function () {
        assetsReady = true;
        triggerExit();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!running || exiting) return;
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        assetsReady = true;
        triggerExit();
      }
    });

    window.RIZDATHA_LOADER = {
      replay: function () {
        if (window.scrollY > 10) window.scrollTo({ top: 0, behavior: 'auto' });
        startLoader(true);
      }
    };

    startLoader(false);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLoadscreen();
    initGlobalImageLock();
    renderCapabilities();
    renderTodayMenu();
    renderSystems();
    renderStats();
    initTransmissions();
    initStories();
    initCalendar();
    initMemoriesDeck();
    initAmbientSound();
    initI18n();
    initThemeSwitcher();
    initSmartScrollbar();
    initCommandPalette();
    initMagneticButtons();
    initCopyTelemetry();
    initInteractiveMap();
    initDynamicIsland();
    initReviewPopup();
    initInstagram();
    initContextMenu();
    initNavbarAndForm();
    initHud();
    if (window.RIZDATHA_VISUALS) window.RIZDATHA_VISUALS.init();
    if (window.RIZDATHA_PARALLAX) window.RIZDATHA_PARALLAX.init();
  });

  function initContextMenu() {
    var menu = document.getElementById('ctx-menu');
    if (!menu) return;
    menu.hidden = false;
    var selectedText = '';

    function closeMenu() {
      menu.classList.remove('is-open');
    }

    document.addEventListener('contextmenu', function (e) {
      if (e.shiftKey || e.target.closest('input, textarea, iframe')) return;
      e.preventDefault();
      selectedText = (window.getSelection ? window.getSelection().toString() : '').trim();

      var mw = 280;
      var mh = Math.min(menu.scrollHeight || 480, window.innerHeight - 24);
      var x = Math.min(e.clientX, window.innerWidth - mw - 12);
      var y = Math.min(e.clientY, window.innerHeight - mh - 12);
      menu.style.left = Math.max(12, x) + 'px';
      menu.style.top = Math.max(12, y) + 'px';
      menu.classList.add('is-open');
    });

    menu.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-ctx]');
      if (!btn) return;
      var act = btn.getAttribute('data-ctx');
      closeMenu();
      if (act === 'copy') {
        var toCopy = selectedText || '-6.993000, 110.326306 (Kedai Rizdatha)';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(toCopy).then(function () { showToast('DISALIN: ' + toCopy.slice(0, 32)); });
        }
      } else if (act === 'nav') {
        var target = btn.getAttribute('data-target');
        if (target) location.hash = target;
      } else if (act === 'review') {
        var fab = document.getElementById('review-fab');
        if (fab) fab.click();
      } else if (act === 'theme') {
        var tBtn = document.getElementById('theme-toggle');
        if (tBtn) tBtn.click();
      } else if (act === 'sound') {
        var sBtn = document.getElementById('sound-toggle');
        if (sBtn) sBtn.click();
      } else if (act === 'cmd') {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
      } else if (act === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (act === 'reload') {
        location.reload();
      }
    });

    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target)) closeMenu();
    });
    window.addEventListener('scroll', closeMenu, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }
})();
