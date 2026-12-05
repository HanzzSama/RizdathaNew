(function () {
  var CORE = window.RIZDATHA_CORE || {};
  var reducedMotion = !!CORE.reducedMotion;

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
      if (arcEl) arcEl.style.strokeDashoffset = (ARC_CIRC * (1 - p)).toFixed(2);
      if (barFillEl) barFillEl.style.width = (p * 100).toFixed(1) + '%';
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

    if (CORE.onDocKeydown) {
      CORE.onDocKeydown(function (e) {
        if (!running || exiting) return;
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
          assetsReady = true;
          triggerExit();
        }
      });
    }

    window.RIZDATHA_LOADER = {
      replay: function () {
        if (window.scrollY > 10) window.scrollTo({ top: 0, behavior: 'auto' });
        startLoader(true);
      }
    };

    startLoader(false);
  }

  document.addEventListener('DOMContentLoaded', initLoadscreen);
})();
