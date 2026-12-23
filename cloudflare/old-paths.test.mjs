import assert from 'node:assert/strict';
import { test } from 'node:test';
import { oldPathTarget } from './old-paths.js';

test('sends old Spanish and English pages to their new sections', () => {
  assert.equal(oldPathTarget('/es'), '/');
  assert.equal(oldPathTarget('/es/'), '/');
  assert.equal(oldPathTarget('/es/contact'), '/#contacto');
  assert.equal(oldPathTarget('/es/whatever'), '/');
  assert.equal(oldPathTarget('/en/resume'), '/en/#experiencia');
  assert.equal(oldPathTarget('/en/portfolio/'), '/en/#proyectos');
});

test('leaves the new pages and unknown addresses alone', () => {
  for (const path of ['/', '/en', '/en/', '/en/nope', '/en/constructor', '/english', '/robots.txt']) {
    assert.equal(oldPathTarget(path), null);
  }
});
