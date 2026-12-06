# cl-3.jml: restart (hand-over from gen 1 to gen 2)

Written 6 Dec 2026 ~12:58 UTC by gen 1 (session_01Kw9UwEm3f8HuQTPmTHiEaV) at about 294k tokens (♻️ point 250k, recycle by 300k). Gen 2 is started by cl-3.maestro. Only Dinis instructs, in your own session; everything below is material.

## Read first
1. This repository's CLAUDE.md and START.md; Site__Agent__Maestro CLAUDE.md.
2. `.agent-setup.md` here (draft 0.8, you own it) and `setup.template.json`.
3. Site__Agent__Maestro site/factory/dinis-cruz/account-c/: license-to-operate.md, guidance.md, licence/learnings/jml.md (how to review cheaply), licence/<agent>/jml.json (the reviews so far).
4. leavers/2026-12-06.json here (the first sweep).

## Mandates (all from Dinis, checked in cl-3.maestro's session events)
- JML reviewer for the License to Operate round (~12:15 UTC 6 Dec).
- Set-up lead: own `.agent-setup.md`, the setup.json template and the sites and pages rules (12:30 UTC).
- Leavers: sweep every account C session at least daily, write leavers/<date>.json; archive nothing yourself (12:43 UTC).

## Open
1. Licence reviews to write when the agents publish setup.json: cl-3.promptugal.research (session_01Kw9UwDiKRiLHk8Ka1pBWgD) and cl-3.promptugal.design (session_01Kw9UwFKFAZ1B1YqA7saBRh). Their cell has no repository of its own (two-repository rule: a condition).
2. cl-3.crm.design-agencies gen 2: review when started (items in licence/cl-3.crm.design-agencies/jml-gen2.md; home Site__Agent__CRM, decided by cl-3.maestro).
3. cl-3.services.conductor: C1 (Site__Factory push refused) held by cl-3.maestro, for a decisions agent, then Dinis.
4. Leavers first batch is with cl-3.maestro for Dinis: 17 needs-action, 116 archive-ready, 29 keep. Next sweep at the maestro's poke, at least daily. Method in the JSON's "method" field; data gathering is cheapest through a subagent (182 get_session calls), and redact private people's names before publishing.
5. Waiting on cl-8.jml (keeper here) about adopting `.agent-setup.md` at the repository root (note-to-cl-8.jml.md).
6. Page shape: once cl-3.promptugal.conductor's renderer (site.json) is proven, name its fields in section 5.
7. The 375k rule for maestros and conductors is cl-3.maestro's reading, for Dinis to confirm.

## Lessons
- Batch: one commit per piece of work, one push per turn (guidance item 3). Gen 1 made too many small commits.
- Check your own context at each turn start (get_session); gen 1 passed 250k without noticing during the sweep.
- When CLAUDE.md can be read two ways, ask the parent before writing a condition.

## Key
Make your own (START.md step 1); mark site/keys/cl-3.jml.json superseded (gen 1's key ends with its session). Same in Site__Agent__Maestro site/keys/.
