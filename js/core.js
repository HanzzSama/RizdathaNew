(function () {
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showToast(msg) {
    var toast = document.getElementById('toast-banner');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toast.hidden = true; }, 2400);
  }

  // Centralized rAF-throttled global event bus
  var scrollSubs = [];
  var pointerSubs = [];
  var clickSubs = [];
  var keySubs = [];
  var scrollRaf = 0;
  var ptrRaf = 0;
  var lastPtrEvent = null;

  window.addEventListener('scroll', function () {
    if (scrollRaf || !scrollSubs.length) return;
    scrollRaf = requestAnimationFrame(function () {
      scrollRaf = 0;
      var y = window.scrollY || 0;
      for (var i = 0; i < scrollSubs.length; i++) scrollSubs[i](y);
    });
  }, { passive: true });

  window.addEventListener('pointermove', function (e) {
    lastPtrEvent = e;
    if (ptrRaf || !pointerSubs.length) return;
    ptrRaf = requestAnimationFrame(function () {
      ptrRaf = 0;
      var ev = lastPtrEvent;
      if (!ev) return;
      for (var i = 0; i < pointerSubs.length; i++) pointerSubs[i](ev);
    });
  }, { passive: true });

  document.addEventListener('click', function (e) {
    for (var i = 0; i < clickSubs.length; i++) clickSubs[i](e);
  });

  document.addEventListener('keydown', function (e) {
    for (var i = 0; i < keySubs.length; i++) keySubs[i](e);
  });

  window.RIZDATHA_CORE = {
    reducedMotion: reducedMotion,
    showToast: showToast,
    onScroll: function (fn) { if (typeof fn === 'function') scrollSubs.push(fn); },
    onPointerMove: function (fn) { if (typeof fn === 'function') pointerSubs.push(fn); },
    onDocClick: function (fn) { if (typeof fn === 'function') clickSubs.push(fn); },
    onDocKeydown: function (fn) { if (typeof fn === 'function') keySubs.push(fn); }
  };
})();
