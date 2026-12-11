// agent-card.mjs: one agent's status and set-up, read from the JSON and Markdown files in its home repository.
// Owner: cl-8.jml@dinis (the JML agent keeps the schema and the visualisation). Schema: agent.card/0.1.
// Basis: Dinis Cruz, 11 Dec 2026 10:51:35Z and 10:56:44Z, in cl-8.maestro gen 15's session (read at source by cl-8.jml gen 4):
// one command to see an agent's status and set-up (Licence to Operate, AgileCell, Agent Behaviour Policy, what it works on,
// blockers, dependencies, decisions), on a site too; JML defines the schemas and visualisations; the scripts live on the JML site.
//
// Usage (Node 18+, no dependencies, reads local clones only, no network):
//   node agent-card.mjs --root <dir of clones> --repo SovereignWebsite/Site__Agent__X --area site/factory/dinis-cruz/cl-8/x [--ledger <ledger.json>] [--reviews <dir>] [--json]
// <root>/<repo name> (no owner level, e.g. <root>/Site__Agent__X) must be a clone of the repository.
// now and blockers are scraped from now.md prose in 0.1 and can be stale; 0.2 reads small JSON blocks instead. Prints plain text by default, the card JSON with --json.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export const SCHEMA = 'agent.card/0.1';
const readJson = (p) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; } };
const readText = (p) => { try { return readFileSync(p, 'utf8'); } catch { return ''; } };
const str = (v) => (v == null ? '' : typeof v === 'string' ? v : JSON.stringify(v));

