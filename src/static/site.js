/* Saved list: kept only in this browser. Nothing is sent anywhere. */
(function () {
  var KEY = 'plentech-saved';
  var PT = window.PT = {
    get: function () { try { var v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return PT.mem || []; } },
    set: function (list) { PT.mem = list; try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} PT.count(); },
    count: function () {
      var n = PT.get().length;
      document.querySelectorAll('[data-saved-count]').forEach(function (el) { el.textContent = n; el.hidden = n === 0; });
    },
    esc: function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); },
    svg: function (inner, px) { return '<svg class="draw" style="width:' + px + 'px" viewBox="0 0 120 140" fill="none" stroke="#111111" stroke-width="' + (px < 120 ? 3 : 2.5) + '" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>'; }
  };
  PT.count();
  window.addEventListener('storage', PT.count);
})();
