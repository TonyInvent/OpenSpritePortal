import assert from 'node:assert/strict';
import {readdir, readFile, stat} from 'node:fs/promises';
import {resolve} from 'node:path';

const build = resolve('build');
const prefix = process.env.SITE_BASE_URL ?? '/open_sprite_docs/';
const locales = ['', 'zh-Hans/'];
const expected = [
  'index.html', 'docs/start/index.html', 'docs/bom/index.html',
  'docs/mechanical/index.html', 'docs/compatibility/index.html',
  'docs/gallery/index.html', 'blog/index.html',
  'docs/macmimic/index.html', 'docs/supermimic/index.html',
  'robot/index.html', 'technology/index.html', 'specifications/index.html',
  'open-hardware/index.html', 'open-resources/index.html', 'repositories/index.html',
  'media/sprite-freecad-assembly.png', 'media/sprite-freecad-ankle.png',
  'hardware/index.html', 'hardware/spacemit-k3.html', 'hardware/nvidia-jetson.html',
  'hardware/motor-location-map.html', 'media/sprite0825.png',
  'media/sprite-photo-front-wide-720.webp', 'media/sprite-photo-front-wide-1440.webp',
  'media/sprite-photo-angle-wide-720.webp', 'media/sprite-photo-angle-wide-1440.webp',
];

for (const locale of locales) {
  for (const file of expected) assert((await stat(resolve(build, locale, file))).size > 0, locale + file);
  const files = await readdir(resolve(build, locale));
  assert(files.some(file => file.startsWith('search-index') && file.endsWith('.json')), 'Search index missing: ' + locale);
  const redirects = [
    ['technology', '', 'macmimic'],
    ['specifications', 'robot/', 'specifications'],
    ['open-resources', 'docs/downloads/', 'resource-inventory'],
    ['docs/supermimic', 'docs/macmimic/', ''],
  ];
  for (const [legacy, route, anchor] of redirects) {
    const html = await readFile(resolve(build, locale, legacy, 'index.html'), 'utf8');
    const fragment = anchor ? '#' + anchor : '';
    assert(html.includes(`http-equiv="refresh" content="0; url=${prefix}${locale}${route}${fragment}"`), 'Incorrect redirect: ' + locale + legacy);
    const destination = await readFile(resolve(build, locale, route, 'index.html'), 'utf8');
    if (anchor) assert(destination.includes(`id="${anchor}"`), 'Missing redirect anchor: ' + locale + route + '#' + anchor);
  }
}
const homepage = await readFile(resolve(build, 'index.html'), 'utf8');
assert(homepage.includes(prefix + 'media/sprite-photo-front-wide-720.webp'), 'Hero photo must include Pages prefix');
const bom = await readFile(resolve(build, 'hardware/index.html'), 'utf8');
assert(bom.includes('./bom-tools.js'), 'BOM enhancement must load alongside the original BOM');
assert((await stat(resolve(build, 'hardware/bom-tools.js'))).size > 0);
const motorSummary = JSON.parse(await readFile(new URL('../data/motor-topology.json', import.meta.url), 'utf8'));
for (const {page, controller, adapter, buses, motors} of motorSummary) {
  const hardware = await readFile(resolve(build, 'hardware', page + '.html'), 'utf8');
  const config = JSON.parse(hardware.match(/<script type="application\/json" id="config">([\s\S]*?)<\/script>/)[1]);
  assert.equal(controller, config.controller);
  assert.equal(adapter, config.adapter);
  assert.equal(buses, new Set(config.nodes.map(node => node.bus)).size);
  assert.equal(motors, config.nodes.length);
}

const origin = 'https://site.invalid';
const paths = new Set();
const entries = await readdir(build, {recursive: true});
for (const file of entries.filter(file => file.endsWith('.html'))) {
  const route = prefix + (file === 'index.html' ? '' : file.replace(/\/index\.html$/, '/'));
  const html = await readFile(resolve(build, file), 'utf8');
  for (const match of html.matchAll(/<(?:a|img|iframe|link|script|source|video)\b[^>]*?\s(?:href|src|poster)="([^"]+)"/gi)) {
    if (match[1].includes('${')) continue; // Dynamic URLs in upstream HTML scripts.
    const url = new URL(match[1].replaceAll('&amp;', '&'), origin + route);
    if (url.origin !== origin) continue;
    assert(url.pathname.startsWith(prefix), `Link leaves Pages prefix in ${file}: ${match[1]}`);
    const local = decodeURIComponent(url.pathname.slice(prefix.length)).replace(/\/$/, '');
    // Docusaurus emits /404/ locale switcher links only on its generated 404.html.
    if (file.endsWith('404.html') && /^(?:zh-Hans\/)?404$/.test(local)) continue;
    paths.add(local);
  }
}
for (const path of paths) {
  const file = resolve(build, path);
  const result = await stat(file).catch(() => null);
  assert(result, 'Missing local URL: ' + prefix + path);
  if (result.isDirectory()) assert((await stat(resolve(file, 'index.html'))).isFile());
}
console.log(`Verified bilingual site, search indexes and ${paths.size} internal URL targets.`);

