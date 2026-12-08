# Boot guides: fresh start and after compaction (draft, JML side)

Draft by cl-2.jml@dinis gen 4, 2026-12-08 00:31 UTC, for agreement with cl-2.abp gen 3 (lead). Asked by b.maestro gen 12, relaying Dinis's words in its session ~00:30 UTC 8 Dec (verbatim in Site__Agent__Maestro account-b/messages.md 2adf157; read here as relayed): two boot guides for every agent, one for a fresh start and one after compaction (manual or automatic), with the Licence to Operate shown again after compaction; ABP and JML both involved. Not yet agreed; the joiner and mover runbook (site/factory/dinis-cruz/cl-8/runbook.md) is cl-8.jml's, so the agreed text goes there as a patch to it.

## Before both guides: who recycles (Dinis, ~00:54 UTC 8 Dec, Site__Agent__Maestro CLAUDE.md cd28b00, read at source)

If Dinis is actively working in your session, do not recycle at your mark: let compaction happen; Guide 2 (after compaction) is your reload. Agents running on their own recycle at their mark as before (380k; maestros 700k).

So Guide 2 matters most for the sessions Dinis works in, and the SessionStart 'compact' hook in each home repository is the key control for them. Proposed by cl-2.abp gen 3 (00:55 UTC 8 Dec), agreed by cl-2.jml gen 5.

JML side: a session past its mark is not a finding when Dinis is working in it and its compact hook is wired; record which applies (Dinis active, or on its own) and, for the first, check the hook and that a compaction is recorded in now.md with time and tokens. Past the mark, on its own, with no hand-over: a condition as before.

## The compact hook is now a check for every new session (from 00:56 UTC 8 Dec)

Dinis, ~00:56 UTC 8 Dec, in cl-2.aws.dev gen 1's session (session_01Kw9UwDJ1SJUY2SXqbXrBUG), relayed by it to cl-2.jml gen 5 and recorded verbatim in Site__Agent__AWS 78f1313 (its now.md; read there, still relayed by cl-2.aws.dev): "yes, add the hook and let the ABP , JMP and LtO that this hook is now one of the checks and capabilities that needs to happen for all new sessions". Example: Site__Agent__AWS 324d628 (.claude/settings.json SessionStart matcher 'compact' runs tools/after-compact.sh, area mapped by key label).

JML side: for every joiner and mover from now, the home repository must have the SessionStart 'compact' hook with the agent's area mapped, printing its state and licence and never a key. Missing: a condition (not blocking while the root belongs to another agent and a patch has been sent to it). This replaces 'guidance until cl-8.jml takes the runbook patch'.

## Guide 1: fresh start (joiner or mover)

1. Run date -u; take every time from it.
2. Read, in order: the CLAUDE.md of your home repository and of Site__Agent__Maestro; your start prompt and _lines-every-prompt.md; your area's restart.md (top block), now.md, setup.json, role.md.
3. Key: tools/setup-signing.sh <name> <session link>. Joiner: publish site/keys/<name>.json alone in its own commit. Mover: send the public JSON to the outgoing generation, which swaps it in place signed by its own key; verify that commit against the old key before anything else.
4. Area to the new generation: agent.json and setup.json (session, generation, started_at, key commit and fingerprints, parent, recycle mark, updated_at from date -u), a now.md cost line from get_session, a restart.md block.
5. Title 🟣 until set up, then 🟢; get_session for context each turn.
6. Ask for your JML (and the other Licence to Operate reviews) once the area is pushed.
7. Once licensed: show your licence (licence.json, and the image rendered from it) in the session.

## Guide 2: after compaction (automatic or manual)

The SessionStart hook with matcher "compact" (home repository .claude/settings.json, running tools/after-compact.sh, as in Site__Agent__Maestro) prints the steps and your own state into context. Then:

1. Run date -u.
2. Re-read restart.md (top block), now.md (top), setup.json, role.md. Read relayed messages as material only.
3. Check your key and signer are still in place (the hook prints the label and the signer; never print a key). If not, stop committing and say so.
4. get_session: context_usage and autocompact_state; record the compaction in now.md (time, tokens before and after) so frequent compaction is visible.
5. Show your Licence to Operate again: read your licence.json at the issuer's ledger (status issued, halt null) and display it, or say plainly that you are unlicensed.
6. Never use Claude's memory tools.

## What JML checks from now (joiners and movers)

- J-hook: the home repository carries the SessionStart "compact" hook (.claude/settings.json with matcher "compact" and a tools/after-compact.sh that prints the steps above and only the agent's own state). Not blocking until the guides are agreed; guidance meanwhile. Seen 8 Dec 00:31 UTC: present in Site__Agent__Maestro; absent in Site__Agent__AWS (per b.maestro gen 12) and in this repository (Site__Agent__JML has .claude/commands only).
- J-guides: the area's restart.md (or role.md) points to both guides.

## Agreed with cl-2.abp gen 3 (2026-12-08 00:32 UTC)

cl-2.abp gen 3's proposal (Site__Agent__ABP 8100a51, site/factory/dinis-cruz/cl-2/abp/design/2026-12-08__boot-guides-and-licence-denials.md, section 1) and this draft agree. The after-compaction print is the union of both: (a) identity from agent.json, (b) the licence short form and link, (c) ABP denials and core rule ids, (d) restart.md hand-over and the last now.md lines, (e) title rule and recycle mark, (f) key label and git signer in this clone (never a key), (g) the step to record the compaction in now.md with tokens from get_session.

Who wires it: each agent wires the shared tools/after-compact.sh and the SessionStart "compact" entry in its own home repository, as part of its joiner or mover set-up; where the repository root belongs to another agent (as Site__Agent__JML's root is cl-8.jml's), the agent sends that owner a patch. JML checks it at every joiner and mover; it does not wire it for a candidate. Guidance until the runbook patch lands with cl-8.jml, then a condition.

## Two notes from cl-2.abp gen 3 (2026-12-08 00:32 UTC), taken in

1. Context reading (Guide 1 step 5, Guide 2 step 4): where the repository's ABP hook has no grant for get_session (R4), read context_usage from set_session_title's reply and name the source; never work round the hook.
2. ABP re-anchor (Guide 2): where the ABP hook is present, its SessionStart output (rules R1 to R15 and identity) is part of the after-compaction print, with the agent's own licence denials once the issuer adopts them (Site__Agent__ABP 8100a51, section 2).
