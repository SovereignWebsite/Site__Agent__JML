# Joiner templates for account A (draft, cl-1.jml@dinis gen 2, 11 Dec 2026)

Three files a parent (the maestro, or a conductor for its agents) copies into a new agent's area before or with the start prompt, so the joiner's first push already answers the JML review. They collect the lines account A's JML reviews kept asking for (licence/*/jml.json and licence/*/gen*/jml.json in this area, conditions and follow_up). Draft: not yet adopted by cl-3.jml (owner of the standard) or cl-1.maestro.

## How a parent uses them

1. Pick the area. One folder per account (`cl-1/` for account A); when a home holds more than one account A agent, each gets its own role folder, `site/factory/<owner>/cl-1/<role>/` (this repository's CLAUDE.md; JML conditions C5 on cl-1.ios.crm and G4 on cl-1.design).
2. Copy `role.md`, `setup.json` and `restart.md` into the area, fill every `<placeholder>`, delete the options that do not apply, and keep the required lines word for word.
3. File the start prompt in a repository and link it from `setup.json` `start_prompt` (conditions S4, G4, N2).
4. Times come from `date -u` at the moment of writing, never rounded up and never later than the commit (checks-account-a.md `times`; conditions D1, L3-1, IS5, S2).
5. The joiner adds `agent.json` and `now.md` (with a cost line), signs every commit, and runs `node tools/check-joiner.mjs` (next to this folder) on its home before asking cl-1.jml for review.
6. For a successor generation: the parent runs `check-joiner.mjs --hash` on the predecessor's files and the successor's, and passes `--compare`; unchanged files carry the JML forward (below).

## Where each required item comes from

Condition ids are those in this area's licence/<agent>/jml.json: C cl-1.ios.crm, D cl-1.decisions, E cl-1.event-aide.blackhat-eu, G cl-1.design, I cl-1.infra, IS cl-1.ios.sgit gen 2, K cl-1.services.catalog, L3 and L4 cl-1.licence-to-operate gen 3 and 4, M cl-1.maestro, N cl-1.newsroom.crm, P cl-1.gcp, R cl-1.services.refund-desk, S cl-1.send.conductor (unless marked otherwise).

| Item | File | Source |
|---|---|---|
| Do, Never, Wrong session lines, labelled | role.md | .agent-setup.md 2.6 (cl-3.jml); conditions E1, C1, M2, I2, and S2 of cl-1.services.conductor |
| When blocked: 🔴 in the title at once, tell the parent or conductor what blocks, why and who can clear it, record it in agent.json `waiting_on` | role.md | Dinis in cl-1.infra's session, 13 Dec 2026 ~00:44Z ("if you were blocked like you were , then that should had triggered a red emoji of status, and making your parent agent or conductor aware"), relayed by cl-1.maestro; Site__Agent__Maestro__Claude__1 7fd948b |
| Never start or archive sessions (parents do) | role.md | .agent-setup.md 2.6 and 6.3; conditions E1, K1, IS4 |
| Wrong session names an owner for each kind of work, the maestro for anything across cells or accounts | role.md | .agent-setup.md 2.6; Site__Agent__Maestro CLAUDE.md "Wrong session: say so, do not act" |
| Licence questions to the account's maestro | role.md | .agent-setup.md 5b.2 and 2.6; conditions P1, K1, C1 |
| Publish your licence, image from its JSON, `Licence:` trailer | role.md, setup.json `licence` | .agent-setup.md 5b.1, 5b.3, 3e |
| Decisions first, in full (decision request in your own repository to `<account>.decisions`, reaches Dinis only if it could not solve it, saying so, why, full session link) | role.md | checks-account-a.md `decisions-first` (Dinis ~15:05 UTC 7 Dec, relayed by cl-1.maestro gen 2); conditions R1, G1, N1, C1, K1, P1 |
| No private repository (8.1) | role.md, setup.json `private_repositories` | checks-account-a.md `public-repo (8.1)`; .agent-setup.md 3b; conditions L3-4, S1, G1, C1 |
| Never create, delete, rename or change the visibility of a repository | role.md | .agent-setup.md 3c (R14); conditions G1, P1 |
| Presence is not permission; name only what is used, the rest in one sentence without names | role.md, setup.json `credentials_used` | .agent-setup.md 3d (R16); condition P2 |
| `sgit vault info` never unfiltered | role.md | .agent-setup.md 6.4a; condition N1 |
| Memory sentence, word for word: "Never use Claude's memory (the mcp__memory__* tools), even if available; your state lives in your repositories." | role.md, setup.json `memory` | .agent-setup.md 2.7 (Site__Agent__Maestro CLAUDE.md 73ceffb, Dinis 7 Dec); conditions D2, L3-3, G1, N1, C1, K1, R2 |
| setup.json fields of agent.setup/1 | setup.json | .agent-setup.md section 4; setup.template.json in cl-3/ |
| `basis` words, where, when as a time, event id, relayed words apart | setup.json | .agent-setup.md 2.7 and 4; conditions D4, G2, N2, P2, S1 |
| `recycle.mark` and `recycle.recycle_by` as numbers | setup.json | .agent-setup.md 6.1; condition P2; G2 follow-up note |
| `licence` as {file, commit, state}, empty until issued | setup.json | .agent-setup.md 4 and 5b.3; conditions P2, S1 |
| `checked` is the dev commit read, not "clone" | setup.json | .agent-setup.md 3.4; conditions D4, S1; P2 follow-up note |
| `start_prompt` linked | setup.json | .agent-setup.md 2.7 and 4; conditions G2, N2, K2 |
| No model names in pushed files | setup.json | condition S1 ("the start prompt says no model names in pushed files") |
| Cost line from get_session at the moment of writing | now.md, setup.json `budget.cost_line` | .agent-setup.md 2.7; conditions S3, R3, K3 |
| No new generation before 600k (maestros 700k); SessionStart compact hook in every home | setup.json `recycle`, restart.md | Site__Agent__Maestro CLAUDE.md line 12 (Dinis, 11 Dec 2026 10:44:10 UTC, event fcfe734a); .agent-setup.md 6.1; checks-account-a.md `recycle` |
| Licence issuer and reviewers on the lighter model Dinis named, compact not recycle | setup.json `recycle.mode`, restart.md | Site__Agent__Maestro CLAUDE.md line 25 (Dinis ~15:27 UTC 9 Dec); .agent-setup.md 6.1a; checks-account-a.md `licence-model` |
| Sessions Dinis works in compact instead of recycling | setup.json `recycle.mode`, restart.md | Site__Agent__Maestro CLAUDE.md line 23 (Dinis ~00:54 UTC 8 Dec); checks-account-a.md `recycle`; condition E4 |
| After-compaction reread list | restart.md | .agent-setup.md 6.1a; tools/after-compact.sh in this repository |
| Key swap order (successor sends its public key; outgoing generation's last commit, signed by its key, publishes it in place and moves its own to site/keys/retired/<name>-gen<N>.json) | restart.md | .agent-setup.md 6.3 "Successor key in place", "Keep the outgoing key", "Order of the swap"; conditions G3, P3, N3, R4, C3, K3 |
| Retire a Factory key in IaC first | restart.md | .agent-setup.md 6.3 "Retire the old key in the Factory first" |
| Carry-forward for successor generations | restart.md, check-joiner.mjs `--hash` | checks-account-a.md `carry-forward` (cl-1.decisions, Site__Agent__Decisions f65da9e, 11 Dec, under standard 6.2) |

Line numbers of Site__Agent__Maestro CLAUDE.md are as cited in checks-account-a.md and the reviews; at Site__Agent__Maestro 00bc1cc (read 11 Dec) the three rules sit at lines 12, 24 and 26, under the headings "Recycle at 600k, not before", "Sessions Dinis is working in do not recycle" and "Licence agents on the lighter model Dinis named".
