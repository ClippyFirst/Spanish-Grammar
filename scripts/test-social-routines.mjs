import assert from 'node:assert/strict';
import fs from 'node:fs';

const path = 'src/content/es/sentence-structure/social-routines.mdx';
assert.ok(fs.existsSync(path), 'social-routines overview must exist');

const content = fs.readFileSync(path, 'utf8');
assert.match(content, /^category: sentence-structure$/m);
assert.match(content, /^review_status: draft$/m);
assert.match(content, /05_funciones_inventario_a1-a2\.htm/);
assert.match(content, /05_funciones_inventario_b1-b2\.htm/);
assert.match(content, /05_funciones_inventario_c1-c2\.htm/);

for (let n = 1; n <= 21; n += 1) {
  assert.match(content, new RegExp('5\\.' + n + '(?:\\D|$)'), `PCIC function 5.${n} must be represented`);
}

assert.match(content, /De tu parte/, 'B1–B2 response to transmitted greetings must be retained');
assert.match(content, /solo en B1–B2/i, '5.19–5.20 must not be projected onto unpopulated levels');
assert.match(content, /tú|usted/, 'address-form choices must be explicit');
assert.match(content, /no implica que una fórmula sea universal/i, 'pragmatic formulas must not be universalized');

console.log('social-routines content checks passed');