// A repository slot (agent, cell or delivery) from any of the shapes agents use; returns {state, value}.
// state: "named" (a repository is named), "none" (absent, with the agent's reason), "missing" (the agent says nothing).
function slot(v) {
  if (v == null || (Array.isArray(v) && v.length === 0)) return { state: v == null ? 'missing' : 'none', value: v == null ? '' : 'empty list' };
  const s = Array.isArray(v) ? v.map((x) => (typeof x === 'object' ? x.repo || x.name || str(x) : x)).join('; ') : typeof v === 'object' ? (v.repo || v.name || '') + (v.note ? ` (${v.note})` : '') || str(v) : String(v);
  if (/^\s*(none|missing|n\/a|null)\b/i.test(s) || (typeof v === 'object' && !Array.isArray(v) && v.name === null && !v.repo)) return { state: 'none', value: s };
  return /[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+|Site__|AgileCell__/.test(s) ? { state: 'named', value: s } : { state: 'none', value: s };
}
// Key names seen in cl-8 setup.json files on 11 Dec 2026, mapped to the three slots. agent.card/0.1 asks for
// repositories {agent, cell, delivery}; the aliases are read so that today's files can be swept, and reported.
const ALIASES = { agent: ['agent', 'agent_type', 'home'], cell: ['cell'], delivery: ['delivery', 'project', 'where_i_work', 'work'] };
export function threeRepositories(setup) {
  const objs = [setup.three_repositories, setup.repositories_by_kind, setup.repositories].filter((r) => r && typeof r === 'object' && !Array.isArray(r));
  const pick = (k) => { for (const o of objs) for (const n of ALIASES[k]) if (n in o) return { v: o[n], key: n }; return null; };
  const home = setup.home_repository || setup.agent_repo;
  const out = {}, keys = [];
  for (const k of ['agent', 'cell', 'delivery']) {
    const p = pick(k);
    if (p) keys.push(p.key);
    out[k] = slot(p ? p.v : k === 'agent' && home ? (home.repo || home) : null);
  }
  out.source = keys.length ? (keys.every((n) => ['agent', 'cell', 'delivery'].includes(n)) ? 'agent/cell/delivery' : `aliases: ${keys.join(', ')}`) : home ? 'home only' : 'none';
  return out;
}
// The first lines of now.md under its first heading, and any line naming a block, wait or decision.
function nowSummary(text) {
  const lines = text.split('\n');
  const head = (lines.find((l) => l.startsWith('#')) || '').replace(/^#+\s*/, '');
  const cost = (lines.find((l) => /\bcost\b/i.test(l) && /usd|\$|token/i.test(l)) || '').replace(/^[-*\s]+/, '').slice(0, 200);
  const first = lines.filter((l) => /^\s*[-*]\s/.test(l)).slice(0, 4).map((l) => l.replace(/^\s*[-*]\s+/, '').slice(0, 220));
  const blockers = lines.filter((l) => /\b(blocked|blocker|waiting on|waits on|needs dinis|decision)\b/i.test(l)).slice(0, 6).map((l) => l.replace(/^\s*[-*#]+\s*/, '').slice(0, 220));
  return { heading: head, cost, top: first, blockers };
}
function abpSummary(abp) {
  if (!abp) return null;
  const keeper = abp.roles?.keeper || {};
  return { version: abp.version || null, may_change: keeper.may_change || [], needs_owner_yes: keeper.needs_owner_yes || [], enforced_today: abp.enforced_today || null };
}

export function makeCard({ root, repo, area, ledger = null, reviewsDir = null }) {
  const dir = join(root, repo.split('/').pop());
  const A = join(dir, area);
  const setup = readJson(join(A, 'setup.json')) || {};
  const agent = readJson(join(A, 'agent.json')) || {};
  const name = setup.agent || agent.agent || agent.name || area.split('/').pop();
  const gen = setup.generation ?? agent.generation ?? null;
  const session = setup.session || agent.session || '';
  const lic = (ledger?.licences || []).find((l) => l.agent?.split('@')[0] === String(name).split('@')[0].split(' ')[0] && (gen == null || l.generation === gen));
  const reviewFile = reviewsDir && gen != null ? join(reviewsDir, `${String(name).split('@')[0].split(' ')[0]}-gen${gen}`, 'jml.json') : null;
  const jml = reviewFile && existsSync(reviewFile) ? readJson(reviewFile) : null;
  const cell = setup.cell_map ?? setup.cell ?? null;
  const card = {
    schema: SCHEMA,
    agent: name, generation: gen, session,
    title: setup.title || agent.title || null,
    home: { repo, area },
    parent: setup.parent ?? agent.parent ?? null,
    key: setup.key ?? agent.key ?? agent.keys ?? null,
    recycle: setup.recycle ?? setup.compaction ?? null,
    lane: setup.lane ?? null,
    repositories: threeRepositories(setup),
    cell: cell,
    licence: { ledger_state: lic ? lic.state : 'none issued', jml_review: jml ? jml.result : 'not reviewed', jml_review_file: jml ? reviewFile.split('/site/').pop() : null },
    abp: abpSummary(readJson(join(dir, 'site/policy/abp.json'))),
    now: nowSummary(readText(join(A, 'now.md'))),
    waiting_on: agent.waiting_on || setup.blockers || [],
    secrets_incidents: setup.secrets_incidents ?? null,
    files: Object.fromEntries(['setup.json', 'agent.json', 'now.md', 'role.md', 'restart.md'].map((f) => [f, existsSync(join(A, f))])),
    compact_hook: readText(join(dir, '.claude/settings.json')).includes('compact'),
  };
  card.gaps = [
    ...['agent', 'cell', 'delivery'].filter((k) => card.repositories[k].state === 'missing').map((k) => `repositories.${k} not stated`),
    ...(card.parent ? [] : ['no parent']), ...(card.recycle ? [] : ['no recycle rule']), ...(card.lane ? [] : ['no lane']),
    ...(card.now.cost ? [] : ['no cost line']), ...(card.compact_hook ? [] : ['no compact hook at the root']),
    ...Object.entries(card.files).filter(([, v]) => !v).map(([f]) => `no ${f}`),
  ];
  return card;
}

export function cardText(c) {
  const r = c.repositories, mark = (s) => { const w = { named: 'ok', none: 'none', missing: 'MISSING' }[s.state]; const v = (s.value || '').replace(/^\s*none\s*:\s*/i, ''); return w + (v ? `: ${v}` : ''); };
  return [
    `${c.agent} (gen ${c.generation ?? '?'})  ${c.title || ''}`,
    `  session   ${c.session}`,
    `  home      ${c.home.repo} ${c.home.area}`,
    `  parent    ${str(c.parent).slice(0, 160)}`,
    `  licence   ledger: ${c.licence.ledger_state}; JML review: ${c.licence.jml_review}`,
    `  repos     agent ${mark(r.agent)}`, `            cell  ${mark(r.cell)}`, `            delivery ${mark(r.delivery)}`,
    `  cell      ${str(c.cell).slice(0, 160)}`,
    `  ABP       ${c.abp ? `agents may change ${c.abp.may_change.join(', ')}` : 'no site/policy/abp.json'}`,
    `  now       (from now.md prose, may be stale) ${c.now.heading}`, ...c.now.top.map((l) => `            - ${l}`),
    `  cost      ${c.now.cost || '(none)'}`,
    `  blockers  (from prose) ${c.now.blockers.length ? '' : '(none found)'}`, ...c.now.blockers.map((l) => `            - ${l}`),
    `  gaps      ${c.gaps.length ? c.gaps.join('; ') : 'none'}`,
  ].join('\n');
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const a = process.argv.slice(2), get = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  if (!get('--root') || !get('--repo') || !get('--area')) { console.error('usage: node agent-card.mjs --root <dir holding <repo name>/ clones, no owner level> --repo <owner/name> --area <path> [--ledger <file>] [--reviews <dir>] [--json]'); process.exit(2); }
  const card = makeCard({ root: get('--root'), repo: get('--repo'), area: get('--area'), ledger: get('--ledger') ? readJson(get('--ledger')) : null, reviewsDir: get('--reviews') });
  console.log(a.includes('--json') ? JSON.stringify(card, null, 1) : cardText(card));
}
