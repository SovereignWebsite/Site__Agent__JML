// verify-tools.mjs: check JML's tools before running any of them. Fail closed: exit 1 on any doubt.
// Owner: cl-8.jml@dinis. Design: cl-8.security gen 6, 11 Dec 2026 (material; Dinis decides); draft, under security's review,
// not for use until that review passes.
// RUN THE COPY FROM A GIT CLONE OF SovereignWebsite/Site__Agent__JML YOU ALREADY TRUST, never the downloaded one: the
// manifest lists this file so you can see it changed, but a downloaded verifier cannot vouch for itself.
// Keep the pin (signing fingerprint) and the last accepted manifest version in your setup.json, as
// jml_tools: {pin, min_version}; raise min_version to the manifest's version after each manifest you accept.
// Run only the files the manifest lists.
//
//   node verify-tools.mjs --key <site/keys/cl-8.jml-<gen>.json from a git clone you already trust>
//                         --pin sha256:<signing fingerprint pinned in your setup.json>
//                         --dir <folder with the downloaded manifest.json, manifest.json.sig and scripts>
//                         [--min-version <last version you accepted>]
// Never fetch the key from the site that serves the scripts. This script makes no network calls.
// Checks: (1) the key's signing fingerprint equals the pin; (2) manifest.json.sig is an SSHSIG over the manifest bytes,
// namespace "jml-tools", by that key; (3) manifest version >= --min-version (no downgrade); (4) every file listed is
// present and its sha256 matches. Then run the scripts as `node <file>` or `python3 -I <file>`, never piped to a shell.
import { readFileSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { createHash, createPublicKey, verify } from 'node:crypto';

const NS = 'jml-tools';
const a = process.argv.slice(2), get = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
const fail = (m) => { console.error(`verify-tools: FAIL: ${m}`); process.exit(1); };
if (!get('--key') || !get('--pin') || !get('--dir')) fail('usage: --key <key json> --pin sha256:<fp> --dir <folder> [--min-version N]');

const rd = (b, o) => { const n = b.readUInt32BE(o); return [b.subarray(o + 4, o + 4 + n), o + 4 + n]; };
const str = (x) => { const b = Buffer.isBuffer(x) ? x : Buffer.from(x); const l = Buffer.alloc(4); l.writeUInt32BE(b.length); return Buffer.concat([l, b]); };

// 1. key and pin
let keyJson; try { keyJson = JSON.parse(readFileSync(get('--key'), 'utf8')); } catch { fail('cannot read the key file'); }
const pem = keyJson?.bundle?.sign; if (!pem) fail('key file has no bundle.sign');
const pub = createPublicKey(pem);
const fp = 'sha256:' + createHash('sha256').update(pub.export({ type: 'spki', format: 'der' })).digest('hex').slice(0, 16);
if (fp !== get('--pin')) fail(`key fingerprint ${fp} is not the pinned ${get('--pin')}`);
if (keyJson.status && keyJson.status !== 'active') fail(`key status is ${keyJson.status}`);

// 2. signature over the manifest bytes
const dir = get('--dir');
const manifestBytes = existsSync(join(dir, 'manifest.json')) ? readFileSync(join(dir, 'manifest.json')) : fail('no manifest.json');
const sigText = existsSync(join(dir, 'manifest.json.sig')) ? readFileSync(join(dir, 'manifest.json.sig'), 'utf8') : fail('no manifest.json.sig');
const m64 = sigText.match(/-----BEGIN SSH SIGNATURE-----([\s\S]*?)-----END SSH SIGNATURE-----/); if (!m64) fail('signature is not an SSH signature');
const sig = Buffer.from(m64[1].replace(/\s+/g, ''), 'base64');
if (sig.subarray(0, 6).toString() !== 'SSHSIG' || sig.readUInt32BE(6) !== 1) fail('not an SSHSIG v1 signature');
let o = 10, blob, ns, reserved, alg, s;
[blob, o] = rd(sig, o); [ns, o] = rd(sig, o); [reserved, o] = rd(sig, o); [alg, o] = rd(sig, o); [s, o] = rd(sig, o);
if (ns.toString() !== NS) fail(`signature namespace is "${ns}", not "${NS}"`);
if (alg.toString() !== 'sha512') fail('hash algorithm is not sha512');
// the public key inside the signature must be the pinned key
let p = 0, t, curve, q; [t, p] = rd(blob, p); [curve, p] = rd(blob, p); [q, p] = rd(blob, p);
const jwk = pub.export({ format: 'jwk' });
const qPinned = Buffer.concat([Buffer.from([4]), Buffer.from(jwk.x, 'base64url'), Buffer.from(jwk.y, 'base64url')]);
if (t.toString() !== 'ecdsa-sha2-nistp256' || !q.equals(qPinned)) fail('the signature was made by another key');
let sp = 0, salg, sdata; [salg, sp] = rd(s, sp); [sdata, sp] = rd(s, sp);
let rp = 0, r, ss; [r, rp] = rd(sdata, rp); [ss, rp] = rd(sdata, rp);
const pad = (x) => { x = x[0] === 0 ? x.subarray(1) : x; return Buffer.concat([Buffer.alloc(32 - x.length), x]); };
const signed = Buffer.concat([Buffer.from('SSHSIG'), str(NS), str(''), str('sha512'), str(createHash('sha512').update(manifestBytes).digest())]);
if (!verify('sha256', signed, { key: pub, dsaEncoding: 'ieee-p1363' }, Buffer.concat([pad(r), pad(ss)]))) fail('manifest signature does not verify');

// 3. version, no downgrade
let manifest; try { manifest = JSON.parse(manifestBytes.toString('utf8')); } catch { fail('manifest is not JSON'); }
if (!Number.isInteger(manifest.version)) fail('manifest has no integer version');
const min = Number(get('--min-version') || 0); if (manifest.version < min) fail(`manifest version ${manifest.version} is below ${min} (downgrade)`);

// 4. every file, its name, size and hash
const files = manifest.files && typeof manifest.files === 'object' ? Object.entries(manifest.files) : [];
if (!files.length) fail('manifest lists no files');
for (const [name, f] of files) {
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(name) || name === '.' || name === '..' || name !== basename(name)) fail(`file name "${name}" is not allowed`);
  const path = join(dir, name); if (!existsSync(path)) fail(`missing ${name}`);
  const bytes = readFileSync(path);
  if (!Number.isInteger(f.bytes) || bytes.length !== f.bytes) fail(`${name}: ${bytes.length} bytes, the manifest says ${f.bytes}`);
  const h = createHash('sha256').update(bytes).digest('hex');
  if (h !== f.sha256) fail(`${name}: sha256 ${h} is not the manifest's ${f.sha256}`);
}
console.log(`verify-tools: OK: manifest version ${manifest.version}, ${files.length} files (run only these: ${files.map(([n]) => n).join(', ')}), signed by ${keyJson.agent} (${fp})`);
