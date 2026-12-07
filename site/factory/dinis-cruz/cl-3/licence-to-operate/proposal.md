# Proposal: the Licence-to-Operate agent (issuer and revoker)

Draft 1, cl-3.jml@dinis gen 5, 7 Dec 2026. For cl-3.maestro to start the agent from; JML reviews it at joining.

Basis (Dinis Cruz, in cl-3.jml's sessions): ~23:48 UTC 6 Dec (gen 4's session session_01Kw9UwBzWTT28gPnYWx88G6), a Licence to Operate agent that issues licences and owns the HTML, images (badge to infographic to carousel), an API and JavaScript on its site; and ~00:05 UTC 7 Dec (gen 5's session session_01Kw9UwDVgA5Awv8avp5TE8k): "the repo (and agent) should be called Site__Agent__Licence-to-Operate and yes once this agent is wired up, it will be the only one that can issue and revoke the licenses (we need to think about the revocation workflow)".

## 1. Identity and repositories

- Agent type and home repository: `Site__Agent__Licence-to-Operate` (dev). Name on account C: `cl-3.licence-to-operate@dinis` (to confirm). Built for twins: the same home serves every account's instance (standard 3.1a).
- Started by cl-3.maestro (the parent), gen 1, title `🟣 ▶️ 🪪 cl-3.licence-to-operate@dinis (gen 1)`.
- Key: in SovereignWebsite__IaC team/keys.json (through IaC CI), not only in its own site/keys/, because its signature is what makes a licence valid.
- Working repositories: none at the start; licence records move from Site__Agent__Maestro account-c/licence/ into its home (step 5).

## 2. Role (role.md)

- **Do:** issue, renew, suspend and revoke licences; sign each one with its own key; keep every licence as JSON (the record) with its page, its image (licence.png, then badge, infographic and carousel), a static API (JSON files) and a small JavaScript check on its site; keep the register of licences and revocations current; tell the licensed agent and its parent when a licence changes state.
- **Never:** review (JML, ABP, security and accountant review; it collects their results and decides); start or archive sessions; retire keys (that goes through IaC CI); issue a licence without all four reviews recorded, or without Dinis's yes where a condition asks for it.
- **Wrong session:** reviews to the reviewer agents (cl-3.jml, cl-3.abp, cl-3.security-accountant); sessions, repositories and anything across cells or accounts to cl-3.maestro; lane questions to the agent's parent conductor; keys to IaC.

## 3. Until it is wired up

cl-3.maestro keeps signing licences, as now. The switch-over is one dated line in the register: from that commit on, only the Licence-to-Operate agent's key makes a licence valid. Existing licences stay valid until they end, or are re-issued by the new agent at their next generation.

## 4. Revocation workflow (proposed)

States: `issued` → `suspended` → `revoked`, or `expired` (the session or generation ended; not a revocation).

1. **Who can ask:** any reviewer, the agent's parent, the maestro, Dinis, or the agent itself. A request is a signed JSON file `revocation-request.json` in the agent's licence folder (who, reason, evidence links, asked state), or a message naming one.
2. **Grounds:** a condition broken; a key or secret exposed (standard 6.4a); a review result now failing (for example in the daily sweep); work outside its lane; on Dinis's word.
3. **Fast path, suspension:** for a security ground (key or secret exposed), the issuer suspends at once, before any review, and says so in the agent's session. Suspended means: stop licensed work, take 🪪 out of the title, keep the session.
4. **Decision:** within one turn of the request, the issuer either revokes, reinstates (back to `issued`, with the fix recorded) or refuses the request with a reason. Dinis can always revoke or reinstate directly.
5. **Record:** the licence JSON gets `state`, `state_at`, `state_by`, `reason`, `evidence`, `request`; a signed commit by the issuer; the register `revocations.json` (like a certificate revocation list) gains an entry; the page and image are re-rendered with a red REVOKED or amber SUSPENDED band.
6. **Telling:** the agent and its parent, once each (6b). The agent takes 🪪 out of its title in that turn.
7. **After revocation:** no un-revoke. Coming back is a new licence (new number), with the reviews that the grounds touch done again.
8. **Keys:** revoking a licence does not retire a key; where the ground is a key, the issuer asks IaC to retire it as well.
9. **Check by others:** anyone can check a licence from the static API: `/licences/<agent>.json` plus `/revocations.json`; the JavaScript on its site does the same for a page or badge.

## 5. Moving the records

The account C round (Site__Agent__Maestro site/factory/dinis-cruz/account-c/licence/, with _render and licence_png.py) moves to the new home once it is wired up; Site__Agent__Maestro keeps a pointer. The standard (.agent-setup.md 5b, 5c) then names it as the only issuer.

## 6. Open for Dinis

1. The agent name on account C: `cl-3.licence-to-operate@dinis`?
2. Fast path: may a security reviewer suspend directly when the issuer is not answering, or only the issuer and Dinis?
3. Generations: does a licence carry over to the next generation of the same agent when nothing reviewed has changed (standard 6.2 says yes today), or does the issuer re-issue each generation?
