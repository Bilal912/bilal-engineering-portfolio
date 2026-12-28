import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { projects, categories } from '../src/projects.js';
test('project metadata is unique and valid', () => {
  assert.equal(new Set(projects.map(p => p.slug)).size, projects.length);
  assert.equal(new Set(projects.map(p => p.number)).size, projects.length);
  for (const p of projects) {
    assert.match(p.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(categories.includes(p.category));
    assert.ok(p.name && p.description && p.stack.length);
  }
});
test('built page contains accessible navigation, project links and assets', async () => {
  const html = await readFile('dist/index.html', 'utf8');
  assert.match(html, /<html lang="en">/);
  assert.equal((html.match(/<h1 /g) || []).length, 1);
  for (const id of ['work','expertise','about','contact','main']) assert.ok(html.includes('id="' + id + '"'));
  for (const p of projects) assert.ok(html.includes('https://github.com/Bilal912/' + p.slug));
  for (const asset of ['styles.css','site.js','mark.svg','architecture.svg']) {
    assert.ok(html.includes(asset));
    await readFile('dist/' + asset);
  }
});
