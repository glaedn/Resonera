import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('src');
const failures = [];
async function walk(dir) {
  for (const entry of await readdir(dir)) {
    const full = path.join(dir, entry);
    if ((await stat(full)).isDirectory()) await walk(full);
    else if (full.endsWith('.js')) {
      const base = full.slice(0, -3);
      for (const extension of ['.ts', '.tsx']) {
        try { if ((await stat(base + extension)).isFile()) failures.push(path.relative(process.cwd(), full)); } catch {}
      }
    }
  }
}
await walk(root);
if (failures.length) {
  console.error(`Generated JavaScript twins found:\n${failures.join('\n')}`);
  process.exit(1);
}
console.log('No generated JavaScript twins found under src/.');
