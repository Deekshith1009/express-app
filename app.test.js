const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');

test('home page has the items section', () => {
  assert.match(fs.readFileSync('public/index.html', 'utf8'), /Items/);
});