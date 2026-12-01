(function () {
  // Show links to the resume PDF only once the file is actually on the site.
  // Upload assets/Sourabh_Sangle_Resume.pdf and the buttons appear by themselves.
  document.querySelectorAll('[data-needs-file]').forEach(function (el) {
    var url = el.getAttribute('data-needs-file');
    if (!window.fetch || location.protocol === 'file:') return;
    fetch(url, { method: 'HEAD', cache: 'no-store' })
      .then(function (r) { if (r.ok) el.classList.add('file-ok'); })
      .catch(function () {});
  });

  // Project cards: show a photo once it exists in /images, otherwise stay text-only.
  document.querySelectorAll('[data-thumb]').forEach(function (box) {
    var img = new Image();
    img.alt = '';
    img.decoding = 'async';
    img.onload = function () { box.appendChild(img); box.classList.add('has-img'); };
    img.src = box.getAttribute('data-thumb');
  });

  // Keep chart labels readable on phones: charts are drawn at a fixed width and
  // shrink with the screen, so scale their text back up (within limits).
  function fitLabels() {
    document.querySelectorAll('.plot svg').forEach(function (s) {
      if (s.hasAttribute('data-px')) return;
      var vb = s.viewBox && s.viewBox.baseVal, cw = s.getBoundingClientRect().width;
      if (!vb || !vb.width || !cw) return;
      var fs = Math.max(12, Math.min(21, 10 * vb.width / cw));
      s.style.setProperty('--fs', fs.toFixed(1) + 'px');
    });
  }
  var t = 0;
  window.addEventListener('load', fitLabels);
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fitLabels, 150); });
  fitLabels();
})();
