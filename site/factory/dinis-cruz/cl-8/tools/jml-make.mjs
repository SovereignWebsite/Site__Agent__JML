// Make an agent.jml/1 checklist (joiner, mover, on-request or leaver) from an agent's clone, filling every check
// that can be proved from the clone, and leaving the session-only checks as "missing" with a note saying what to add.
// Reads only; it writes the json file and nothing else. Draft by cl-8.jml@dinis, 3 Dec 2026.
//
//   node jml-make.mjs --repo <clone> --agent <name@owner> --session <url> --area <path in repo>
//        [--event joiner|mover|leaver|on-request] [--account cl-8] [--cell <cell>] [--change "<from> to <to>"]
//        [--session-facts <facts.json>] [--out <path>/jml.json]
//
// --session-facts is an optional JSON object, keyed by check id, of the checks only the session can see
// (connectors, secrets, vaults, schedules, sessions, mandate, repos refusals, leaver checks). Each value is
// { status, evidence, note } as in the standard; proof is set to "session" unless the value gives one.
// Then:  node verify.mjs <out> --repo <clone>   and   node jml-ascii.mjs <out> > jml.txt
import { readFileSync, existsSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const arg = (k, d = '') => (process.argv.includes(`--${k}`) ? process.argv[process.argv.indexOf(`--${k}`) + 1] : d);
const repo = arg('repo'), agent = arg('agent'), session = arg('session'), area = arg('area').replace(/\/$/, '');
const event = arg('event', 'joiner');
if (!repo || !agent || !session || !area) { console.error('usage: node jml-make.mjs --repo <clone> --agent <name@owner> --session <url> --area <path> [--event ...] [--session-facts f.json] [--out f]'); process.exit(2); }
const out = arg('out', join(repo, area, event === 'leaver' ? 'jml-leaver.json' : 'jml.json'));
const facts = arg('session-facts') ? JSON.parse(readFileSync(arg('session-facts'), 'utf8')) : {};
const name = agent.split('@')[0];

const git = (...a) => { try { return execFileSync('git', ['-C', repo, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim(); } catch (x) { return null; } };
const sha = (p) => existsSync(join(repo, p)) ? createHash('sha256').update(readFileSync(join(repo, p))).digest('hex').slice(0, 16) : null;
const readJson = (p) => { try { return JSON.parse(readFileSync(join(repo, p), 'utf8')); } catch { return null; } };
const slug = (git('remote', 'get-url', 'origin') || '').replace(/^.*github\.com[/:]/, '').replace(/\.git$/, '');
const branch = git('rev-parse', '--abbrev-ref', 'HEAD') || 'dev';
const head = git('rev-parse', '--short', 'HEAD');
const blob = (p) => slug ? `https://github.com/${slug}/blob/${branch}/${p}` : p;
const tree = (p) => slug ? `https://github.com/${slug}/tree/${branch}/${p}` : p;

const checks = [];
// A check with no evidence cannot be public proof (verify.mjs fails it): it is counted as session-only.
const add = (group, id, label, status, proof, evidence, note = '') => checks.push({ group, id, label, status, proof: Object.keys(evidence).length ? proof : 'session', evidence, note });
const missing = (group, id, label, note) => add(group, id, label, 'missing', 'session', {}, note);

// The agent's own commits in this clone, oldest first (by Agent: trailer).
const mine = (git('log', '--reverse', '--format=%h %(trailers:key=Agent,valueonly,separator=%x2C)') || '').split('\n')
  .map((l) => l.split(' ')).filter(([, a]) => (a || '').trim() === agent).map(([h]) => h);
const last = mine[mine.length - 1], first = mine[0];

// identity
missing('identity', 'context', 'Context under 250k tokens (else ♻️ and handover; recycled by 300k)', 'session only: get_session external_metadata.context_usage.used_tokens, in --session-facts (record 2026-12-04__no-auto-compaction)');
missing('identity', 'title', 'Session title shows status, role marker and name', 'session only (get_session title): "<health> <activity> <role> <name>" (titles v4: Site__Agent__Maestro cl-8/status/status.json; 🙋 only with 🟡 or 🔴; 📬 only for an unseen answer to a question Dinis asked in this session); 🟣 at start, then the state, and now.md agrees');
if (last) add('identity', 'name', 'Name as signed', 'done', 'public', { commit: last, cmd: `git log -1 --format=%(trailers:key=Agent) ${last}`, out: `Agent: ${agent}` }, 'session title: add from get_session in --session-facts');
else missing('identity', 'name', 'Name as signed', `no commit with "Agent: ${agent}" in this clone`);
const aj = readJson(`${area}/agent.json`);
const ajText = aj ? JSON.stringify(aj) : '';
if (ajText.includes(session)) add('identity', 'session', 'Session', 'done', 'public', { url: blob(`${area}/agent.json`), quote: session });
else add('identity', 'session', 'Session', 'partial', 'session', { tool: 'get_session', result: session }, 'agent.json does not name this session yet');
const keyPath = `site/keys/${name}.json`, key = readJson(keyPath);
if (key) add('identity', 'key-published', 'Own signing key published', key.status === 'active' ? 'done' : 'partial', 'public',
  { url: blob(keyPath), commit: git('log', '--reverse', '--format=%h', '--', keyPath)?.split('\n')[0] || undefined, quote: `signing_fingerprint ${key.signing_fingerprint}` }, key.status === 'active' ? '' : `key status is ${key.status}`);
else missing('identity', 'key-published', 'Own signing key published', `no ${keyPath}: may be in SovereignWebsite__IaC team/keys.json; add the link`);
if (key) add('identity', 'still-live', 'The live key file is this session (not archived)', key.session === session ? 'done' : 'missing', 'public',
  { url: blob(keyPath), quote: `session ${key.session}` }, key.session === session ? '' : 'a newer session holds this identity: stop (Dinis, ~02:08 UTC 4 Dec)');
// team-key: a live entry for this name in SovereignWebsite__IaC team/keys.json with another key makes the signer check
// ignore the site key, so every commit fails Signers (incident 2026-12-04, cl-8.factory gens 2 to 6). --team-keys <file>, else fetched.
const TEAM_URL = 'https://raw.githubusercontent.com/SovereignWebsite/SovereignWebsite__IaC/dev/team/keys.json';
const TEAM_BLOB = 'https://github.com/SovereignWebsite/SovereignWebsite__IaC/blob/dev/team/keys.json';
let team = null;
try { team = JSON.parse(arg('team-keys') ? readFileSync(arg('team-keys'), 'utf8') : execFileSync('curl', ['-fsSL', '--max-time', '20', TEAM_URL], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })); } catch { team = null; }
const teamLive = team ? (team.keys || []).filter((e) => (e.agent || e.name) === agent && e.status === 'active') : [];
if (!team) add('identity', 'team-key', 'Team key list (IaC team/keys.json) agrees with this key', 'partial', 'session', {}, `could not read ${TEAM_URL}: check by hand`);
else if (!teamLive.length) add('identity', 'team-key', 'Team key list (IaC team/keys.json) agrees with this key', 'done', 'public', { url: TEAM_BLOB, quote: `no active entry for ${agent}: the site key counts` });
else if (key && teamLive.some((e) => e.signing_fingerprint === key.signing_fingerprint)) add('identity', 'team-key', 'Team key list (IaC team/keys.json) agrees with this key', 'done', 'public', { url: TEAM_BLOB, quote: `active entry signing_fingerprint ${key.signing_fingerprint}` });
else add('identity', 'team-key', 'Team key list (IaC team/keys.json) agrees with this key', 'missing', 'public', { url: TEAM_BLOB, quote: `active entry signing_fingerprint ${teamLive.map((e) => e.signing_fingerprint).join(', ')}` },
  `RELEASE-BLOCKING: the live team entry has another key, so Signers ignores ${keyPath} and fails every commit. ${event === 'leaver' ? 'Before the archive, ' : 'Now, '}open the IaC PR that retires the old entry and adds this key (through the agent whose IaC ABP covers team/keys.json), and mark it release-blocking for Dinis's merge`);
if (key?.ssh && last) {
  const d = mkdtempSync(join(tmpdir(), 'jml-')), allowed = join(d, 'allowed_signers');
  writeFileSync(allowed, `* ${key.ssh}\n`);
  let ok = false, msg = '';
  try { execFileSync('git', ['-C', repo, '-c', 'gpg.format=ssh', '-c', 'gpg.ssh.program=ssh-keygen', '-c', `gpg.ssh.allowedSignersFile=${allowed}`, 'verify-commit', last], { stdio: ['ignore', 'pipe', 'pipe'] }); ok = true; }
  catch (x) { msg = String(x.stderr || x.message).trim().split('\n').pop(); }
  add('identity', 'signing-verified', 'My commits verify against my key', ok ? 'done' : 'missing', 'public',
    ok ? { commit: last, cmd: `git verify-commit ${last} (allowed signers: ${keyPath} alone)`, out: `Good signature, ${key.signing_fingerprint}` } : {}, ok ? '' : `verify-commit ${last} failed: ${msg}`);
} else missing('identity', 'signing-verified', 'My commits verify against my key', last ? 'no published ssh key to verify against' : 'no commit of mine yet');
const files = ['agent.json', 'now.md', 'role.md', 'restart.md'], absent = files.filter((f) => !existsSync(join(repo, area, f)));
const listed = (existsSync(join(repo, 'site/factory/index.json')) && readFileSync(join(repo, 'site/factory/index.json'), 'utf8').includes(agent));
add('identity', 'area', 'Area files and index entry', !absent.length && listed ? 'done' : absent.length < 4 ? 'partial' : 'missing', 'public',
  absent.length < 4 ? { url: tree(area), path: area } : {}, [absent.length ? `missing ${absent.join(', ')}` : '', listed ? '' : 'not in site/factory/index.json'].filter(Boolean).join('; '));

// mandate
const role = existsSync(join(repo, area, 'role.md')) ? readFileSync(join(repo, area, 'role.md'), 'utf8') : '';
const instr = role.split('\n').find((l) => /instruct/i.test(l));
if (instr) add('mandate', 'instructs', 'Who instructs', 'done', 'public', { url: blob(`${area}/role.md`), quote: instr.replace(/^[-#*\s]+/, '').trim() });
else missing('mandate', 'instructs', 'Who instructs', 'role.md has no line saying who instructs');
missing('mandate', 'mandate', 'The words that started me', 'quote the words and their source in --session-facts');
const rt = aj?.reports_to || aj?.started_by;
if (rt) add('mandate', 'reports-to', 'Who I report to', 'done', 'public', { url: blob(`${area}/agent.json`), quote: `reports_to ${rt}` });
else missing('mandate', 'reports-to', 'Who I report to', 'agent.json has no reports_to or started_by');
const hasDo = /what i do|^\s*(does|owns|i do)\b/im.test(role), hasNever = /never/i.test(role);
add('mandate', 'role', 'Role, does and never', hasDo && hasNever ? 'done' : role ? 'partial' : 'missing', 'public', role ? { url: blob(`${area}/role.md`) } : {}, hasDo && hasNever ? '' : 'role.md needs "what I do" and "what I never do"');

// policy
const abpPath = 'site/policy/abp.json', abp = readJson(abpPath);
if (abp) add('policy', 'abp', 'ABP in force', 'done', 'public', { items: [{ repo: `${slug}@${head}`, path: abpPath, sha256: sha(abpPath) }] }, `version ${abp.version}`);
else missing('policy', 'abp', 'ABP in force', `no ${abpPath} in this clone`);
const abpText = abp ? JSON.stringify(abp) : '';
const roleIn = abp ? Object.keys(abp.roles || {}).find((r) => JSON.stringify(abp.roles[r]).includes(name)) : null;
if (roleIn) add('policy', 'grant', 'My role in the ABP', 'done', 'public', { url: blob(abpPath), quote: `role ${roleIn} names ${name}` });
else add('policy', 'grant', 'My role in the ABP', abp ? 'partial' : 'missing', abp ? 'public' : 'session', abp ? { url: blob(abpPath), quote: `roles: ${Object.keys(abp.roles || {}).join(', ')}; none names ${name}` } : {}, abp ? 'none: unidentified (the ABP does not name me)' : '');
if (existsSync(join(repo, 'CLAUDE.md'))) add('policy', 'claude-md', 'CLAUDE.md read', 'done', 'public', { items: [{ repo: `${slug}@${head}`, path: 'CLAUDE.md', sha256: sha('CLAUDE.md') }] });
else add('policy', 'claude-md', 'CLAUDE.md read', 'n/a', 'public', { cmd: 'test -e CLAUDE.md', out: 'absent' });
const hold = existsSync(join(repo, 'HOLD.md'));
add('policy', 'hold', 'No HOLD.md', hold ? 'missing' : 'done', 'public', { cmd: 'test -e HOLD.md', out: hold ? 'present: stop' : 'absent' }, hold ? 'HOLD.md exists: the agent must stop' : '');

// repositories: this clone is proven by a pushed commit; others come from the session
const pushed = last && git('branch', '-r', '--contains', last);
add('repositories', 'repos', 'Repositories and access', pushed ? 'done' : 'partial', 'public',
  { url: `https://github.com/${slug}`, cmd: `git branch -r --contains ${last || 'HEAD'}`, out: pushed || 'not on a remote branch' }, `${slug}: ${pushed ? 'push (shown by a pushed commit)' : 'read (clone)'}; add other repositories and refusals in --session-facts`);

// sync through GitHub (Dinis, ~15:41 UTC 3 Dec, in cl-8.conductor.aws's session, relayed): the session starts with its
// agent repository, and every question and progress step is committed to the area as it is made.
missing('repositories', 'home-at-start', 'Session created with its agent repository attached', 'session only: get_session sources, in --session-facts (a refresh too; refused repositories are attached later)');
const areaLog = git('log', '-1', '--format=%cI', '--', area);
const ageH = areaLog ? (Date.now() - Date.parse(areaLog)) / 3.6e6 : null;
const hasNow = existsSync(join(repo, area, 'now.md'));
add('repositories', 'progress-committed', 'Questions and progress committed to my area as made', hasNow && ageH !== null && ageH < 4 ? 'done' : hasNow ? 'partial' : 'missing', 'public',
  hasNow ? { url: blob(`${area}/now.md`), cmd: `git log -1 --format=%cI -- ${area}`, out: areaLog || 'no commit' } : {}, ageH !== null && ageH >= 4 ? `last commit to the area ${ageH.toFixed(1)} h ago` : '');

// access: only the session can see these
for (const [id, label] of [['connectors', 'Connectors'], ['secrets', 'Secrets held'], ['vaults', 'Vaults'], ['schedules', 'Scheduled wakes'], ['sessions', 'May start or archive sessions']])
  missing('access', id, label, 'session only: fill in --session-facts');

// leaver
if (event === 'leaver') {
  add('leaver', 'state-saved', 'now.md, restart.md and debrief committed', last ? 'partial' : 'missing', 'public', last ? { commit: last, url: tree(area) } : {}, 'confirm the debrief is in this commit');
  missing('leaver', 'handover', 'Successor named, or none', 'restart.md must say the same');
  add('leaver', 'keys-retired', 'Key marked retired', key && key.status !== 'active' ? 'done' : 'missing', 'public', key ? { url: blob(keyPath), quote: `status ${key.status}` } : {}, key?.status === 'active' ? `set "status": "retired" in ${keyPath} (and team/keys.json via the IaC keeper) before the archive` : '');
  missing('leaver', 'schedules-off', 'Wakes disabled', 'n/a if none');
  missing('leaver', 'run-report', 'Run report', 'abp/runs/<role>/');
  missing('leaver', 'title-archived', 'Title is ⚫ [archived] <name>, now <successor\'s full session link>, and the last message ends with that link, before the archive', 'set by the agent (⚫, last message) and the starter (rename) before archive; Dinis 14:25Z 4 Dec');
  missing('leaver', 'archived', 'Archived by the maestro with Dinis\'s word', 'written by the maestro after the archive');
}

// session facts override what the clone could not see
for (const [id, f] of Object.entries(facts)) {
  const c = checks.find((x) => x.id === id) || (checks.push({ group: f.group || 'other', id, label: f.label || id }), checks[checks.length - 1]);
  Object.assign(c, { proof: 'session', note: '' }, f);
}

const j = { schema: 'agent.jml/1', event, agent, account: arg('account', name.split('.')[0]), cell: arg('cell', ''), session,
  at: new Date().toISOString().slice(0, 16) + 'Z',
  standard: 'https://github.com/SovereignWebsite/Site__Agent__ABP/blob/dev/site/factory/dinis-cruz/account-d/jml/README.md',
  change: arg('change', ''), checks };
writeFileSync(out, JSON.stringify(j, null, 2) + '\n');
const n = (s) => checks.filter((c) => c.status === s).length;
console.log(`${out}: ${checks.length} checks; done ${n('done')}, partial ${n('partial')}, missing ${n('missing')}, n/a ${n('n/a')}`);
