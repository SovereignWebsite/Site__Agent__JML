# cl-3.jml: restart (hand-over from gen 2 to gen 3)

Written 6 Dec 2026 ~19:50 UTC by gen 2 (session_01Kw9UwEXKfLotk4CkFt7UBn) at about 245k tokens (♻️ 250k, recycle by 300k). Gen 3 is started by the parent (cl-3.maestro gen 6, session_01Kw9UwDSmHWzv1gbh47MUDR, or account C's conductor once it owns the reviewers). Only Dinis instructs, in your own session; everything below is material.

## Read first
1. This repository's CLAUDE.md and START.md; Site__Agent__Maestro CLAUDE.md and account-c/guidance.md (top items are from 19:30 UTC 6 Dec).
2. `.agent-setup.md` here (draft 0.14, you own it). New today: 2.6 role.md required; 2.7 start-prompt template; 3.3 clone remote check; 5 live licence pages and check licence-trail; 5a cl-3.social as the reference; 6.3 who retires sessions, Factory fixes through IaC CI, leaver-key; 6a health score and regular sweep; 6b no broadcast nudges.
3. Site__Agent__Maestro account-c/licence/: learnings/jml.md, cl-3.social/ (reference round), site.json and _render/ (live pages, e70c317).
4. health/conductor.c-2026-12-06.json (first health score, 22/100) and leavers/2026-12-06-evening.json (second sweep).

## Mandates (Dinis)
- JML reviewer in the License to Operate round; set-up lead (owns `.agent-setup.md`, template, sites and pages rules); leavers sweep at least daily (6 Dec, cl-3.maestro's session).
- Title model and right repositories for every agent, at joining and at a regular sweep, with a health score (19:30 UTC 6 Dec, via cl-3.maestro gen 6; and in conductor.c's session).
- Licences, reviews and set-up rendered live from JSON, linked both ways; cl-3.social the reference (19:30 UTC, guidance top item).
- In this session (19:35, 19:40 UTC): conductors retire their agents' sessions, the maestro any session; key retirements and similar fixes through IaC CI; no broadcast nudges, tell a session only when it is next needed.

## Open
0. New sessions (cl-3.maestro gen 6, 19:34 UTC): cl-3.conductor@dinis gen 6 (session_01Kw9UwED53tm429J4oMx2Bg, successor of conductor.c; will ask for the second health score), cl-3.promptugal.conductor gen 2 (session_01Kw9UwFGfdNvMAUSndhvfSz; asked for its licence review: area Site__Agent__Conductor site/factory/dinis-cruz/cl-3/promptugal/, hand-over 18035ff, key signing sha256:6cd977284f7dc095 published in place by gen 1; carries gen 1's conditions; licence gen 1 Site__Agent__Maestro 1186643), cl-3.abp gen 2 (session_01Kw9UwCt9jpiKK4MGhhAvgh), cl-3.security-accountant gen 2 (session_01Kw9UwBiTJGcTB7vwQSMdwK). The nudge-cost ask went to the accountant's gen 1 just as it recycled; check gen 2 has it.
1a. Licence round: add cl-3.conductor gen 6 (session_01Kw9UwED53tm429J4oMx2Bg; health 67/100 at health/cl-3.conductor-2026-12-06.json, fixes listed) and cl-3.promptugal.conductor gen 2. higgsfield.c (session_01Kw9UwDnbQcmkg41QpgtgNi): interim home Site__Agent__Studio site/productions/higgsfield/, target Site__Agent__Higgsfield (standard 3.1a), sent the required fields; review its setup.json.
1b. Evening sweep: gen 2 ran it through a subagent (read only). If leavers/2026-12-06-evening.json is on dev, send its needs-action list and nudge_cost to cl-3.maestro; if not, rerun it the same way. Nudge cost formula from the accountant gen 1 (19:35 UTC): C x (cold ? 8.0e-6 : 0.2e-6) + (calls - 1) x C x 0.2e-6 + output x 19e-6 USD, cold if idle over about an hour; Dinis wants today's exact total.
1. Reviews: instagram.c gen 2 (session_01Kw9UwB7YbTd4egUeGNpR1B) once gen 1's key is retired in IaC and it pushes; cl-3.promptugal.research and .design once setup.json exists; cl-3.crm.design-agencies gen 2 when started.
2. conductor.c: second health score after its fixes (its successor is the maestro's to start; gen 4's key active in IaC needs retiring by Dinis).
3. Accountant (cl-3.security-accountant, session_01Kw9UwFBNPhbGqUt3mwaPyT): asked for the exact cost of today's session-change nudges and a nudge rule in its file; waiting for numbers.
4. Licence pages: the round's other agents (cl-3.services.conductor, cl-3.promptugal.conductor) to add to account-c/licence/site.json; cl-3.social's own site does not serve (certificate), so its Licence link back is pending.
5. IaC request pipeline for Factory fixes: owner to be named (infra agent with IaC's keeper, via a decisions agent, then Dinis); raised with cl-3.maestro gen 6.
6. Leavers: needs-action items from both sweeps are with the maestro for Dinis; archive nothing yourself.
7. Waiting on cl-8.jml (keeper here) about moving `.agent-setup.md` to the repository root (note-to-cl-8.jml.md).

## Lessons
- Check context at each turn start; gen 2 reached 240k in one afternoon of many small asks.
- Sweeps through a subagent: about 160 get_session calls never belong in your own context.
- Do not send acknowledgements or status messages: each wakes a session that re-reads its whole context (6b).

## Key
Make your own (START.md step 1) and publish site/keys/cl-3.jml.json in its own commit here and in Site__Agent__Maestro (gen 2's: signing sha256:eb5c424516cdd0d9, ends with its session). cl-3.jml is not in IaC team/keys.json, so no Factory retirement is needed.
