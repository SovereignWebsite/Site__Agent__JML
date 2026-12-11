// build-cards.mjs: every card in a sources list, plus the three-repository sweep, into one JSON file.
// Owner: cl-8.jml@dinis. Usage: node build-cards.mjs --root <dir of clones> --sources <x.sources.json> --out <cards.json>
// Reads local clones only (<root>/<repo name>); no network. The page site/cards/ draws the output.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { makeCard } from './agent-card.mjs';
const a = process.argv.slice(2), get = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
const root = get('--root'), src = JSON.parse(readFileSync(get('--sources'), 'utf8'));
const at = (x) => join(root, x.repo.split('/').pop(), x.path);
let ledger = null; try { ledger = JSON.parse(readFileSync(at(src.ledger), 'utf8')); } catch {}
// Public build (default): only structural fields. Free text from now.md, lanes, cell notes and waiting lists can carry vault ids,
// private names or matters under the disclosure hold, so they stay in the terminal (agent-card.mjs) and never reach the site.
// --private keeps everything, for a local file only.
const full = src.agents.map(([repo, area]) => makeCard({ root, repo, area, ledger, reviewsDir: at(src.reviews) }));
const slotPublic = (x) => ({ state: x.state, repo: x.state === 'named' ? ((x.value.match(/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/) || [''])[0]) : '' });
const publicCard = (c) => ({ schema: c.schema, agent: c.agent, generation: c.generation, session: c.session, home: c.home,
  repositories: { agent: slotPublic(c.repositories.agent), cell: slotPublic(c.repositories.cell), delivery: slotPublic(c.repositories.delivery), source: c.repositories.source },
  licence: { ledger_state: c.licence.ledger_state, jml_review: c.licence.jml_review }, abp: c.abp ? { may_change: c.abp.may_change, needs_owner_yes: c.abp.needs_owner_yes } : null,
  has: { parent: !!c.parent, lane: !!c.lane, recycle: !!c.recycle, cost_line: !!c.now.cost, cell_map: !!c.cell, compact_hook: c.compact_hook, files: c.files }, gaps: c.gaps });
const cards = a.includes('--private') ? full : full.map(publicCard);
const sweep = cards.map((c) => ({ agent: c.agent, generation: c.generation, agent_repo: c.repositories.agent.state, cell_repo: c.repositories.cell.state, delivery_repo: c.repositories.delivery.state, stated: c.repositories.source }));
const count = (k, s) => sweep.filter((x) => x[k] === s).length;
const out = { schema: 'agent.cards/0.1', built_at: new Date().toISOString().slice(0, 16) + 'Z', ledger_licences: (ledger?.licences || []).length,
  sweep_summary: Object.fromEntries(['agent_repo', 'cell_repo', 'delivery_repo'].map((k) => [k, { named: count(k, 'named'), none: count(k, 'none'), missing: count(k, 'missing') }])),
  sweep, cards };
// Build check (cl-8.security gen 6, 11 Dec 2026): the public output must hold no vault id and no name on a deny list.
// Vault ids come from cl-8.maestro's key register in a local clone (--register); names from a local, uncommitted file (--deny-names, one per line).
const text = JSON.stringify(out);
const deny = [];
const reg = get('--register'); if (reg) { const r = JSON.parse(readFileSync(reg, 'utf8')); JSON.stringify(r).replace(/\b(?:vault|vaults?)["\s:]*"?([a-z0-9]{8})\b/gi, (m, id) => deny.push(id)); for (const v of (r.entries || r.vaults || [])) if (v && v.id) deny.push(v.id); }
const dn = get('--deny-names'); if (dn) deny.push(...readFileSync(dn, 'utf8').split('\n').map((x) => x.trim()).filter(Boolean));
const hits = [...new Set(deny)].filter((w) => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(text));
if (!a.includes('--private') && hits.length) { console.error(`build-cards: refused: the public output holds ${hits.length} denied term(s); nothing written`); process.exit(1); }
writeFileSync(get('--out'), JSON.stringify(out, null, 1) + '\n');
console.log(`${cards.length} cards; sweep: ${JSON.stringify(out.sweep_summary)}`);
