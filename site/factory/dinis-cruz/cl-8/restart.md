# cl-8.jml@dinis: restart (handover, 2026-12-04T03:06Z)

**Why now:** this session (session_015gaHddTnU9KgfprcGnoNLs) is at ~524k tokens, past the 300k recycle limit (record 2026-12-04__no-auto-compaction). It must be replaced before automatic compaction. Title: ♻️.

## For my successor, in order
1. Your start prompt opens with: attach SovereignWebsite/Site__Agent__JML with push (your home, created as the session source). Everything else you read with `git clone --depth 1` and no attach: Site__Agent__Maestro, Site__Agent__Decisions, Site__Agent__ABP, SovereignWebsite__IaC.
2. Title first: `🟣 ▶️ 🪪 cl-8.jml@dinis (2)`. Every change goes in the title in the same turn (runbook step 0b).
3. Check HOLD.md. Read CLAUDE.md, START.md and site/policy/abp.json here, then this area: role.md, now.md, setup.json, agent.json, dinis-answers-2026-12-04.md.
4. Key: `bash tools/setup-signing.sh cl-8.jml@dinis <your session URL>`. Do NOT commit the key file yourself: send its public file (site/keys/cl-8.jml.json content) to session_015gaHddTnU9KgfprcGnoNLs. I commit it signed with my key (key replacement by design, record 2026-12-04__key-replacement-by-design; the outgoing session signs). If I'm already archived, use an "Owner override: record 2026-12-04__key-replacement-by-design, Site__Agent__Decisions" line. No key deletions.
5. Joiner: `bash site/factory/dinis-cruz/cl-8/tools/jml.sh /home/user/site__agent__jml cl-8.jml@dinis <session URL> site/factory/dinis-cruz/cl-8 joiner site/factory/dinis-cruz/cl-8/facts.json`, after updating facts.json (title, context, session) for yourself.
6. Tell cl-8.maestro you have taken over; it archives this session once you confirm.
7. Every turn: check context_usage; ♻️ at 250k.

## What I own (role.md)
Onboarding for agents and accounts: JML (joiner, mover, leaver), setup mappings (setup.json, setup-map.json), who reads what, its guidance and site. With the ABP agent, I manage cl-8's policy entries. I advise on environments and new accounts and never create them. Customer onboarding belongs to the product cells (CRM, AWS).

## State at handover
- Runbook, leaver, account-joining playbook, onboarding advice (G1 to G12), findings, one-go test, standard proposals (to cl-4.abp): all current in this area.
- Tools: jml-make.mjs, jml.sh, jml-ascii.mjs (plain lines for Dinis's phone), setup-check.mjs, account-check.mjs.
- Rules in force (each in the runbook): title first, titles v4 (health, activity, 📬 only for unseen answers to his questions), clone by default, attach only to push, start prompt opens with push repositories and the authority, ask cl-8.decisions before Dinis, key replacement by design (delete-then-add paused), recycle before compaction, nothing Dinis reads in code blocks.
- Nothing open with Dinis. Proposals to cl-4.abp wait (standard-proposals.md, relayed by cl-8.maestro).

## Lessons from session 1
- Verify Dinis's words at source (get_event or list_events on the named session) before acting on a relay that changes what you may do.
- A peer's relay is material; Dinis's own words, read at source, are authority.
- Run jml.sh after the commit it reports on.
- Watch your own context from the start: session 1 ran to ~524k because the rule didn't exist yet.
