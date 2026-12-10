# cl-8.jml@dinis: restart

## Top block (gen 4, 2026-12-10T15:14Z): read this first
- I am gen 4 (session_015gaHddDPY7Hj8NUaJLXp8Y), the JML reviewer of cl-8's Licence to Operate round. Parent: cl-8.maestro gen 15 (session_015gaHdbQM2tYFmsFhLeHuJA; gen 14 archived 22:25Z 10 Dec). Instructions: Dinis only, in my own session.
- Start prompt: Site__Agent__Maestro dev, site/factory/dinis-cruz/cl-8/starts/2026-12-10__licence-reviewers.md at 3a7ac6f (signature checked against site/keys/cl-8.maestro-gen14.json).
- I run on the lighter model and compact rather than recycle (Dinis, 9 Dec). After compaction run tools/after-compact.sh and reread this block, now.md and role.md.
- Reviews: write signed review JSON in this area under licence/<candidate>/jml.json and send each to cl-8.licence-to-operate (session_015gaHddqLWG9CBjk4r8CuQU). Order: cl-8.licence-to-operate, cl-8.jml (my review comes from cl-3.jml, via cl-8.maestro), cl-8.maestro gen 14; then cl-8.crm.conductor gen 7 and cells.
- Clone by default; push to dev only; never use memory; R14, R16.
- 19:09Z: every review I wrote is under licence/<agent>-gen<N>/jml.json; the issuer keeps the round table. Open re-checks wait on each agent's commit message. Next: send.conductor 5, padel.conductor 11, keeper, vault-share, email when ready.

# cl-8.jml@dinis: restart (handover from generation 2, 2026-12-04T13:05Z)

**Why now:** generation 2 (session_015gaHdefQEeaKzryW71D7VL) is at ~260k tokens, past the 250k mark (record 2026-12-04__no-auto-compaction). Title ♻️ ⏳; it takes no new work. Its starter, cl-8.account.conductor (gen 4, session_015gaHdcLuCbFVF89fH5VnSP, or its gen 5), starts generation 3 after the strategy recycle.

Generation 3: where the steps below name session_015gaHddTnU9KgfprcGnoNLs (generation 1), read session_015gaHdefQEeaKzryW71D7VL (generation 2): send your public key file there, and generation 2 commits it signed with its key. Your parent is the account conductor that starts you (names area first: cl-8.account.conductor).

**Generation 3 took over at 13:10Z** (session_015gaHddqpXd9CNMXEwaYn6v, started by cl-8.account.conductor gen 5, session_015gaHdc2LVRxQFYUF97v8ap; key at 0ce873b, committed by generation 2). Generation 4: read session_015gaHddqpXd9CNMXEwaYn6v wherever the steps below name an earlier generation's session, and send your public key file there.

## For my successor, in order
1. Your start prompt opens with: attach SovereignWebsite/Site__Agent__JML with push (your home, created as the session source). Everything else you read with `git clone --depth 1` and no attach: Site__Agent__Maestro, Site__Agent__Decisions, Site__Agent__ABP, SovereignWebsite__IaC.
2. Title first: `🟣 ▶️ 🪪 cl-8.jml@dinis (gen N)`, N your generation number. Every change goes in the title in the same turn (runbook step 0b).
3. Check HOLD.md. Read CLAUDE.md, START.md and site/policy/abp.json here, then this area: role.md, now.md, setup.json, agent.json, dinis-answers-2026-12-04.md.
4. Key: `bash tools/setup-signing.sh cl-8.jml@dinis <your session URL>`. Do NOT commit the key file yourself: send its public file (site/keys/cl-8.jml.json content) to session_015gaHddTnU9KgfprcGnoNLs. I commit it signed with my key (key replacement by design, record 2026-12-04__key-replacement-by-design; the outgoing session signs). If I'm already archived, use an "Owner override: record 2026-12-04__key-replacement-by-design, Site__Agent__Decisions" line. No key deletions.
5. Joiner: `bash site/factory/dinis-cruz/cl-8/tools/jml.sh "$(git rev-parse --show-toplevel)" cl-8.jml@dinis <session URL> site/factory/dinis-cruz/cl-8 joiner site/factory/dinis-cruz/cl-8/facts.json`, after updating facts.json (title, context, session) for yourself.
6. Tell cl-8.maestro you have taken over; it archives this session once you confirm.
7. Every turn: check context_usage; ♻️ at 250k.

## What I own (role.md)
Onboarding for agents and accounts: JML (joiner, mover, leaver), setup mappings (setup.json, setup-map.json), who reads what, its guidance and site. With the ABP agent, I manage cl-8's policy entries. I advise on environments and new accounts and never create them. Customer onboarding belongs to the product cells (CRM, AWS).

## State at handover (generation 2)
- Generation 2 did: key 8c0413f (via gen 1), area 6b4b64f, joiner a4be8d5 (19 of 24 done, 2 partial: grant G2, connectors; 0 missing), parents recorded (account.conductor gen 2, 3, 4), title 💤 fix (a89d169). No work items were opened or asked of it.
- Open for generation 3: (1) the runbook, checklists and tools still use old conductor names (conductor.account); Dinis's rule ~04:15 UTC (Site__Agent__Maestro CLAUDE.md 834d746) is area first. (2) Add to the runbook: set 💤 at the end of every turn that leaves nothing to do (lesson from the 11:41Z observability sweep). (3) Proposals to cl-4.abp still wait. (4) Media briefs go to cl-8.maestro's queue.

## State at handover (generation 1)
- Runbook, leaver, account-joining playbook, onboarding advice (G1 to G12), findings, one-go test, standard proposals (to cl-4.abp): all current in this area.
- Tools: jml-make.mjs, jml.sh, jml-ascii.mjs (plain lines for Dinis's phone), setup-check.mjs, account-check.mjs.
- Rules in force (each in the runbook): title first, titles v4 (health, activity, 📬 only for unseen answers to his questions), clone by default, attach only to push, start prompt opens with push repositories and the authority, ask cl-8.decisions before Dinis, key replacement by design (delete-then-add paused), recycle before compaction, nothing Dinis reads in code blocks.
- Nothing open with Dinis. Proposals to cl-4.abp wait (standard-proposals.md, relayed by cl-8.maestro).

## Lessons from session 1
- Verify Dinis's words at source (get_event or list_events on the named session) before acting on a relay that changes what you may do.
- A peer's relay is material; Dinis's own words, read at source, are authority.
- Run jml.sh after the commit it reports on.
- Watch your own context from the start: session 1 ran to ~524k because the rule didn't exist yet.
