'use strict';
// Guard: AvatarLabs sources must not contain stale legacy brand strings.
// Allowed leftovers: LICENSE (upstream copyright notice must stay), package-lock.json,
// the negative legacy-address vectors in address-avtr.unit.test.js, and the protobuf
// java_package option (a descriptor string copied from the node's .proto).
const fs = require('fs');
const path = require('path');
const chai = require('chai');
chai.should();

const ROOT = path.join(__dirname, '..');
const SKIP_DIRS = new Set(['node_modules', '.git']);
const SKIP_FILES = new Set(['LICENSE', 'package-lock.json', path.join('test', 'branding.test.js'),
  path.join('test', 'address-avtr.unit.test.js')]);
const PATTERN = /zetrix|ztx|bubi|zeta\b/i;

function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(path.join(dir, e.name), out); continue; }
    out.push(path.join(dir, e.name));
  }
  return out;
}

describe('AvatarLabs branding', function () {
  it('has no Zetrix/ZTX/bubi text or file names outside the allowed leftovers', function () {
    this.timeout(30000);
    const hits = [];
    for (const f of walk(ROOT, [])) {
      const rel = path.relative(ROOT, f);
      if (PATTERN.test(rel) && !SKIP_FILES.has(rel)) hits.push(`${rel}: file name`);
      if (SKIP_FILES.has(rel) || /\.(png|jpe?g|gif|bin|wasm|ico)$/i.test(rel)) continue;
      const lines = fs.readFileSync(f, 'utf8').split(/\r?\n/);
      lines.forEach((l, i) => {
        // The public GitHub organisation name is allowed in URLs.
        const t = l.replace(/github\.com\/Zetrix-Chain\//g, '');
        if (PATTERN.test(t) && !/"java_package"/.test(l)) hits.push(`${rel}:${i + 1}: ${l.trim().slice(0, 100)}`);
      });
    }
    hits.should.deep.equal([]);
  });
});
