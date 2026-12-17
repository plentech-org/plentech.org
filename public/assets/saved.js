(function () {
  var D = JSON.parse(document.getElementById('draw').textContent);
  var root = document.body.getAttribute('data-root') || '';
  var box = document.getElementById('saved'), email = box.getAttribute('data-email'), esc = PT.esc;
  function render() {
    var list = PT.get();
    if (!list.length) {
      box.innerHTML = '<p style="font-size:20px;margin:0 0 20px">Nothing saved yet. Pick a product and press “Save for later”.</p><a class="btn dark" href="' + root + 'products/index.html">See all products</a>';
      return;
    }
    var body = 'Here is what I would buy if it were real:\n\n' + list.map(function (x) { return x.name + (x.opts && x.opts.length ? '\n' + x.opts.map(function (o) { return '  + ' + o; }).join('\n') : ''); }).join('\n\n') + '\n';
    box.innerHTML = '<div class="saved-list">' + list.map(function (x, i) {
      return '<div class="saved-item"><div class="thumb">' + PT.svg(D[x.kind] || '', 78) + '</div><div class="info"><a href="' + root + esc(x.href) + '">' + esc(x.name) + '</a><span class="small">Price to come</span>' +
        (x.opts && x.opts.length ? '<ul>' + x.opts.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' : '') + '</div><button class="linkbtn" data-rm="' + i + '">Remove</button></div>';
    }).join('') + '</div><div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:28px"><a class="btn dark" href="mailto:' + email + '?subject=' + encodeURIComponent('My Plentech list') + '&body=' + encodeURIComponent(body) + '">Email us this list</a><button class="btn" id="clear">Clear the list</button></div>';
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var list = PT.get();
    if (b.id === 'clear') list = []; else if (b.hasAttribute('data-rm')) list.splice(+b.getAttribute('data-rm'), 1); else return;
    PT.set(list); render();
  });
  render();
})();
