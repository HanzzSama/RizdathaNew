(function () {
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var state = {
    pattern: 0,
    pointerX: 0.5,
    pointerY: 0.5,
    scrollProgress: 0,
    sliceSpread: 0,
    waveFreq: 2.2,
    waveAmp: 0.72,
    labFreq: 3.0,
    labAmp: 0.6,
    labDens: 5,
    storyVisual: 'atlas',
    visibleMap: new WeakMap()
  };

  // Simple deterministic 2D value noise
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

  // Marching squares contour drawer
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
      elements.forEach(function (el) { state.visibleMap.set(el, true); });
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
    var sliceCanvas = document.getElementById('slice-canvas');
    var channelCanvas = document.getElementById('channel-canvas');
    var oscCanvas = document.getElementById('oscilloscope-canvas');
    var labCanvas = document.getElementById('lab-canvas');
    var storyCanvas = document.getElementById('story-canvas');
    var sysCanvases = Array.prototype.slice.call(document.querySelectorAll('.system-canvas'));

    var allCanvases = [heroContour, heroOrb, heroParticles, sliceCanvas, channelCanvas, oscCanvas, labCanvas, storyCanvas].concat(sysCanvases);
    observeVisibility(allCanvases);

    var particles = [];
    for (var i = 0; i < 28; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        r: 1 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.0004,
        vy: (Math.random() - 0.5) * 0.0004
      });
    }

    var start = performance.now();

    function render(now) {
      var t = reducedMotion ? 0 : (now - start) * 0.001;

      if (heroContour && state.visibleMap.get(heroContour)) {
        var hc = resizeCanvas(heroContour);
        var ctx = heroContour.getContext('2d');
        ctx.setTransform(hc.dpr, 0, 0, hc.dpr, 0, 0);
        ctx.clearRect(0, 0, hc.w, hc.h);
        drawContours(ctx, hc.w, hc.h, 48, 28, [0.25, 0.38, 0.5, 0.62, 0.75], t, state.pattern, 'rgba(190, 178, 162, 0.28)');
      }

      if (heroOrb && state.visibleMap.get(heroOrb)) {
        var ho = resizeCanvas(heroOrb);
        var octx = heroOrb.getContext('2d');
        octx.setTransform(ho.dpr, 0, 0, ho.dpr, 0, 0);
        octx.clearRect(0, 0, ho.w, ho.h);

        var px = (state.pointerX - 0.5) * 10;
        var py = (state.pointerY - 0.5) * 10;
        var pad = ho.w * 0.1;
        var w = ho.w - pad * 2;
        var h = ho.h - pad * 2;
        var r = h * 0.5;

        octx.save();
        octx.translate(px, py);
        octx.beginPath();
        octx.moveTo(pad, pad);
        octx.lineTo(pad + w * 0.45, pad);
        octx.arc(pad + w * 0.45, pad + r, r, -Math.PI / 2, Math.PI / 2);
        octx.lineTo(pad, pad + h);
        octx.closePath();
        octx.fillStyle = '#FF5A1F';
        octx.fill();

        octx.clip();
        drawContours(octx, ho.w, ho.h, 14, 14, [0.3, 0.45, 0.6, 0.75], t * 1.4, state.pattern, 'rgba(255, 255, 255, 0.55)');
        octx.restore();
      }

      if (heroParticles && state.visibleMap.get(heroParticles)) {
        var hp = resizeCanvas(heroParticles);
        var pctx = heroParticles.getContext('2d');
        pctx.setTransform(hp.dpr, 0, 0, hp.dpr, 0, 0);
        pctx.clearRect(0, 0, hp.w, hp.h);
        pctx.fillStyle = 'rgba(17, 19, 21, 0.25)';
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

      sysCanvases.forEach(function (sc) {
        if (!state.visibleMap.get(sc)) return;
        var dim = resizeCanvas(sc);
        var sctx = sc.getContext('2d');
        sctx.setTransform(dim.dpr, 0, 0, dim.dpr, 0, 0);
        sctx.clearRect(0, 0, dim.w, dim.h);
        var type = sc.getAttribute('data-visual');

        if (type === 'atlas') {
          drawContours(sctx, dim.w, dim.h, 18, 12, [0.3, 0.45, 0.6, 0.75], t * 0.8, 0, 'rgba(17, 19, 21, 0.45)');
        } else if (type === 'pulse') {
          var cx = dim.w / 2;
          var cy = dim.h / 2;
          for (var ring = 1; ring <= 4; ring++) {
            var rad = ring * 16;
            sctx.beginPath();
            sctx.strokeStyle = ring === 3 ? '#FF5A1F' : 'rgba(17, 19, 21, 0.35)';
            sctx.lineWidth = ring === 3 ? 1.5 : 1;
            sctx.arc(cx, cy, rad, t * (ring % 2 ? 0.5 : -0.4), t * (ring % 2 ? 0.5 : -0.4) + Math.PI * 1.45);
            sctx.stroke();
          }
        } else if (type === 'lattice') {
          sctx.strokeStyle = 'rgba(17, 19, 21, 0.32)';
          sctx.lineWidth = 1;
          var step = 20;
          for (var gx = -dim.h; gx < dim.w + dim.h; gx += step) {
            sctx.beginPath();
            sctx.moveTo(gx, 0);
            sctx.lineTo(gx + dim.h * 0.6, dim.h);
            sctx.stroke();
            sctx.beginPath();
            sctx.moveTo(gx, dim.h);
            sctx.lineTo(gx + dim.h * 0.6, 0);
            sctx.stroke();
          }
        }
      });

      if (sliceCanvas && state.visibleMap.get(sliceCanvas)) {
        var sl = resizeCanvas(sliceCanvas);
        var slctx = sliceCanvas.getContext('2d');
        slctx.setTransform(sl.dpr, 0, 0, sl.dpr, 0, 0);
        slctx.clearRect(0, 0, sl.w, sl.h);
        var spread = reducedMotion ? 16 : 8 + state.sliceSpread * 22;
        var baseCy = sl.h * 0.5;
        var px = (state.pointerX - 0.5) * 18;
        var py = (state.pointerY - 0.5) * 10;
        for (var layer = 0; layer < 6; layer++) {
          var depth = (layer - 2.5);
          var offsetY = depth * spread + depth * py * 0.35;
          var offsetX = depth * px * 0.45;
          slctx.beginPath();
          slctx.strokeStyle = layer === 5 ? '#E63900' : 'rgba(23, 20, 18, ' + (0.18 + layer * 0.08).toFixed(2) + ')';
          slctx.lineWidth = layer === 5 ? 2 : 1;
          slctx.ellipse(sl.w / 2 + offsetX, baseCy + offsetY, sl.w * (0.34 - layer * 0.01), sl.h * 0.11, 0, 0, Math.PI * 2);
          slctx.stroke();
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
          chctx.strokeStyle = c === 2 ? 'rgba(255, 90, 31, 0.45)' : 'rgba(255, 255, 255, 0.12)';
          chctx.arc(ccx, ccy, c * 42 + Math.sin(t + c) * 4, 0, Math.PI * 2);
          chctx.stroke();
        }
      }

      if (oscCanvas && state.visibleMap.get(oscCanvas)) {
        var oc = resizeCanvas(oscCanvas);
        var occtx = oscCanvas.getContext('2d');
        occtx.setTransform(oc.dpr, 0, 0, oc.dpr, 0, 0);
        occtx.clearRect(0, 0, oc.w, oc.h);
        occtx.beginPath();
        occtx.strokeStyle = '#FF5A1F';
        occtx.lineWidth = 1.5;
        for (var x = 0; x <= oc.w; x += 3) {
          var norm = x / oc.w;
          var y = oc.h / 2 + Math.sin(norm * Math.PI * 2 * state.waveFreq + t * 3) * (oc.h * 0.35 * state.waveAmp);
          if (x === 0) occtx.moveTo(x, y);
          else occtx.lineTo(x, y);
        }
        occtx.stroke();
      }

      if (labCanvas && state.visibleMap.get(labCanvas)) {
        var lc = resizeCanvas(labCanvas);
        var lctx = labCanvas.getContext('2d');
        lctx.setTransform(lc.dpr, 0, 0, lc.dpr, 0, 0);
        lctx.clearRect(0, 0, lc.w, lc.h);
        var levels = [];
        for (var lv = 0; lv < state.labDens; lv++) {
          levels.push(0.2 + (lv / Math.max(1, state.labDens)) * 0.65);
        }
        drawContours(lctx, lc.w, lc.h, 24, 14, levels, t * (state.labFreq * 0.35), 2, 'rgba(17, 19, 21, ' + (0.25 + state.labAmp * 0.5).toFixed(2) + ')');
      }

      if (storyCanvas && !document.getElementById('story-viewer').hidden) {
        var stc = resizeCanvas(storyCanvas);
        var stctx = storyCanvas.getContext('2d');
        stctx.setTransform(stc.dpr, 0, 0, stc.dpr, 0, 0);
        stctx.clearRect(0, 0, stc.w, stc.h);
        if (state.storyVisual === 'atlas') {
          drawContours(stctx, stc.w, stc.h, 20, 14, [0.3, 0.45, 0.6, 0.75], t, 0, 'rgba(255, 90, 31, 0.75)');
        } else if (state.storyVisual === 'pulse') {
          for (var r = 1; r <= 4; r++) {
            stctx.beginPath();
            stctx.strokeStyle = r === 2 ? '#FF5A1F' : 'rgba(255,255,255,0.3)';
            stctx.arc(stc.w / 2, stc.h / 2, r * 20, t * 0.6, t * 0.6 + Math.PI * 1.4);
            stctx.stroke();
          }
        } else if (state.storyVisual === 'lattice') {
          stctx.strokeStyle = 'rgba(255,255,255,0.28)';
          for (var lx = -stc.h; lx < stc.w + stc.h; lx += 22) {
            stctx.beginPath();
            stctx.moveTo(lx, 0);
            stctx.lineTo(lx + stc.h * 0.5, stc.h);
            stctx.stroke();
          }
        } else {
          stctx.beginPath();
          stctx.strokeStyle = '#FF5A1F';
          stctx.lineWidth = 2;
          for (var wx = 0; wx <= stc.w; wx += 4) {
            var wy = stc.h / 2 + Math.sin((wx / stc.w) * Math.PI * 4 + t * 3) * 38;
            if (wx === 0) stctx.moveTo(wx, wy);
            else stctx.lineTo(wx, wy);
          }
          stctx.stroke();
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
    setSliceSpread: function (v) { state.sliceSpread = v; },
    setOscilloscope: function (freq, amp) { state.waveFreq = freq; state.waveAmp = amp; },
    setLabParams: function (f, a, d) { state.labFreq = f; state.labAmp = a; state.labDens = d; },
    setStoryVisual: function (v) { state.storyVisual = v; }
  };
})();
