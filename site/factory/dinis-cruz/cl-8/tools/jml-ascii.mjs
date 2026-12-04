// Render an agent.jml/1 checklist as ascii art for Dinis. By cl-8.jml@dinis, from cl-8.maestro's jml-ascii.mjs.
// Default: 30 characters wide, top to bottom, no side-by-side columns, so it reads on a phone
// (Dinis, ~02:07 UTC 4 Dec 2026, in cl-8.decisions's session, relayed by cl-8.maestro).
//   node jml-ascii.mjs <jml.json> [--width 30]      (--width 80 for the old wide layout)
import { readFileSync } from 'node:fs';
const j = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const W = process.argv.includes('--width') ? Math.max(24, +process.argv[process.argv.indexOf('--width') + 1]) : 30;
const mark = { done: '[x]', partial: '[~]', missing: '[ ]', 'n/a': '[-]' };
const inner = W - 4;
// wrap text into lines that fit, breaking long words
const wrap = (s, w = inner) => {
  const out = []; let cur = '';
  for (let word of String(s).split(/\s+/).filter(Boolean)) {
    while (word.length > w) { if (cur) { out.push(cur); cur = ''; } out.push(word.slice(0, w)); word = word.slice(w); }
    if (!cur) cur = word; else if ((cur + ' ' + word).length <= w) cur += ' ' + word; else { out.push(cur); cur = word; }
  }
  if (cur) out.push(cur);
  return out.length ? out : [''];
};
const line = (s = '') => '| ' + s.padEnd(inner) + ' |';
const lines = (s, indent = '') => wrap(s, inner - indent.length).map((l) => line(indent + l));
const rule = (ch = '-') => '+' + ch.repeat(W - 2) + '+';
const out = [rule('='), ...lines(`JML ${j.event.toUpperCase()}`), ...lines(j.agent), ...lines(`${j.account || ''} ${j.at}`), rule('=')];
for (const g of [...new Set(j.checks.map((c) => c.group))]) {
  const cs = j.checks.filter((c) => c.group === g), ok = cs.filter((c) => c.status === 'done' || c.status === 'n/a').length;
  const barW = inner, bar = '#'.repeat(Math.round(barW * ok / cs.length)).padEnd(barW, '.');
  out.push(line(`${g.toUpperCase()} ${ok}/${cs.length}`), line(bar.slice(0, inner)));
  for (const c of cs) {
    out.push(...lines(`${mark[c.status] ?? '[?]'} ${c.id}${c.proof === 'session' ? ' (self)' : ''}`));
    if (c.status !== 'done' && c.note) out.push(...lines(c.note, '  > '));
  }
  out.push(rule());
}
const n = (s) => j.checks.filter((c) => c.status === s).length;
out.push(...lines(`done ${n('done')} of ${j.checks.length}`), ...lines(`partial ${n('partial')}, missing ${n('missing')}, n/a ${n('n/a')}`));
out.push(...lines('[x] done [~] partial'), ...lines('[ ] missing [-] n/a'), ...lines('(self) self-attested'), rule('='));
console.log(out.join('\n'));
