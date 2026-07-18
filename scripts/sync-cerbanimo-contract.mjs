import { access, copyFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const explicit = process.env.CERBANIMO_REPO;
const candidates = [explicit, path.resolve('..', 'Cerbanimo'), path.resolve('..', 'cerbanimo')].filter(Boolean);
let source;
for (const candidate of candidates) {
  const directory = path.join(candidate, 'packages', 'api-contract', 'src');
  try { await access(path.join(directory, 'index.js')); source = directory; break; } catch {}
}
if (!source) throw new Error('Set CERBANIMO_REPO to the Cerbanimo checkout before syncing the contract.');
const destination = path.resolve('src', 'contracts', 'cerbanimo.generated.d.ts');
await copyFile(path.join(source, 'index.d.ts'), destination);
const canonical = await import(`${pathToFileURL(path.join(source, 'index.js')).href}?contract-sync=${Date.now()}`);
const identityDestination = path.resolve('src', 'contracts', 'cerbanimo.identity.json');
await writeFile(identityDestination, `${JSON.stringify({
  contractVersion: canonical.CONTRACT_VERSION,
  digest: canonical.CONTRACT_SCHEMA_DIGEST,
  schemas: Object.keys(canonical.apiContractSchemas),
}, null, 2)}\n`, 'utf8');
console.log(`Synced ${source} -> ${destination} and ${identityDestination}`);
