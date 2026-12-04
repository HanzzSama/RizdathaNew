(function () {
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var state = {
    pattern: 0,
    pointerX: 0.5,
    pointerY: 0.5,
    storyVisual: 'atlas',
    visibleMap: new WeakMap()
  };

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

  function fieldValue(nx, ny, t, pattern) {
    if (pattern === 0) {
      return smoothNoise(nx * 3.2 + t * 0.12, ny * 3.2 - t * 0.08) * 0.7 +
             smoothNoise(nx * 6.5 - t * 0.1, ny * 6.5) * 0.3;
    }
    if (pattern === 1) {
      var dx = nx - 0.5;
      var dy = ny - 0.5;
      var dist = Math.sqrt(dx * dx + dy * dy);
      return 0.5 + 0.5 * Math.sin(dist * 14 - t * 0.6) * 0.4 + smoothNoise(nx * 4, ny * 4) * 0.4;
    }
    if (pattern === 2) {
      return 0.5 + 0.25 * Math.sin(nx * 10 + t * 0.4) * Math.cos(ny * 10 - t * 0.3) +
             smoothNoise(nx * 5, ny * 5) * 0.35;
    }
    var terrace = smoothNoise(nx * 2.6 + t * 0.08, ny * 2.6);
    return Math.floor(terrace * 8) / 8 + smoothNoise(nx * 8, ny * 8) * 0.12;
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

  function drawContours(ctx, w, h, cols, rows, levels, t, pattern, strokeStyle) {
    var cw = w / cols;
    var ch = h / rows;
    var grid = [];
    for (var y = 0; y <= rows; y++) {
      grid[y] = [];
      for (var x = 0; x <= cols; x++) {
        grid[y][x] = fieldValue(x / cols, y / rows, t, pattern);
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

    observeVisibility([heroContour, heroOrb, heroParticles, channelCanvas, storyCanvas]);

    var particles = [];
    var pCount = window.innerWidth < 768 ? 14 : 24;
    for (var i = 0; i < pCount; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        r: 1 + Math.random() * 1.5,
        vx: (Math.random() - 0.5) * 0.0004,
        vy: (Math.random() - 0.5) * 0.0004
      });
    }

    var start = performance.now();

    function render(now) {
      if (!document.hidden) {
        var t = reducedMotion ? 0 : (now - start) * 0.001;
        var mobile = window.innerWidth < 768;

        if (heroContour && state.visibleMap.get(heroContour)) {
          var hc = resizeCanvas(heroContour);
          var ctx = heroContour.getContext('2d');
          ctx.setTransform(hc.dpr, 0, 0, hc.dpr, 0, 0);
          ctx.clearRect(0, 0, hc.w, hc.h);
          drawContours(ctx, hc.w, hc.h, mobile ? 24 : 44, mobile ? 14 : 24, [0.25, 0.38, 0.5, 0.62, 0.75], t, state.pattern, 'rgba(190, 178, 162, 0.28)');
        }

        if (heroOrb && state.visibleMap.get(heroOrb)) {
          var ho = resizeCanvas(heroOrb);
          var octx = heroOrb.getContext('2d');
          octx.setTransform(ho.dpr, 0, 0, ho.dpr, 0, 0);
          octx.clearRect(0, 0, ho.w, ho.h);

          var px = (state.pointerX - 0.5) * 6;
          var py = (state.pointerY - 0.5) * 6;
          var padX = ho.w * 0.08;
          var padY = ho.h * 0.05;
          var w = ho.w - padX * 2;
          var h = ho.h - padY * 2;
          var r = h * 0.5;

          octx.save();
          octx.translate(px, py);
          octx.beginPath();
          octx.moveTo(padX, padY);
          octx.lineTo(padX + w * 0.42, padY);
          octx.arc(padX + w * 0.42, padY + r, r, -Math.PI / 2, Math.PI / 2);
          octx.lineTo(padX, padY + h);
          octx.closePath();
          octx.fillStyle = '#E63900';
          octx.fill();

          octx.clip();
          drawContours(octx, ho.w, ho.h, 12, 12, [0.3, 0.45, 0.6, 0.75], t * 1.4, state.pattern, 'rgba(255, 255, 255, 0.55)');
          octx.restore();
        }

        if (heroParticles && state.visibleMap.get(heroParticles)) {
          var hp = resizeCanvas(heroParticles);
          var pctx = heroParticles.getContext('2d');
          pctx.setTransform(hp.dpr, 0, 0, hp.dpr, 0, 0);
          pctx.clearRect(0, 0, hp.w, hp.h);
          pctx.fillStyle = 'rgba(23, 20, 18, 0.22)';
          for (var p = 0; p < particles.length; p++) {
            var pt = particles[p];
            if (!reducedMotion) {
              pt.x = (pt.x + pt.vx + 1) % 1;
              pt.y = (pt.y + pt.vy + 1) % 1;
            }
            pctx.beginPath();
            pctx.arc(pt.x * hp.w, pt.y * hp.h, pt.r, 0, Math.PI * 2);
            pctx.fill();
          }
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
            chctx.strokeStyle = c === 2 ? 'rgba(230, 57, 0, 0.45)' : 'rgba(255, 255, 255, 0.12)';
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

      if (!reducedMotion) {
        requestAnimationFrame(render);
      }
    }

    requestAnimationFrame(render);
  }

  window.RIZDATHA_VISUALS = {
    init: initVisuals,
    setPattern: function (idx) { state.pattern = idx; },
    setPointer: function (nx, ny) { state.pointerX = nx; state.pointerY = ny; },
    setStoryVisual: function (v) { state.storyVisual = v; }
  };
})();
