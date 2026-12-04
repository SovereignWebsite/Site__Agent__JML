// Render an agent.jml/1 checklist for Dinis. By cl-8.jml@dinis, from cl-8.maestro's jml-ascii.mjs.
// Default: plain lines and short lists that wrap on a phone, with no boxes, no code block and no columns
// (Dinis, ~02:07 UTC 4 Dec 2026, relayed by cl-8.decisions and cl-8.maestro: "the way the pre works is not very
// friendly here in the iPhone"). The output is also valid Markdown, so jml.md shows as a list on GitHub.
//   node jml-ascii.mjs <jml.json>              plain lines (default, for Dinis)
//   node jml-ascii.mjs <jml.json> --box [W]    the old boxed layout, W wide (default 80), for terminals only
import { readFileSync } from 'node:fs';
const j = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const n = (s) => j.checks.filter((c) => c.status === s).length;
const groups = [...new Set(j.checks.map((c) => c.group))];

if (!process.argv.includes('--box')) {
  const mark = { done: '✅', partial: '🟠', missing: '❌', 'n/a': '➖' };
  const out = [`**JML ${j.event}: ${j.agent}**`, '', `${j.account || ''}, ${j.at}`, '',
    `${n('done')} of ${j.checks.length} done, ${n('partial')} partial, ${n('missing')} missing, ${n('n/a')} n/a.`, ''];
  for (const g of groups) {
    const cs = j.checks.filter((c) => c.group === g), ok = cs.filter((c) => c.status === 'done' || c.status === 'n/a').length;
    out.push(`**${g[0].toUpperCase() + g.slice(1)}** ${ok}/${cs.length}`, '');
    for (const c of cs) {
      out.push(`- ${mark[c.status] ?? '?'} ${c.id}${c.proof === 'session' ? ' (self-attested)' : ''}`);
      if (c.status !== 'done' && c.note) out.push(`  - ${c.note}`);
    }
    out.push('');
  }
  out.push('✅ done, 🟠 partial, ❌ missing, ➖ n/a.');
  console.log(out.join('\n'));
} else {
  const i = process.argv.indexOf('--box'), W = Math.max(30, +(process.argv[i + 1]) || 80), inner = W - 4;
  const mark = { done: '[x]', partial: '[~]', missing: '[ ]', 'n/a': '[-]' };
  const line = (s = '') => '| ' + String(s).slice(0, inner).padEnd(inner) + ' |';
  const rule = (ch = '-') => '+' + ch.repeat(W - 2) + '+';
  const out = [rule('='), line(`AGENT JML  ${j.event.toUpperCase()}  ${j.agent}`), line(`account ${j.account}   at ${j.at}`), line(j.session), rule('=')];
  for (const g of groups) {
    const cs = j.checks.filter((c) => c.group === g), ok = cs.filter((c) => c.status === 'done' || c.status === 'n/a').length;
    out.push(line(`${g.toUpperCase()} ${ok}/${cs.length}`));
    for (const c of cs) {
      out.push(line(`  ${mark[c.status] ?? '[?]'} ${c.id.padEnd(17)} ${c.proof === 'session' ? '(self)' : '      '} ${c.label || ''}`));
      if (c.status !== 'done' && c.note) out.push(line(`        > ${c.note}`));
    }
    out.push(rule());
  }
  out.push(line(`done ${n('done')}  partial ${n('partial')}  missing ${n('missing')}  n/a ${n('n/a')}   of ${j.checks.length}`), rule('='));
  console.log(out.join('\n'));
}
