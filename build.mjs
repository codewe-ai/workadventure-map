import { readFileSync, accessSync, copyFileSync } from 'node:fs';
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
import { mkdirSync, writeFileSync } from 'node:fs';
mkdirSync('docs', {recursive:true});
writeFileSync('docs/.nojekyll','');
copyFileSync('dist/biuro.tmj','docs/biuro.json');
for (const ts of JSON.parse(readFileSync('dist/biuro.tmj','utf8')).tilesets) {
  copyFileSync('dist/'+ts.image,'docs/'+ts.image);
}
copyFileSync('office.js','docs/office.js');
