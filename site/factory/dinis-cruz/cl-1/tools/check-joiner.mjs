#!/usr/bin/env node
// check-joiner.mjs: a joiner's set-up checks for account A JML reviews (draft, cl-1.jml@dinis gen 2).
// Node 22, no dependencies. Reads a local clone only; prints PASS / FAIL / WARN lines; exit 1 on any FAIL.
// Rules: Site__Agent__JML site/factory/dinis-cruz/cl-3/.agent-setup.md (2.6, 2.7, 3b, 4, 6.1, 6.3)
// and site/factory/dinis-cruz/cl-1/checks-account-a.md. Sources per item: ../templates/README.md.
// Usage:
//   node check-joiner.mjs --repo <clone> --agent <name@owner> --area <area path> --key-commit <sha> [--session <url>]
//   node check-joiner.mjs --repo <clone> --agent <name@owner> --area <area path> [--key-commit <sha>] --hash [--compare <prior.json>]
// It never prints file contents: secret findings name the path and the pattern only.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (!a.startsWith('--')) continue;
  const next = process.argv[i + 1];
  if (next === undefined || next.startsWith('--')) args[a.slice(2)] = true; else { args[a.slice(2)] = next; i++; }
}
if (!args.repo || !args.agent || !args.area || (!args['key-commit'] && !args.hash)) {
  console.error('usage: node check-joiner.mjs --repo <clone> --agent <name@owner> --area <area path> --key-commit <sha> [--session <url>] [--hash [--compare <prior.json>]]');
  process.exit(2);
}
const repo = args.repo, agent = args.agent, area = args.area.replace(/\/+$/, '');
const short = agent.split('@')[0];                       // cl-1.gcp
const account = short.split('.')[0];                     // cl-1
const ownerTag = agent.split('@')[1] || 'dinis';
const isMaestro = /\.maestro$/.test(short);
const git = (...a) => execFileSync('git', ['-C', repo, ...a], { encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'pipe'] });
const gitTry = (...a) => { try { return git(...a); } catch { return null; } };
const sid = s => (String(s || '').match(/session_[A-Za-z0-9]+/) || [null])[0];
let failed = false;
const out = (st, id, why) => { if (st === 'FAIL') failed = true; console.log(`${st.padEnd(4)} ${id}: ${why}`); };
const show = (rev, p) => gitTry('show', `${rev}:${p}`);

