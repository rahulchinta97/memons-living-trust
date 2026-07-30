/*
 * Exports src/data/communities.js to public/data/data.json.
 *
 * That JSON is what the ADMIN PANEL edits and what the live site reads at
 * runtime. Run this ONCE to seed the file:
 *
 *   node scripts/export-data.mjs
 *
 * After that, data.json is the source of truth and is edited through /admin/.
 * Re-running this OVERWRITES the client's edits, so it refuses to run if the
 * file already exists unless you pass --force.
 */
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { communities, office } from '../src/data/communities.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'public/data/data.json');

if (existsSync(OUT) && !process.argv.includes('--force')) {
  console.error(
    'public/data/data.json already exists.\n' +
    'That file holds the client\'s edits — overwriting it would discard them.\n' +
    'Pass --force if you really mean to reset it.'
  );
  process.exit(1);
}

const payload = {
  // Bumped by the admin on every save so the site can cache-bust.
  updatedAt: new Date().toISOString(),
  office,
  communities,
};

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(payload, null, 2), 'utf8');

const units = communities.reduce((n, c) => n + c.units.length, 0);
console.log(`Wrote ${OUT}`);
console.log(`  ${communities.length} properties, ${units} units`);
