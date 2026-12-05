(function () {
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var state = {
    pattern: 0,
    pointerX: 0.5,
    pointerY: 0.5,
    storyVisual: 'atlas',
    flowSpeed: 1,
    phase: 0,
    ripples: [],
    visibleMap: new WeakMap()
  };

  var cachedSignal = '#E63900';
  var cachedIsDark = false;
  var wakeRender = null;

  function refreshThemeCache() {
    cachedIsDark = document.documentElement.getAttribute('data-theme') === 'obsidian';
    if (!window.getComputedStyle) {
      cachedSignal = cachedIsDark ? '#84A98C' : '#E63900';
      return;
    }
    var val = window.getComputedStyle(document.documentElement).getPropertyValue('--signal').trim();
    cachedSignal = val || (cachedIsDark ? '#84A98C' : '#E63900');
  }

  function hash2(ix, iy) {
    var n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function smoothNoise(x, y) {
    var ix = Math.floor(x);
    var iy = Math.floor(y);
    var fx = x - ix;
    var fy = y - iy;
    var ux = fx * fx * (3 - 2 * fx);
    var uy = fy * fy * (3 - 2 * fy);

    var a = hash2(ix, iy);
    var b = hash2(ix + 1, iy);
    var c = hash2(ix, iy + 1);
    var d = hash2(ix + 1, iy + 1);

    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }

  function fieldValue(nx, ny, t, pattern, withPointer) {
    var val = 0;
    if (pattern === 0) {
      val = smoothNoise(nx * 3.2 + t * 0.14, ny * 3.2 - t * 0.09) * 0.7 +
            smoothNoise(nx * 6.5 - t * 0.11, ny * 6.5) * 0.3;
    } else if (pattern === 1) {
      var dx = nx - 0.5;
      var dy = ny - 0.5;
      var dist = Math.sqrt(dx * dx + dy * dy);
      val = 0.5 + 0.5 * Math.sin(dist * 14 - t * 0.65) * 0.4 + smoothNoise(nx * 4, ny * 4) * 0.4;
    } else if (pattern === 2) {
      val = 0.5 + 0.25 * Math.sin(nx * 10 + t * 0.45) * Math.cos(ny * 10 - t * 0.35) +
            smoothNoise(nx * 5, ny * 5) * 0.35;
    } else {
      var terrace = smoothNoise(nx * 2.6 + t * 0.1, ny * 2.6);
      val = Math.floor(terrace * 8) / 8 + smoothNoise(nx * 8, ny * 8) * 0.12;
    }

    if (withPointer && !reducedMotion) {
      var pdx = nx - state.pointerX;
      var pdy = ny - state.pointerY;
      var pd2 = pdx * pdx + pdy * pdy;
      val += Math.exp(-pd2 * 26) * 0.14;

      for (var r = 0; r < state.ripples.length; r++) {
        var rp = state.ripples[r];
        var age = t - rp.start;
        if (age < 0 || age > 1.5) continue;
        var rdx = nx - rp.x;
        var rdy = ny - rp.y;
        var rdist = Math.sqrt(rdx * rdx + rdy * rdy);
        var ring = Math.exp(-Math.pow((rdist - age * 0.45) * 14, 2)) * (1 - age / 1.5) * 0.18;
        val += Math.sin(rdist * 24 - age * 8) * ring;
      }
    }
    return val;
  }

  function resizeCanvas(canvas) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(1, Math.floor(rect.width * dpr));
    var h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    return { w: rect.width, h: rect.height, dpr: dpr };
  }

  function drawContours(ctx, w, h, cols, rows, levels, t, pattern, strokeStyle, withPointer) {
    var cw = w / cols;
    var ch = h / rows;
    var grid = [];
    for (var y = 0; y <= rows; y++) {
      grid[y] = [];
      for (var x = 0; x <= cols; x++) {
        grid[y][x] = fieldValue(x / cols, y / rows, t, pattern, withPointer);
      }
    }

    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (var l = 0; l < levels.length; l++) {
      var thresh = levels[l];
      ctx.beginPath();
      for (var gy = 0; gy < rows; gy++) {
        for (var gx = 0; gx < cols; gx++) {
          var v0 = grid[gy][gx];
          var v1 = grid[gy][gx + 1];
          var v2 = grid[gy + 1][gx + 1];
          var v3 = grid[gy + 1][gx];

          var idx = 0;
          if (v0 >= thresh) idx |= 8;
          if (v1 >= thresh) idx |= 4;
          if (v2 >= thresh) idx |= 2;
          if (v3 >= thresh) idx |= 1;
          if (idx === 0 || idx === 15) continue;

          var x0 = gx * cw;
          var y0 = gy * ch;
          var top = [x0 + cw * ((thresh - v0) / (v1 - v0 || 0.0001)), y0];
          var right = [x0 + cw, y0 + ch * ((thresh - v1) / (v2 - v1 || 0.0001))];
          var bottom = [x0 + cw * ((thresh - v3) / (v2 - v3 || 0.0001)), y0 + ch];
          var left = [x0, y0 + ch * ((thresh - v0) / (v3 - v0 || 0.0001))];

          var segs = [];
          if (idx === 1 || idx === 14) segs.push([left, bottom]);
          else if (idx === 2 || idx === 13) segs.push([bottom, right]);
          else if (idx === 3 || idx === 12) segs.push([left, right]);
          else if (idx === 4 || idx === 11) segs.push([top, right]);
          else if (idx === 5) { segs.push([left, top]); segs.push([bottom, right]); }
          else if (idx === 6 || idx === 9) segs.push([top, bottom]);
          else if (idx === 7 || idx === 8) segs.push([left, top]);
          else if (idx === 10) { segs.push([left, bottom]); segs.push([top, right]); }

          for (var s = 0; s < segs.length; s++) {
            ctx.moveTo(segs[s][0][0], segs[s][0][1]);
            ctx.lineTo(segs[s][1][0], segs[s][1][1]);
          }
        }
      }
      ctx.stroke();
    }
  }

  function observeVisibility(elements) {
    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (el) { if (el) state.visibleMap.set(el, true); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        state.visibleMap.set(entry.target, entry.isIntersecting);
      });
    }, { threshold: 0.02 });
    elements.forEach(function (el) {
      if (el) {
        state.visibleMap.set(el, true);
        io.observe(el);
      }
    });
  }

  function initVisuals() {
    var heroContour = document.getElementById('hero-contour-canvas');
    var heroOrb = document.getElementById('hero-orb-canvas');
    var heroParticles = document.getElementById('hero-particle-canvas');
    var channelCanvas = document.getElementById('channel-canvas');
    var storyCanvas = document.getElementById('story-canvas');
    var storyViewer = document.getElementById('story-viewer');
    var wmLeft = document.querySelector('.wm-left');
    var wmRight = document.querySelector('.wm-right');

    observeVisibility([heroContour, heroOrb, heroParticles, channelCanvas, storyCanvas]);

    var particles = [];
    var pCount = window.innerWidth < 768 ? 16 : 30;
    for (var i = 0; i < pCount; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        r: 1 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.00035,
        vy: -(0.00018 + Math.random() * 0.00035),
        accent: i % 4 === 0
      });
    }

    state.startTime = performance.now();
    var lastFrame = state.startTime;
    var rafId = 0;

    refreshThemeCache();
    if (window.RIZDATHA_STORE && window.RIZDATHA_STORE.on) {
      window.RIZDATHA_STORE.on('theme', function () {
        refreshThemeCache();
        if (wakeRender) wakeRender();
      });
    }

    function scheduleFrame() {
      if (!rafId && !reducedMotion && !document.hidden) {
        rafId = requestAnimationFrame(render);
      }
    }

    wakeRender = function () {
      lastFrame = performance.now();
      scheduleFrame();
    };

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) {
        lastFrame = performance.now();
        scheduleFrame();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    });

    function render(now) {
      rafId = 0;
      if (!document.hidden) {
        var dt = Math.min(0.05, Math.max(0, (now - lastFrame) * 0.001));
        lastFrame = now;
        if (!reducedMotion) state.phase += dt * state.flowSpeed;
        var t = reducedMotion ? 0 : state.phase;
        var mobile = window.innerWidth < 768;
        var signalColor = cachedSignal;
        var isDark = cachedIsDark;

        for (var r = state.ripples.length - 1; r >= 0; r--) {
          if (t - state.ripples[r].start > 1.55) {
            state.ripples.splice(r, 1);
          }
        }

        if (!reducedMotion && !mobile) {
          var wx = (state.pointerX - 0.5) * 18;
          var wy = (state.pointerY - 0.5) * 12;
          if (wmLeft) wmLeft.style.transform = 'translate(' + (-wx).toFixed(1) + 'px, ' + (-wy).toFixed(1) + 'px)';
          if (wmRight) wmRight.style.transform = 'translate(' + wx.toFixed(1) + 'px, ' + wy.toFixed(1) + 'px)';
        }

        if (heroContour && state.visibleMap.get(heroContour)) {
          var hc = resizeCanvas(heroContour);
          var ctx = heroContour.getContext('2d');
          ctx.setTransform(hc.dpr, 0, 0, hc.dpr, 0, 0);
          ctx.clearRect(0, 0, hc.w, hc.h);
          drawContours(ctx, hc.w, hc.h, mobile ? 24 : 44, mobile ? 14 : 24, [0.25, 0.38, 0.5, 0.62, 0.75], t, state.pattern, isDark ? 'rgba(180, 190, 183, 0.16)' : 'rgba(182, 170, 154, 0.3)', true);
        }

        if (heroOrb && state.visibleMap.get(heroOrb)) {
          var ho = resizeCanvas(heroOrb);
          var octx = heroOrb.getContext('2d');
          octx.setTransform(ho.dpr, 0, 0, ho.dpr, 0, 0);
          octx.clearRect(0, 0, ho.w, ho.h);

          var px = (state.pointerX - 0.5) * 10;
          var py = (state.pointerY - 0.5) * 10;
          var padX = ho.w * 0.1;
          var padY = ho.h * 0.08;
          var w = ho.w - padX * 2;
          var h = ho.h - padY * 2;
          var rad = h * 0.5;
          var breathe = reducedMotion ? 1 : (1 + Math.sin(t * 1.4) * 0.015);

          octx.save();
          octx.translate(ho.w * 0.5 + px, ho.h * 0.5 + py);
          octx.scale(breathe, breathe);
          octx.translate(-ho.w * 0.5, -ho.h * 0.5);

          // Delicate counter-rotating partial arc halo around the monolith
          octx.beginPath();
          octx.arc(ho.w * 0.5, ho.h * 0.5, Math.min(w, h) * 0.49, -0.45 + t * 0.35, 1.35 + t * 0.35);
          octx.strokeStyle = isDark ? 'rgba(242, 243, 238, 0.22)' : 'rgba(23, 20, 18, 0.22)';
          octx.lineWidth = 1.25;
          octx.stroke();

          // Asymmetric sculpted "D" monolith
          octx.beginPath();
          octx.moveTo(padX, padY);
          octx.lineTo(padX + w * 0.42, padY);
          octx.arc(padX + w * 0.42, padY + rad, rad, -Math.PI / 2, Math.PI / 2);
          octx.lineTo(padX, padY + h);
          octx.closePath();
          octx.fillStyle = signalColor;
          octx.fill();

          octx.clip();
          drawContours(octx, ho.w, ho.h, 14, 14, [0.28, 0.44, 0.6, 0.76], t * 1.5, state.pattern, 'rgba(255, 255, 255, 0.58)', false);
          octx.restore();
        }

        if (heroParticles && state.visibleMap.get(heroParticles)) {
          var hp = resizeCanvas(heroParticles);
          var pctx = heroParticles.getContext('2d');
          pctx.setTransform(hp.dpr, 0, 0, hp.dpr, 0, 0);
          pctx.clearRect(0, 0, hp.w, hp.h);
          for (var p = 0; p < particles.length; p++) {
            var pt = particles[p];
            if (!reducedMotion && state.flowSpeed > 0) {
              var sway = Math.sin(t * 0.9 + p) * 0.00018 * state.flowSpeed;
              pt.x = (pt.x + pt.vx * state.flowSpeed + sway + 1) % 1;
              pt.y = (pt.y + pt.vy * state.flowSpeed + 1) % 1;
            }
            pctx.fillStyle = pt.accent ? signalColor : (isDark ? 'rgba(242, 243, 238, 0.18)' : 'rgba(23, 20, 18, 0.2)');
            pctx.globalAlpha = pt.accent ? 0.52 : 1;
            pctx.beginPath();
            pctx.arc(pt.x * hp.w, pt.y * hp.h, pt.r, 0, Math.PI * 2);
            pctx.fill();
          }
          pctx.globalAlpha = 1;
        }

        if (channelCanvas && state.visibleMap.get(channelCanvas)) {
          var ch = resizeCanvas(channelCanvas);
          var chctx = channelCanvas.getContext('2d');
          chctx.setTransform(ch.dpr, 0, 0, ch.dpr, 0, 0);
          chctx.clearRect(0, 0, ch.w, ch.h);
          var ccx = ch.w * 0.78;
          var ccy = ch.h * 0.5;
          for (var c = 1; c <= 5; c++) {
            chctx.beginPath();
            chctx.strokeStyle = c === 2 ? (isDark ? 'rgba(132, 169, 140, 0.45)' : 'rgba(230, 57, 0, 0.45)') : 'rgba(255, 255, 255, 0.12)';
            chctx.arc(ccx, ccy, c * 42 + Math.sin(t + c) * 4, 0, Math.PI * 2);
            chctx.stroke();
          }
        }

        if (storyCanvas && storyViewer && storyViewer.classList.contains('is-open') && !storyCanvas.hidden) {
          var stc = resizeCanvas(storyCanvas);
          var stctx = storyCanvas.getContext('2d');
          stctx.setTransform(stc.dpr, 0, 0, stc.dpr, 0, 0);
          stctx.clearRect(0, 0, stc.w, stc.h);
          drawContours(stctx, stc.w, stc.h, 20, 14, [0.3, 0.45, 0.6, 0.75], t, 0, 'rgba(230, 57, 0, 0.75)');
        }
      }

      if (!reducedMotion && !document.hidden && (state.flowSpeed > 0 || state.ripples.length > 0)) {
        scheduleFrame();
      }
    }

    scheduleFrame();
  }

  window.RIZDATHA_VISUALS = {
    init: initVisuals,
    setPattern: function (idx) { state.pattern = idx; if (wakeRender) wakeRender(); },
    setPointer: function (nx, ny) { state.pointerX = nx; state.pointerY = ny; if (wakeRender) wakeRender(); },
    setFlowSpeed: function (mult) {
      state.flowSpeed = Math.max(0, Math.min(2, Number(mult) || 0));
      if (state.flowSpeed > 0 && wakeRender) wakeRender();
    },
    setStoryVisual: function (v) { state.storyVisual = v; },
    triggerPulse: function (nx, ny) {
      if (reducedMotion) return;
      state.ripples.push({
        x: typeof nx === 'number' ? nx : 0.65,
        y: typeof ny === 'number' ? ny : 0.45,
        start: state.phase
      });
      if (wakeRender) wakeRender();
    }
  };
})();