// ---------- --hash: carry-forward fingerprints (checks-account-a.md carry-forward, f65da9e) ----------
function normalise(text, keyCommit) {
  let t = text;
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  t = t.replace(new RegExp(esc(agent), 'g'), '<AGENT>').replace(new RegExp(esc(short), 'g'), '<AGENT>');
  t = t.replace(/https:\/\/claude\.ai\/code\/session_[A-Za-z0-9]+|session_[A-Za-z0-9]+/g, '<SESSION>');
  t = t.replace(/sha256:[0-9a-f]{8,64}|SHA256:[A-Za-z0-9+/=]{20,}/g, '<KEYFP>');
  t = t.replace(/(ecdsa-sha2-nistp256|ssh-ed25519|ssh-rsa) [A-Za-z0-9+/=]+/g, '<SSHKEY>');
  if (keyCommit) t = t.replace(new RegExp(`\\b${esc(keyCommit.slice(0, 7))}[0-9a-f]*\\b`, 'g'), '<KEYCOMMIT>');
  t = t.replace(/\bgen(eration)?\s*\d+\b|"generation":\s*\d+/gi, '<GEN>');
  t = t.replace(/\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2})?(\.\d+)?(Z|[+-]\d{2}:\d{2})?)?/g, '<DATE>');
  t = t.replace(/\b\d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*( \d{4})?\b/g, '<DATE>');
  t = t.replace(/~?\b\d{2}:\d{2}(:\d{2})?( ?UTC|Z)?/g, '<TIME>');
  return t;
}
// Canonical set, agreed with cl-1.licence-to-operate gen 4, 11 Dec (its book/README.md v0.2): area role.md, setup.json,
// start-prompt.md if filed, restart.md fixed sections (Key, Recycle) only; home .claude/settings.json and its compact hook
// script. Not hashed: now.md, agent.json, the home's CLAUDE.md (checked as A7). JSON on stdout; WARN lines on stderr.
function sections(text, re) {
  const lines = text.split('\n'), found = [];
  for (let i = 0; i < lines.length; i++) {
    const h = lines[i].match(/^(#{2,3})\s+(.*)$/);
    if (!h || !re.test(h[2]) || /hand-?over/i.test(h[2])) continue;
    let j = i + 1;
    while (j < lines.length && !(lines[j].match(/^(#{1,3})\s/) && lines[j].match(/^#+/)[0].length <= h[1].length)) j++;
    found.push(lines.slice(i, j).join('\n').trimEnd());
  }
  return found.length ? found.join('\n\n') : null;
}
if (args.hash) {
  const warn = m => console.error(`WARN hash: ${m}`);
  const sha = t => createHash('sha256').update(normalise(t, args['key-commit'])).digest('hex');
  const hashes = {};
  for (const f of ['role.md', 'setup.json', 'start-prompt.md']) {
    const t = show('HEAD', `${area}/${f}`);
    if (t !== null) hashes[`area/${f}`] = sha(t); else if (f !== 'start-prompt.md') warn(`${area}/${f} missing`);
  }
  const rs = show('HEAD', `${area}/restart.md`);
  if (rs === null) warn(`${area}/restart.md missing`);
  else {
    const key = sections(rs, /Key/), rec = sections(rs, /[Rr]ecycle/);
    if (key) hashes['area/restart.md#key'] = sha(key);
    if (rec) hashes['area/restart.md#recycle'] = sha(rec);
    if (!key || !rec) warn(`restart.md lacks ${[!key && '"## Key"', !rec && '"## Recycle"'].filter(Boolean).join(' and ')}: the fixed sections need "## Key" and "## Recycle" headings`);
  }
  const st = show('HEAD', '.claude/settings.json');
  if (st === null) warn('no .claude/settings.json in the home; no compact hook');
  else {
    hashes['home/.claude/settings.json'] = sha(st);
    let hook = null;
    try {
      for (const e of JSON.parse(st).hooks?.SessionStart || []) {
        if (!/\bcompact\b/.test(e.matcher || '')) continue;
        for (const h of e.hooks || []) {
          const m = String(h.command || '').match(/([\w.\/${}-]+\.(?:sh|mjs))\b/);
          if (m && !hook) hook = m[1].replace(/^\$\{?CLAUDE_PROJECT_DIR\}?\//, '').replace(/^\.\//, '');
        }
      }
    } catch { warn('.claude/settings.json is not valid JSON'); }
    if (!hook) warn('no compact hook');
    else { const t = show('HEAD', hook); t === null ? warn(`compact hook ${hook} named but missing`) : hashes[`home/${hook}`] = sha(t); }
  }
  if (!args.compare) { console.log(JSON.stringify(hashes, null, 1)); process.exit(0); }
  const prior = JSON.parse(readFileSync(args.compare, 'utf8'));
  for (const f of new Set([...Object.keys(prior), ...Object.keys(hashes)])) {
    if (!(f in hashes)) out('WARN', `carry-forward ${f}`, 'missing: in the prior hashes, not now');
    else if (!(f in prior)) out('WARN', `carry-forward ${f}`, 'new: not in the prior hashes, review it');
    else if (prior[f] === hashes[f]) out('PASS', `carry-forward ${f}`, 'same apart from name, session, key, generation and dates');
    else out('FAIL', `carry-forward ${f}`, 'changed: review it in full, not carried forward');
  }
  process.exit(failed ? 1 : 0);
}

// ---------- 1. key commit ----------
const keyCommit = git('rev-parse', args['key-commit']).trim();
const keyPath = `site/keys/${short}.json`;
const changes = git('show', '--no-renames', '--name-status', '--format=', keyCommit).trim().split('\n').filter(Boolean).map(l => l.split('\t'));
let signerOfKeyCommit = null; // key file whose ssh line should verify the key commit itself
const retiredRe = new RegExp(`^site/keys/retired/${short.replace(/\./g, '\\.')}-gen\\d+\\.json$`);
if (changes.length === 1 && changes[0][0] === 'A' && changes[0][1] === keyPath) {
  out('PASS', 'key-commit', `${keyCommit.slice(0, 7)} adds exactly one file, ${keyPath}`);
  signerOfKeyCommit = keyPath;
} else if (changes.length === 2 && changes.some(c => c[0] === 'M' && c[1] === keyPath) && changes.some(c => c[0] === 'A' && retiredRe.test(c[1]))) {
  const retired = changes.find(c => retiredRe.test(c[1]))[1];
  out('WARN', 'key-commit', `${keyCommit.slice(0, 7)} is an in-place swap (6.3): ${keyPath} replaced and the old key moved to ${retired}; checked against the outgoing key below`);
  signerOfKeyCommit = retired;
} else {
  out('FAIL', 'key-commit', `${keyCommit.slice(0, 7)} changes ${changes.map(c => c.join(' ')).join(', ')}; expected only "A ${keyPath}" (or an in-place swap with site/keys/retired/)`);
}
let keyFile = null;
try { keyFile = JSON.parse(show(keyCommit, keyPath)); } catch { out('FAIL', 'key-file', `${keyPath} missing or not JSON at ${keyCommit.slice(0, 7)}`); }
const session = args.session || keyFile?.session;
if (keyFile) {
  keyFile.agent === agent ? out('PASS', 'key-agent', `key file agent is ${agent}`) : out('FAIL', 'key-agent', `key file agent is "${keyFile.agent}", expected ${agent}`);
  if (args.session) sid(keyFile.session) === sid(args.session) ? out('PASS', 'key-session', `key file session matches ${sid(args.session)}`)
    : out('FAIL', 'key-session', `key file session ${sid(keyFile.session)} is not ${sid(args.session)}`);
  else out(keyFile.session ? 'PASS' : 'FAIL', 'key-session', keyFile.session ? `key file names ${sid(keyFile.session)} (no --session given to compare)` : 'key file has no session');
  if (!/^(ecdsa-sha2-nistp256|ssh-ed25519|ssh-rsa) /.test(keyFile.ssh || '')) out('FAIL', 'key-ssh', 'key file has no usable ssh line');
}

// ---------- 2. signatures and trailers ----------
function verify(commit, sshLine, principal) {
  const dir = mkdtempSync(join(tmpdir(), 'check-joiner-'));
  const allowed = join(dir, 'allowed_signers');
  writeFileSync(allowed, `${principal} ${sshLine}\n`);
  try {
    execFileSync('git', ['-C', repo, '-c', 'gpg.format=ssh', '-c', 'gpg.ssh.program=ssh-keygen', '-c', `gpg.ssh.allowedSignersFile=${allowed}`, 'verify-commit', commit], { stdio: 'pipe' });
    return true;
  } catch { return false; } finally { rmSync(dir, { recursive: true, force: true }); }
}
if (signerOfKeyCommit) {
  let k = null; try { k = JSON.parse(show(keyCommit, signerOfKeyCommit)); } catch {}
  if (k?.ssh) verify(keyCommit, k.ssh, k.agent || agent)
    ? out('PASS', 'key-commit-signature', `${keyCommit.slice(0, 7)} verifies against ${signerOfKeyCommit}`)
    : out('FAIL', 'key-commit-signature', `${keyCommit.slice(0, 7)} does not verify against ${signerOfKeyCommit}`);
}
if (keyFile?.ssh) {
  // Stop at the next change to the key file (a later swap hands the area to a successor).
  const later = git('rev-list', '--reverse', `${keyCommit}..HEAD`, '--', keyPath).trim().split('\n').filter(Boolean);
  const end = later.length ? `${later[0]}^` : 'HEAD';
  if (later.length) out('WARN', 'key-range', `${keyPath} changes again at ${later[0].slice(0, 7)}; commits checked up to it`);
  const commits = git('rev-list', '--reverse', `${keyCommit}..${end}`, '--', area).trim().split('\n').filter(Boolean);
  const bad = [], noTrailer = [];
  for (const c of commits) {
    if (!verify(c, keyFile.ssh, agent)) bad.push(c.slice(0, 7));
    const tr = git('log', '-1', '--format=%(trailers:key=Agent,valueonly,separator=|)%x00%(trailers:key=Claude-Session,valueonly,separator=|)', c).trim().split('\0');
    const okAgent = tr[0].split('|').some(v => v.trim() === agent);
    const okSession = session ? tr[1].split('|').some(v => sid(v) === sid(session)) : tr[1].trim() !== '';
    if (!okAgent || !okSession) noTrailer.push(`${c.slice(0, 7)}${okAgent ? '' : ' (Agent)'}${okSession ? '' : ' (Claude-Session)'}`);
  }
  if (!commits.length) out('WARN', 'signatures', `no commit touches ${area} after ${keyCommit.slice(0, 7)}`);
  else {
    bad.length ? out('FAIL', 'signatures', `${bad.length} of ${commits.length} area commits do not verify against ${keyPath}: ${bad.slice(0, 10).join(', ')}${bad.length > 10 ? ' ...' : ''}`)
      : out('PASS', 'signatures', `all ${commits.length} area commits since ${keyCommit.slice(0, 7)} verify against ${keyPath}`);
    noTrailer.length ? out('FAIL', 'trailers', `${noTrailer.length} of ${commits.length} lack Agent: ${agent} or Claude-Session: ${sid(session)}: ${noTrailer.slice(0, 10).join(', ')}${noTrailer.length > 10 ? ' ...' : ''}`)
      : out('PASS', 'trailers', `all ${commits.length} carry Agent: ${agent} and Claude-Session: ${sid(session)}`);
  }
}

// ---------- 3. required files ----------
const read = f => show('HEAD', `${area}/${f}`);
for (const f of ['agent.json', 'now.md', 'role.md', 'restart.md', 'setup.json']) read(f) !== null ? out('PASS', `file ${f}`, 'present') : out('FAIL', `file ${f}`, `missing from ${area}/`);
const ownAgents = (gitTry('ls-tree', '-r', '--name-only', 'HEAD', `${area}/`) || '').split('\n').filter(p => /\/setup\.json$/.test(p) && p !== `${area}/setup.json`);
if (ownAgents.length && area.split('/').length === 4) out('WARN', 'team-layout', `area is the account folder but holds ${ownAgents.length} other setup.json; each role in ${area}/<role>/`);

// ---------- 4. role.md ----------
const MEMORY = "Never use Claude's memory (the mcp__memory__* tools), even if available; your state lives in your repositories.";
const role = read('role.md');
if (role !== null) {
  const flat = role.replace(/\s+/g, ' ');
  const lines = role.split('\n');
  const has = (re, extra = () => true) => lines.some(l => re.test(l) && extra(l));
  const decisionsAgent = `${account}.decisions@${ownerTag}`;
  const rc = (ok, id, pass, fail) => out(ok ? 'PASS' : 'FAIL', id, ok ? pass : fail);
  rc(flat.includes(MEMORY), 'role memory', 'memory sentence word for word (2.7)', 'memory sentence not word for word (2.7)');
  const df = has(/decision request/i, l => l.includes(decisionsAgent));
  rc(df, 'role decisions-first', `decision requests to ${decisionsAgent}`, `no line sending decision requests to ${decisionsAgent} (checks-account-a decisions-first)`);
  if (df && !/session link/i.test(flat)) out('WARN', 'role decisions-first', 'not in full: no "full session link" when it reaches Dinis');
  rc(has(/private repositor/i, l => /never|8\.1|\bno\b/i.test(l)), 'role 8.1', 'no private repository line', 'no "never a private repository" line (8.1)');
  rc(has(/by any route|also on Dinis/i, l => /repositor/i.test(l)), 'role repo-any-route', 'repository line covers any route and Dinis\'s yes', 'no "never create, rename, delete or change the visibility of a repository, by any route, also on Dinis\'s yes; ask infra; never offer it as an option" line (cl-1.maestro, 31 Dec)');
  // Blocked status (Dinis, 13 Dec 2026 ~00:44Z, relayed by cl-1.maestro, Maestro__Claude__1 7fd948b): WARN until adopted in the standard.
  if (!(/🔴/.test(role) && /blocked/i.test(role) && /waiting_on/.test(role))) out('WARN', 'role blocked-status', 'no "when blocked: 🔴 in the title, tell the parent, record waiting_on" line (Dinis, 13 Dec)');
  else out('PASS', 'role blocked-status', 'when blocked: 🔴, tell the parent, waiting_on');
  rc(has(/start(s|ing)? or archiv/i), 'role start-or-archive', 'never starts or archives sessions', 'no "start or archive" sessions line (2.6)');
  rc(has(/wrong session/i, l => new RegExp(`${account}\\.[a-z]`).test(l)), 'role wrong-session', 'Wrong session line names owners', 'no Wrong session line naming an owner (2.6)');
  rc(has(/licen[cs]e/i, l => /question/i.test(l) && l.includes(`${account}.maestro`)), 'role licence-questions', `licence questions to ${account}.maestro`, `no line sending licence questions to ${account}.maestro (5b.2)`);
}

// ---------- 5. setup.json ----------
let setup = null;
try { setup = JSON.parse(read('setup.json')); out('PASS', 'setup parses', 'valid JSON'); } catch { if (read('setup.json') !== null) out('FAIL', 'setup parses', 'not valid JSON'); }
if (setup) {
  const get = p => p.split('.').reduce((o, k) => (o == null ? undefined : o[k]), setup);
  const required = ['schema', 'agent', 'session', 'generation', 'account', 'parent.agent', 'parent.session', 'started_at', 'basis.words', 'basis.where', 'basis.when',
    'lane', 'instructs', 'start_prompt', 'home_repository.repo', 'home_repository.branch', 'home_repository.area', 'home_repository.access', 'working_repositories',
    'key.file', 'key.commit', 'key.signing_fingerprint', 'title', 'wake', 'budget.owner', 'budget.paid_tools', 'budget.cost_line',
    'recycle.handover_file', 'recycle.successor_started_by', 'licence', 'credentials_used', 'memory', 'updated_at'];
  const missing = required.filter(p => get(p) === undefined || get(p) === '');
  missing.length ? out('FAIL', 'setup fields', `missing or empty: ${missing.join(', ')}`) : out('PASS', 'setup fields', `${required.length} required fields present`);
  if (typeof setup.title === 'string' && /<[a-z ]+>/i.test(setup.title)) out('FAIL', 'setup title', `title still holds template placeholders: ${setup.title}`);
  if (setup.agent && setup.agent !== agent) out('FAIL', 'setup agent', `setup.json agent "${setup.agent}" is not ${agent}`);
  const r = setup.recycle || {};
  const floor = isMaestro ? 700000 : 600000;
  if (typeof r.mark === 'number' && typeof r.recycle_by === 'number')
    (r.mark < floor || r.recycle_by < floor) ? out('WARN', 'setup recycle', `${r.mark}/${r.recycle_by} below the ${floor / 1000}k floor (Maestro CLAUDE.md, 11 Dec)`) : out('PASS', 'setup recycle', `${r.mark}/${r.recycle_by} as numbers`);
  else if (/compact/i.test(JSON.stringify(r))) out('WARN', 'setup recycle', 'compaction mode without mark and recycle_by as numbers');
  else out('FAIL', 'setup recycle', 'recycle.mark and recycle.recycle_by must be numbers');
  if (setup.basis?.when && !/\d{2}:\d{2}|unknown/i.test(setup.basis.when)) out('WARN', 'setup basis', 'basis.when has no time');
  if (setup.basis && !/event/i.test(JSON.stringify(setup.basis))) out('WARN', 'setup basis', 'basis has no event id');
  const lic = setup.licence;
  if (lic && (typeof lic !== 'object' || !('file' in lic) || !('commit' in lic))) out('FAIL', 'setup licence', 'licence must be {file, commit, state}');
  else if (lic && !('state' in lic)) out('WARN', 'setup licence', 'licence has no state');
  for (const w of Array.isArray(setup.working_repositories) ? setup.working_repositories : []) {
    const miss = ['repo', 'branch', 'role', 'access', 'push_needed', 'checked'].filter(k => w[k] === undefined || w[k] === '');
    if (miss.length) out('FAIL', `setup working ${w.repo || '?'}`, `missing ${miss.join(', ')}`);
    else if (!/\b[0-9a-f]{7,40}\b/.test(String(w.checked))) out('WARN', `setup working ${w.repo}`, `checked "${w.checked}" names no commit id`);
  }
  const all = JSON.stringify(setup);
  /private/i.test(all) ? out('PASS', 'setup 8.1', 'a private-repository statement is present') : out('FAIL', 'setup 8.1', 'no no-private-repository statement');
  /mcp__memory__/.test(String(setup.memory || '')) ? out('PASS', 'setup memory', 'memory statement present') : out('FAIL', 'setup memory', 'memory field lacks the mcp__memory__ statement');
  const cu = setup.credentials_used;
  if (cu && !(cu.not_used || cu.present_not_used || /not used/i.test(String(cu.rule || '') + String(cu.condition || '')))) out('WARN', 'setup credentials', 'credentials_used says nothing of credentials present and not used');
}

// ---------- 6. restart.md ----------
const restart = read('restart.md');
if (restart !== null) {
  restart.includes('site/keys/retired/') ? out('PASS', 'restart key-swap', 'mentions site/keys/retired/') : out('FAIL', 'restart key-swap', 'no site/keys/retired/ step (6.3)');
  if (!/compact/i.test(restart)) out('WARN', 'restart compaction', 'no after-compaction reread list');
}

// ---------- 7. times not later than the file's last commit ----------
const MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
for (const f of ['agent.json', 'now.md', 'role.md', 'restart.md', 'setup.json']) {
  const text = read(f); if (text === null) continue;
  const committed = new Date(git('log', '-1', '--format=%cI', 'HEAD', '--', `${area}/${f}`).trim());
  const day = committed.toISOString().slice(0, 10);
  const ahead = new Set();
  for (const line of text.split('\n')) {
    if (/until|expires|valid to|by \d/i.test(line)) continue;
    for (const m of line.matchAll(/(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?/g)) {
      const t = new Date(`${m[1]}T${m[2]}:${m[3]}:00Z`);
      if (t > committed) ahead.add(m[0]);
    }
    const namesDay = line.includes(day) || [...line.matchAll(/\b(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g)]
      .some(m => Number(m[1]) === committed.getUTCDate() && MON[m[2]] === committed.getUTCMonth());
    if (!namesDay) continue;
    for (const m of line.matchAll(/(?<![\dT])(\d{2}):(\d{2})(?::\d{2})? ?UTC/g)) {
      const t = new Date(`${day}T${m[1]}:${m[2]}:00Z`);
      if (t > committed) ahead.add(m[0]);
    }
  }
  ahead.size ? out('WARN', `times ${f}`, `later than its last commit (${committed.toISOString().slice(0, 19)}Z): ${[...ahead].slice(0, 6).join(', ')}`)
    : out('PASS', `times ${f}`, 'no written time later than its last commit');
}

// ---------- 8. crude secret scan (paths only) ----------
const PATTERNS = [['PEM private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/], ['AWS key id', /\bAKIA[0-9A-Z]{16}\b/], ['GitHub token', /\bghp_[A-Za-z0-9]{30,}/],
  ['sk- key', /(?<![A-Za-z0-9-])sk-[A-Za-z0-9_-]{20,}/], ['private-key field', new RegExp('private' + '_key')]];
const hits = [];
for (const p of (gitTry('ls-files', '--', `${area}/`) || '').split('\n').filter(Boolean)) {
  const text = show('HEAD', p); if (text === null) continue;
  for (const [name, re] of PATTERNS) if (re.test(text)) hits.push(`${p} (${name})`);
}
hits.length ? out('FAIL', 'secrets', `possible secret in: ${hits.join('; ')} (contents not printed)`) : out('PASS', 'secrets', 'none of the patterns found in tracked area files');

process.exit(failed ? 1 : 0);
