(function () {
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isDesktop = function () { return window.innerWidth >= 1024; };
  var enabled = true;
  var parallaxElsRef = [];
  var outlineRef = null;
  var giantQuoteRef = null;

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function initParallax() {
    var targetScroll = window.scrollY || 0;
    var currentScroll = targetScroll;
    var targetPtrX = 0.5;
    var targetPtrY = 0.5;
    var currentPtrX = 0.5;
    var currentPtrY = 0.5;

    var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
    parallaxElsRef = parallaxEls;
    var fieldNotesEl = document.getElementById('field-notes');
    var outlineMarquee = document.getElementById('outline-marquee');
    outlineRef = outlineMarquee;
    var giantQuote = document.getElementById('giant-quote-mark');
    giantQuoteRef = giantQuote;

    window.addEventListener('scroll', function () {
      targetScroll = window.scrollY || 0;
    }, { passive: true });

    window.addEventListener('pointermove', function (e) {
      if (!isDesktop() || reducedMotion) return;
      targetPtrX = e.clientX / Math.max(1, window.innerWidth);
      targetPtrY = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    function tick() {
      currentScroll = lerp(currentScroll, targetScroll, 0.1);
      currentPtrX = lerp(currentPtrX, targetPtrX, 0.1);
      currentPtrY = lerp(currentPtrY, targetPtrY, 0.1);

      if (window.RIZDATHA_VISUALS) {
        window.RIZDATHA_VISUALS.setPointer(currentPtrX, currentPtrY);
      }

      if (!reducedMotion && enabled) {
        var desktop = isDesktop();
        for (var i = 0; i < parallaxEls.length; i++) {
          var el = parallaxEls[i];
          var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
          if (!desktop && speed > 0.5) speed = 0.25;
          var y = Math.min(currentScroll, window.innerHeight * 1.2) * (speed - 0.2) * 0.22;
          el.style.transform = 'translate3d(0, ' + y.toFixed(2) + 'px, 0)';
        }

        if (fieldNotesEl && window.RIZDATHA_VISUALS) {
          var rect = fieldNotesEl.getBoundingClientRect();
          var progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
          window.RIZDATHA_VISUALS.setSliceSpread(progress);
        }

        if (outlineMarquee) {
          var shift = -(currentScroll * 0.15) % 400;
          outlineMarquee.style.transform = 'translate3d(' + shift.toFixed(1) + 'px, -50%, 0)';
        }

        if (giantQuote && desktop) {
          var qShift = (currentScroll * 0.04) % 30;
          giantQuote.style.transform = 'translate3d(0, ' + qShift.toFixed(1) + 'px, 0)';
        }
      }

      requestAnimationFrame(tick);
    }

    if (!reducedMotion) {
      requestAnimationFrame(tick);
    }
  }

  window.RIZDATHA_PARALLAX = {
    init: initParallax,
    setEnabled: function (flag) {
      enabled = !!flag;
      if (!enabled) {
        for (var i = 0; i < parallaxElsRef.length; i++) {
          parallaxElsRef[i].style.transform = '';
        }
        if (outlineRef) outlineRef.style.transform = '';
        if (giantQuoteRef) giantQuoteRef.style.transform = '';
      }
    }
  };
})();
