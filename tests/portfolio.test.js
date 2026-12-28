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

test('gallery covers, service links and filters are included in the build', async () => {
  const { highlights, services } = await import('../src/showcase.js');
  const html = await readFile('dist/index.html', 'utf8');
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(highlights.length, 9);
  for (const entry of highlights) {
    assert.ok(ids.includes(entry.id));
    const path = 'work/' + entry.id + '.jpg';
    assert.ok(html.includes(path + '?v='));
    const image = await readFile('dist/' + path);
    assert.equal(image.readUInt16BE(0), 0xffd8);
  }
  assert.equal(services.length, 4);
  for (const service of services) assert.ok(html.includes(service.url));
  for (const group of ['gallery-controls', 'code-controls']) assert.ok(html.includes(group));
});

test('portrait, motion control and three order stages work as static content', async () => {
  const html = await readFile('dist/index.html', 'utf8');
  const portrait = await readFile('dist/bilal.webp');
  assert.equal(portrait.toString('ascii', 8, 12), 'WEBP');
  assert.match(html, /class="portrait"[^>]+bilal\.webp\?v=/);
  assert.equal((html.match(/class="art-live"/g) || []).length, 1);
  assert.equal((html.match(/class="scene"/g) || []).length, 1);
  assert.match(html, /01 \/ CLIENT[\s\S]+02 \/ NODE.JS[\s\S]+03 \/ MONGODB/);
  assert.ok(!html.includes('is-pending'));
});
