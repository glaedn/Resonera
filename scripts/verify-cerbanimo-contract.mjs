import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const identity = JSON.parse(await readFile(new URL('../src/contracts/cerbanimo.identity.json', import.meta.url), 'utf8'));
if (identity.contractVersion !== '1.0.0') throw new Error(`Unsupported Cerbanimo contract ${identity.contractVersion}`);
if (!/^sha256:[a-f0-9]{64}$/.test(identity.digest)) throw new Error('The checked-in Cerbanimo contract digest is invalid.');

const explicit = process.env.CERBANIMO_REPO;
const candidates = [explicit, path.resolve('..', 'Cerbanimo'), path.resolve('..', 'cerbanimo')].filter(Boolean);
let source;
for (const candidate of candidates) {
  const file = path.join(candidate, 'packages', 'api-contract', 'src', 'index.js');
  try { await access(file); source = file; break; } catch {}
}
if (!source) throw new Error('Set CERBANIMO_REPO to the Cerbanimo checkout for contract drift verification.');

const canonical = await import(`${pathToFileURL(source).href}?contract-audit=${Date.now()}`);
if (canonical.CONTRACT_VERSION !== identity.contractVersion) throw new Error(`Contract version drift: ${canonical.CONTRACT_VERSION} != ${identity.contractVersion}`);
if (canonical.CONTRACT_SCHEMA_DIGEST !== identity.digest) throw new Error(`Contract digest drift: ${canonical.CONTRACT_SCHEMA_DIGEST} != ${identity.digest}`);
const canonicalSchemas = Object.keys(canonical.apiContractSchemas).sort();
const checkedInSchemas = [...identity.schemas].sort();
if (JSON.stringify(canonicalSchemas) !== JSON.stringify(checkedInSchemas)) throw new Error(`Contract schema inventory drift: ${canonicalSchemas.join(', ')}`);
console.log(`Verified Resonera contract identity against ${source}`);
