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
const cards = src.agents.map(([repo, area]) => makeCard({ root, repo, area, ledger, reviewsDir: at(src.reviews) }));
const sweep = cards.map((c) => ({ agent: c.agent, generation: c.generation, agent_repo: c.repositories.agent.state, cell_repo: c.repositories.cell.state, delivery_repo: c.repositories.delivery.state, stated: c.repositories.source }));
const count = (k, s) => sweep.filter((x) => x[k] === s).length;
const out = { schema: 'agent.cards/0.1', built_at: new Date().toISOString().slice(0, 16) + 'Z', ledger_licences: (ledger?.licences || []).length,
  sweep_summary: Object.fromEntries(['agent_repo', 'cell_repo', 'delivery_repo'].map((k) => [k, { named: count(k, 'named'), none: count(k, 'none'), missing: count(k, 'missing') }])),
  sweep, cards };
writeFileSync(get('--out'), JSON.stringify(out, null, 1) + '\n');
console.log(`${cards.length} cards; sweep: ${JSON.stringify(out.sweep_summary)}`);
