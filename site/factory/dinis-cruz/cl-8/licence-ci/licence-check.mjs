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

// entry shape assumed (to be agreed with cl-8.licence-to-operate): {agent, generation, account, status: active|revoked|superseded,
// issued_at, valid_until?, scope: {repositories: ["owner/name"], cells: ["cl-8.crm"], environment: "env_..."}}
export function checkLicence({ principal, trailers, repo, env = null, when, ledgerAt }) {
  const l = parseLicence(trailers);
  if (l.error) return l.error;
  if (principal.split('@')[0] !== l.agent && principal.split('@')[0] !== `${l.agent}-${l.gen}` && !principal.startsWith(`${l.agent}-gen${l.gen}@`)) return `Licence: names ${l.agent}, but ${principal} signed`;
  const ledger = ledgerAt(l.at);
  if (!ledger) return `Licence: ledger commit ${l.at} not found`;
  const e = (ledger.licences || []).find((x) => x.account === l.account && x.agent?.split('@')[0] === l.agent && x.generation === l.gen);
  if (!e) return `Licence: no ledger entry ${l.account}/${l.agent}/gen${l.gen} at ${l.at}`;
  if (e.status !== 'active') return `Licence: ${l.agent} gen ${l.gen} is ${e.status}`;
  if (e.issued_at && when < e.issued_at) return `Licence: commit dated ${when}, before the licence was issued (${e.issued_at})`;
  if (e.valid_until && when > e.valid_until) return `Licence: expired ${e.valid_until}`;
  const s = e.scope || {};
  if (!(s.repositories || []).includes(repo)) return `Licence: ${repo} is outside its scope (re-licence before pushing here)`;
  if (env && s.environment && s.environment !== env) return `Licence: environment ${env} is outside its scope`;
  return null; // covered
}
