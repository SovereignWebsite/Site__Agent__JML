// Draft (cl-8.jml gen 4, 2026-12-10): the Licence: trailer check, proposed as an addition to .github/ci/signers.mjs.
// Basis: Dinis Cruz, 10 Dec 2026 15:31:20 UTC, in cl-8.maestro gen 14's session (event d0ddd94b):
// "yes, go with the Licence trailer and CI check". Not live: signers.mjs is managed by the IaC (seed/managed-history.json),
// so this goes to infra and security to merge there; it switches on once licences can be issued.
//
// For each commit that passed the agent-signature check (principal = the agent whose published key signed it):
//   1. it carries exactly one trailer "Licence: <account>/<agent short>/gen<N>@<ledger commit>";
//   2. that ledger entry exists at that commit, names the same agent, and is active (not revoked or superseded)
//      at the commit's author date;
//   3. this repository, the cell (if the entry names cells, the commit's repository must belong to one of them)
//      and the environment are within the entry's scope.
// ledgerAt(commit) returns the ledger JSON at that commit of the issuer's repository, or null. No network here.
export const LICENCE = /^([a-z0-9-]+)\/([a-z0-9.-]+)\/gen(\d+)@([0-9a-f]{7,40})$/;

export function parseLicence(values) {
  if (values.length !== 1) return { error: values.length ? 'more than one Licence: trailer' : 'no Licence: trailer' };
  const m = values[0].trim().match(LICENCE);
  if (!m) return { error: `Licence: "${values[0]}" is not <account>/<agent>/gen<N>@<commit>` };
  return { account: m[1], agent: m[2], gen: Number(m[3]), at: m[4] };
}

// Ledger schema licence-ledger/0.1 (as every twin's: cl-1, cl-2, cl-3; confirmed by cl-8.licence-to-operate gen 1, 15:32Z):
// top level {schema, halt, switch_over, states, standing_conditions, round_order, reviewers, licences[]};
// each entry {agent: "cl-8.maestro@dinis", generation, session, state: issued|suspended|revoked|expired, state_at, by,
// folder, licence, issued_at?, reason?} plus, for cl-8, account, valid_until?, scope {repositories, cells, environment}.
// issued = covered; suspended, revoked = refused; expired = superseded (newer generation or archived session).
export function checkLicence({ principal, trailers, repo, env = null, when, ledgerAt }) {
  const l = parseLicence(trailers);
  if (l.error) return l.error;
  const signer = principal.split('@')[0];
  if (![l.agent, `${l.agent}-${l.gen}`, `${l.agent}-gen${l.gen}`].includes(signer)) return `Licence: names ${l.agent} gen ${l.gen}, but ${principal} signed`;
  const ledger = ledgerAt(l.at);
  if (!ledger) return `Licence: ledger commit ${l.at} not found`;
  if (ledger.halt) return `Licence: the ledger is halted at ${l.at}; nothing is active`;
  const e = (ledger.licences || []).find((x) => x.agent?.split('@')[0] === l.agent && x.generation === l.gen && (!x.account || x.account === l.account));
  if (!e) return `Licence: no ledger entry ${l.account}/${l.agent}/gen${l.gen} at ${l.at}`;
  if (e.state !== 'issued') return `Licence: ${l.agent} gen ${l.gen} is ${e.state}`;
  if (e.issued_at && when < e.issued_at) return `Licence: commit dated ${when}, before the licence was issued (${e.issued_at})`;
  if (e.valid_until && when > e.valid_until) return `Licence: expired ${e.valid_until}`;
  const s = e.scope;
  if (!s) return `Licence: the entry names no scope, so ${repo} cannot be shown to be covered`;
  if (!(s.repositories || []).includes(repo)) return `Licence: ${repo} is outside its scope (re-licence before pushing here)`;
  if (env && s.environment && s.environment !== env) return `Licence: environment ${env} is outside its scope`;
  return null; // covered
}
