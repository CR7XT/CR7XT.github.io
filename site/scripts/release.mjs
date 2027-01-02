// Copies the built site (out/) to the top of the repository, which is what GitHub Pages serves.
// Files from the previous release are listed in .release.json and removed first.
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = join(dirname(fileURLToPath(import.meta.url)), '..');
const root = join(site, '..');
const out = join(site, 'out');
const list = join(site, '.release.json');
const keep = new Set(['site', '.git', '.gitignore', 'README.md']);

if (existsSync(list)) for (const f of JSON.parse(readFileSync(list, 'utf8'))) if (!keep.has(f)) rmSync(join(root, f), { recursive: true, force: true });
const files = readdirSync(out).filter((f) => !keep.has(f));
for (const f of files) cpSync(join(out, f), join(root, f), { recursive: true });
writeFileSync(join(root, '.nojekyll'), '');
writeFileSync(list, JSON.stringify(files, null, 1));
console.log(`Released ${files.length} entries`);
