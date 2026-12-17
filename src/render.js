// Used by build.py: reads [{id, kind, p, view, opts}] on stdin, writes {id: svg} on stdout.
const P3 = require('./static/view3d.js'), Models = require('./static/models2.js');
let s = ''; process.stdin.on('data', d => s += d).on('end', () => {
  const out = {};
  for (const j of JSON.parse(s)) { const v = P3.VIEWS[j.view || 'hero']; out[j.id] = P3.render(Models.build(j.kind, j.p), Object.assign({ yaw: v[0], pitch: v[1] }, j.opts || {})); }
  process.stdout.write(JSON.stringify(out));
});
