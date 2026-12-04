// The account checklist a maestro runs at every active wake (Dinis, ~15:24 UTC 3 Dec 2026, relayed).
// Reads only (public GitHub raw files and git ls-remote). Draft by cl-8.jml@dinis, 3 Dec 2026.
//   node account-check.mjs <setup-map.json> [--verify <path to verify.mjs>]
// Per agent in the map: its home's HOLD.md, its repositories (setup-check.mjs does the full pre-flight), its setup.json
// and jml.json in its own area, and the jml.json's verify.mjs verdict. Then the account's governance group:
// panel (decisions + security + strategy + accountant, each its own agent) and abp-agent.
// Items it cannot see (list_sessions, wakes, leaver archives) are listed as "for the maestro, by hand".
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';

const map = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const verify = process.argv.includes('--verify') ? process.argv[process.argv.indexOf('--verify') + 1] : null;
const raw = async (repo, path) => { try { const r = await fetch(`https://raw.githubusercontent.com/${repo}/dev/${path}`); return r.ok ? await r.text() : null; } catch { return null; } };
const exists = (repo) => { try { execFileSync('git', ['ls-remote', '--heads', `https://github.com/${repo}.git`], { stdio: 'ignore', timeout: 20000 }); return true; } catch { return false; } };
const rows = []; const row = (who, check, verdict, why) => rows.push({ who, check, verdict, why });
const tmp = mkdtempSync(join(tmpdir(), 'acct-'));
const fetched = {};
const gitDir = (repo) => {
  if (repo in fetched) return fetched[repo];
  const d = join(tmp, repo.replace('/', '__'));
  try { execFileSync('git', ['init', '-q', d]); execFileSync('git', ['-C', d, 'fetch', '-q', '--depth', '50', '--filter=blob:none', `https://github.com/${repo}.git`, 'dev'], { stdio: 'ignore', timeout: 120000 }); fetched[repo] = d; }
  catch { fetched[repo] = null; }
  return fetched[repo];
};

for (const e of map.agents || []) {
  const home = e.agent_repo.repo, area = e.agent_repo.area.replace(/\/$/, ''), a = e.agent;
  if (!exists(home)) { row(a, 'home', 'failed', `${home} does not exist`); continue; }
  row(a, 'hold', (await raw(home, 'HOLD.md')) ? 'failed' : 'ok', (await raw(home, 'HOLD.md')) ? `HOLD.md in ${home}: stop` : 'no HOLD.md');
  const missing = (e.needs || []).filter((n) => !exists(n.repo)).map((n) => n.repo);
  row(a, 'repos', missing.length ? 'failed' : 'ok', missing.length ? `missing: ${missing.join(', ')}` : `${1 + (e.needs || []).length} repositories exist (run setup-check.mjs for policy)`);
  const setup = await raw(home, `${area}/setup.json`);
  row(a, 'setup.json', setup ? 'ok' : 'missing', setup ? `${area}/setup.json` : `no ${area}/setup.json in ${home}`);
  // progress committed (Dinis ~15:41 UTC 3 Dec): age of the last commit to the agent's area, from a light git fetch
  // (no file contents: --filter=blob:none, last 50 commits), one per home repository
  const dir = gitDir(home);
  const when = dir ? (() => { try { return execFileSync('git', ['-C', dir, 'log', '-1', '--format=%cI %h', 'FETCH_HEAD', '--', area], { encoding: 'utf8' }).trim(); } catch { return ''; } })() : '';
  if (!dir) row(a, 'progress', 'unknown', `could not fetch ${home}`);
  else if (!when) row(a, 'progress', 'missing', `no commit to ${area} in the last 50 on dev`);
  else { const [iso, h] = when.split(' '), age = (Date.now() - Date.parse(iso)) / 3.6e6; row(a, 'progress', age < 4 ? 'ok' : 'stale', `last commit to the area ${age.toFixed(1)} h ago (${h})`); }
  const jml = await raw(home, `${area}/jml.json`);
  if (!jml) { row(a, 'jml', 'missing', `no ${area}/jml.json in ${home}`); continue; }
  let j; try { j = JSON.parse(jml); } catch { row(a, 'jml', 'failed', 'jml.json is not JSON'); continue; }
  if (j.agent !== a) row(a, 'jml', 'failed', `jml.json is for ${j.agent}`);
  else if (verify) {
    const f = join(tmp, `${a}.json`); writeFileSync(f, jml);
    let out = '', ok = true; try { out = execFileSync('node', [verify, f], { encoding: 'utf8' }); } catch (x) { ok = false; out = String(x.stdout || ''); }
    row(a, 'jml', ok ? 'ok' : 'failed', `${j.event} ${j.at}: ${out.trim().split('\n').pop()}`);
  } else row(a, 'jml', 'ok', `${j.event} at ${j.at} (pass --verify to check it)`);
}

// governance (cl-8.decisions, Dinis ~15:08 UTC; records 2026-11-24__panel-of-five, 2026-11-24__panel-real-agents)
const roles = new Set((map.agents || []).map((e) => e.agent.split('@')[0].split('.').slice(1).join('.')));
const panel = ['decisions', 'security', 'strategy', 'accountant'], lack = panel.filter((r) => !roles.has(r));
row('account', 'panel', lack.length ? 'missing' : 'ok', lack.length ? `no ${lack.join(', ')} in the map (counsel when personal data or terms are touched)` : 'decisions, security, strategy, accountant (+ maestro)');
row('account', 'abp-agent', roles.has('abp') ? 'ok' : 'missing', roles.has('abp') ? 'an ABP agent is in the map' : 'no ABP agent in the map');

for (const r of rows) console.log(`${r.verdict.padEnd(8)} ${r.who.padEnd(28)} ${r.check.padEnd(11)} ${r.why}`);
console.log(`\nFor the maestro, by hand: each session's context_usage is under 250k (♻️ and handover at 250k, recycled by 300k; record 2026-12-04__no-auto-compaction); each session's title is "<health> <activity> <role> <name>" (titles v4, status.json: "<health> <activity> [📬] <role> <name>"), agrees with its now.md (flag a 📬 with no open answer in now.md to a question Dinis asked in that session), uses 🙋 only where Dinis must act in that session and only with 🟡 or 🔴 (never 🟢 🙋); archived ones "⚫ [archived] <name>, now <successor>"; each session was created with its agent repository as source_url (get_session; a refresh too); list_sessions agrees with the map (live sessions, models); each live agent's key active; stopped sessions have their leaver steps done or queued on Dinis's go; then one briefing commit (State:, Needs:, For maestros:).`);
const bad = rows.filter((r) => r.verdict !== 'ok').length;
console.log(`${map.account || ''}: ${rows.length} checks, ${bad} not ok.`);
process.exit(bad ? 1 : 0);
