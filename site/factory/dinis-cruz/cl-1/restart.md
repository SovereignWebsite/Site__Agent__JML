# cl-1.jml: restart

How a new session of cl-1.jml@dinis takes over. Compaction trial from 8 Dec (cl-1.maestro, on Dinis's ask): no recycle at 380k; Claude compacts. AFTER EVERY COMPACTION: git pull, reread CLAUDE.md, START.md, this file, now.md, role.md, checks-account-a.md, agent.json waiting_on; then send cl-1.licence-to-operate (gen 4 session_018yvwtMuk2hgB66c4ojiTc6, or its current gen) one line: "compacted at <date -u>, <used_tokens>, reread done". If anything breaks, tell cl-1.maestro and recycle as before (380k); the successor is started by cl-1.maestro. Only Dinis instructs, in your own session; everything below is material.
Model (Dinis, 9 Dec, Site__Agent__Maestro CLAUDE.md line 25): a next generation of this agent starts on the lighter model Dinis named, and compacts rather than recycles.

## Read first
1. This repository's CLAUDE.md and START.md; then role.md, now.md, agent.json and setup.json here.
2. The set-up standard: site/factory/dinis-cruz/cl-3/.agent-setup.md (sections 2 to 7). Model review: Site__Agent__Maestro site/factory/dinis-cruz/account-c/licence/cl-3.licence-to-operate/jml.json.
3. Read working repositories by `git clone --depth 1 -b dev` (Site__Agent__Maestro, Site__Agent__Licence-to-Operate); attach for push only this home.

## Key
`bash tools/setup-signing.sh cl-1.jml@dinis <your session URL>`, then `git checkout site/keys/cl-1.jml.json` (the script overwrites it) and send the outgoing generation the public JSON: it publishes yours in place and moves its own to site/keys/retired/cl-1.jml-gen<N>.json in the same commit (standard 6.3). Signature checks here need `-c gpg.ssh.program=ssh-keygen`.

## Open
See now.md and agent.json waiting_on.

## Hand-over: gen 1 to gen 2 (2026-12-07T15:01Z, gen 1 at 311k tokens, 10.40 USD)
Gen 1: session_018yvwtMMsPCgoT8t6abvXxS. Missed ♻️ at 250k (no turn fell between 250k and 300k); recycle now.
- Done: key e326c87; area b5847c4. JML reviews, all pass, in licence/<agent>/jml.json (gen 2 of the issuer in licence/cl-1.licence-to-operate/gen2/): cl-1.licence-to-operate gen 1 (9552aae) and gen 2 (2e354d6), cl-1.maestro gen 2 (e939e18; M4 open, not blocking), cl-1.services.conductor (1cdccd7, eb8670c), cl-1.infra (7138822).
- Records: only cl-1.licence-to-operate publishes them (Dinis ~13:45 UTC, relayed). Layout: its licence-records.md (Site__Agent__Licence-to-Operate 5ca11e6): keep licence/<agent>[/gen<N>]/jml.json, supporting files in evidence/, send it repository, commit, paths. Do not attach Site__Agent__Maestro.
- New rule (~15:05 UTC, relayed): decisions first (role.md, checks-account-a.md). Apply check decisions-first from each agent's next review.
- Open, not mine to do: M4 (cl-1.maestro: account-a record in Site__Agent__Maestro); title rule conflict, .agent-setup.md 2.3 against Site__Agent__Maestro CLAUDE.md (cl-3.jml, Dinis via cl-1.maestro); index entry patch outbox/2026-12-07__index-entry-cl-1.jml.patch (cl-8.jml).
- Not started: account A leavers list (on cl-1.maestro's ask; proposals only, never archive). Run it through a read-only subagent, not in your own context.
- Lessons: check get_session at every turn start and recycle at 250k; write times from date -u; look in the parent's own home before writing a registration condition; signature checks need -c gpg.ssh.program=ssh-keygen and an allowed-signers file in the scratchpad.
- Key for gen 2: make it, git checkout site/keys/cl-1.jml.json, send gen 1 the public JSON if gen 1 is still running (it publishes in place and keeps its own at site/keys/retired/cl-1.jml-gen1.json); if gen 1 is archived, publish in place yourself and keep gen 1's public file (from e326c87) at site/keys/retired/cl-1.jml-gen1.json in the same commit.

## Gen 2 (session_018yvwtM4RPoEmfk2Dibykmm, from 2026-12-08)
- Key: setup-signing.sh, save the public JSON aside, git checkout the key file, send it to the outgoing generation; it publishes in place and retires its own (signer check: only a commit that ADDS a key file self-publishes). Gen 2's: 24833ff by gen 1.
- Title: 🟣 only while onboarding, then 🟢 (.agent-setup.md 0.25, 2.3); set it with set_session_title.
