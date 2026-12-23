// Pre-computes the dotted world map used by components/ui/world-map.tsx.
// Run after changing the size or region: npm run world-map
import { getMapJSON } from 'dotted-map';
import fs from 'node:fs';

const json = getMapJSON({ height: 56, grid: 'diagonal', region: { lat: { min: -50, max: 72 }, lng: { min: -170, max: 180 } } });
fs.writeFileSync(new URL('../resources/js/data/world-map.json', import.meta.url), json);
console.log(`world-map.json: ${Object.keys(JSON.parse(json).points).length} dots`);
