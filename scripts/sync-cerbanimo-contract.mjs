import { access, copyFile } from 'node:fs/promises';
import path from 'node:path';

const explicit = process.env.CERBANIMO_REPO;
const candidates = [explicit, path.resolve('..', 'Cerbanimo'), path.resolve('..', 'cerbanimo')].filter(Boolean);
let source;
for (const candidate of candidates) {
  const file = path.join(candidate, 'packages', 'api-contract', 'src', 'index.d.ts');
  try { await access(file); source = file; break; } catch {}
}
if (!source) throw new Error('Set CERBANIMO_REPO to the Cerbanimo checkout before syncing the contract.');
const destination = path.resolve('src', 'contracts', 'cerbanimo.generated.d.ts');
await copyFile(source, destination);
console.log(`Synced ${source} -> ${destination}`);
