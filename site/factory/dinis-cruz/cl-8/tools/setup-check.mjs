// Pre-flight for an agent's setup, run by the starter BEFORE the session is created, and by the JML agent at any time.
// Reads only, from public GitHub (git ls-remote and raw files). Draft by cl-8.jml@dinis, 3 Dec 2026.
//   node setup-check.mjs <setup.json | setup-map.json> [--agent <name@owner>]
// For each repository the agent needs (agent_repo first, then needs[]): does it exist, does its site/policy/abp.json
// name the agent (or its role), and for the agent repository, is the agent's key already published there.
// Prints one line per repository and a verdict: ready, or what must happen first and who decides it.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const file = process.argv[2];
const only = process.argv.includes('--agent') ? process.argv[process.argv.indexOf('--agent') + 1] : null;
const doc = JSON.parse(readFileSync(file, 'utf8'));
const entries = (doc.agents || [doc]).filter((e) => !only || e.agent === only);

const exists = (repo) => { try { execFileSync('git', ['ls-remote', '--heads', `https://github.com/${repo}.git`], { stdio: ['ignore', 'pipe', 'pipe'], timeout: 20000 }); return true; } catch { return false; } };
const raw = async (repo, path) => { try { const r = await fetch(`https://raw.githubusercontent.com/${repo}/dev/${path}`); return r.ok ? await r.text() : null; } catch { return null; } };

for (const e of entries) {
  const name = e.agent.split('@')[0], role = name.split('.').slice(1).join('.');
  const repos = [{ ...e.agent_repo, home: true }, ...(e.needs || [])];
  const todo = [];
  console.log(`\n${e.agent}  (cell: ${e.cell || '-'})`);
  for (const r of repos) {
    const ok = exists(r.repo);
    let abp = '-', key = '';
    if (ok) {
      const policy = (await raw(r.repo, 'site/policy/abp.json')) || (await raw(r.repo, 'policy/abp.json'));
      const template = policy && !/"agents"\s*:/.test(policy) && /"keeper"\s*:/.test(policy);
      if (!policy) abp = 'no ABP on dev';
      else if (policy.includes(e.agent) || policy.includes(name)) abp = 'names the agent';
      else if (r.access !== 'push') abp = 'not named (read: fine if public)';
      else abp = template ? 'template ABP: one unnamed "keeper" role, no agent named' : 'agent list does NOT include it';
      if (r.home) key = (await raw(r.repo, `site/keys/${name}.json`)) ? 'key published' : 'no key yet (joiner step 4)';
    }
    console.log(`  ${r.home ? 'home' : 'need'} ${r.access.padEnd(4)} ${r.repo.padEnd(48)} ${ok ? 'exists' : 'MISSING'}  ${abp}${key ? '  ' + key : ''}`);
    if (!ok) todo.push(`${r.repo}: request it (a factory files the IaC request; Dinis merges)`);
    else if (r.access === 'push' && abp !== 'names the agent') todo.push(`${r.repo}: ${abp.startsWith('template') ? 'Dinis names ' + e.agent + ' a keeper (or the ABP gains an agents list)' : 'an ABP agents entry for ' + e.agent} (owner\'s yes: Dinis)`);
  }
  todo.push('push attach in the new session: start it with source_url = the home, and Dinis\'s word in that session for the rest (a brief alone is refused)');
  console.log(todo.length > 1 ? `  NOT READY:\n    - ${todo.join('\n    - ')}` : `  READY (then: ${todo[0]})`);
}
