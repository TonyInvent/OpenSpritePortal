import {cp, mkdir, readFile, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';

const source = process.argv[2];
if (!source) throw new Error('Pass a checkout of the canonical open_sprite_BOM repository.');
const target = new URL('../static/hardware/', import.meta.url);
await mkdir(target, {recursive: true});
for (const name of ['assets', 'LICENSE', 'index.html', 'motor-location-map.html', 'nvidia-jetson.html', 'spacemit-k3.html']) {
  await cp(resolve(source, name), new URL(name, target), {recursive: true});
}
const bom = new URL('index.html', target);
const html = await readFile(bom, 'utf8');
if (!html.includes('id="bom"') || !html.includes('</body>')) throw new Error('BOM structure changed. Review the enhancement.');
await writeFile(bom, html.replace('</body>', '<script src="./bom-tools.js" defer></script></body>'));

// Use manufacturer pages that remain accessible when a direct asset URL changes.
const links = new Map([
  ['https://docs.kunhong-elec.com/en/products/can-communication/KH-UCANFD-X4-G2-EVK.html', 'https://docs.kunhong-elec.com/en/products/can-communication/KH-UCANFD-X4-G2.html'],
  ['https://www.chintglobal.com/content/dam/chint/global/product-center/low-voltage/iec/final-power-distribution/mcb/cb-60a/catalog/CB-60A-MCB-catalog.pdf', 'https://www.chintglobal.com/global/en/products/low-voltage/iec/final-power-distribution/cb-60a.html'],
]);
for (const name of ['index.html', 'nvidia-jetson.html', 'spacemit-k3.html']) {
  const file = new URL(name, target);
  let content = await readFile(file, 'utf8');
  for (const [upstream, manufacturer] of links) content = content.replaceAll(upstream, manufacturer);
  await writeFile(file, content);
}

const platforms = await Promise.all(['spacemit-k3', 'nvidia-jetson'].map(async page => {
  const html = await readFile(new URL(page + '.html', target), 'utf8');
  const config = html.match(/<script type="application\/json" id="config">([\s\S]*?)<\/script>/)?.[1];
  if (!config) throw new Error('Missing topology config in ' + page);
  const {controller, adapter, nodes} = JSON.parse(config);
  return {page, controller, adapter, buses: new Set(nodes.map(node => node.bus)).size, motors: nodes.length};
}));
await writeFile(new URL('../data/motor-topology.json', import.meta.url), JSON.stringify(platforms, null, 2) + '\n');
