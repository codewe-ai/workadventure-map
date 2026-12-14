import { readFileSync, accessSync, copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { ITiledMap } from '@workadventure/tiled-map-type-guard';
import { optimize } from 'wa-map-optimizer';

function check(base) {
  const map = ITiledMap.parse(JSON.parse(readFileSync(base+'biuro.tmj','utf8')));
  for (const ts of map.tilesets) accessSync(base+ts.image);
  const meetings = map.layers.flatMap(layer => layer.objects || [])
    .filter(obj => obj.type === 'area')
    .map(obj => obj.properties?.find(p => p.name === 'jitsiRoom')?.value).filter(Boolean);
  if (!map.layers.some(l => l.type === 'tilelayer' && l.name === 'start' && l.data.some(Boolean))
    || !map.layers.some(l => l.type === 'objectgroup' && l.name === 'floorLayer')
    || new Set(meetings).size < 3) throw Error('Sprawdź start, floorLayer oraz strefy Jitsi.');
  console.log(base+'biuro.tmj OK', meetings);
}
check('./');
await optimize('./biuro.tmj',{output:{path:'dist',map:{name:'biuro'}}});
check('./dist/');
copyFileSync('office.js', 'dist/office.js');

// Zestaw plików do publikacji pod adresem HTTPS.
mkdirSync('docs', {recursive:true});
writeFileSync('docs/.nojekyll','');
const hosted = JSON.parse(readFileSync('dist/biuro.tmj', 'utf8'));
for (const ts of hosted.tilesets) {
  const png = readFileSync('dist/'+ts.image);
  const hash = createHash('sha256').update(png).digest('hex').slice(0,12);
  ts.image = 'tiles-' + hash + '.png';
  writeFileSync('docs/'+ts.image, png);
}
writeFileSync('docs/biuro.json', JSON.stringify(hosted, null, 2));
copyFileSync('office.js','docs/office.js');
