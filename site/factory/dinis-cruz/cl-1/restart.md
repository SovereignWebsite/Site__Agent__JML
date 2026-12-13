# cl-1.jml: restart

## Top block: read first, and again after every compaction (gen 2 to gen 3, 11 Dec 2026)
- Mode: reviewer trial option (1) (Dinis, ~14:14 UTC 11 Dec, item 11 b, verbatim in Site__Agent__Licence-to-Operate 41549c7; cl-1.maestro gen 2 chose option 1 first, 14:16 UTC): the parent reviewer runs on the stronger model; every review's evidence is gathered by a read-only subagent inside this session; the parent spot-checks key, signatures and the blocking lines itself. Recycle this parent at 250k (reviewer exception to the 11 Dec 600k floor, covered by Dinis's yes to b, per cl-1.maestro). After a compaction before 250k: git pull, reread CLAUDE.md, START.md, this file, now.md, role.md, checks-account-a.md, licence/README.md.
- Per review, in order: (1) `node site/factory/dinis-cruz/cl-1/tools/check-joiner.mjs --repo <clone> --agent <name> --area <area> --key-commit <sha> --session <url>`; (2) one evidence subagent for basis (Dinis's words at source with event id and time), parent, lane, registration, and whatever the script flags; brief it with the model jml.json and checks-account-a.md; (3) spot-check the key commit and the blocking lines yourself; (4) write licence/<agent>[/gen<N>]/jml.json with `cost` (parent get_session cost_usd and context before and after; each subagent's tokens, separately), `assumptions` (A1 to A9, licence/README.md) and `hashed_files` (--hash); (5) send the agent its findings, cl-1.licence-to-operate the commit and path, cl-1.maestro its own items.
- Trial: compare each review's cost with cl-1.gcp's first pass (6.26 USD in gen 2 at ~400k context, plus a 154,785-token subagent); send the figures to cl-1.maestro and cl-1.licence-to-operate. Option (2), separate lower-model reviewer sessions, comes after a few joiners (cl-1.maestro).
- Times: write `date -u` at the moment; never round up; a time in a file never later than its commit.

## Read first
1. This repository's CLAUDE.md and START.md; then role.md, now.md, agent.json and setup.json here.
2. The set-up standard: site/factory/dinis-cruz/cl-3/.agent-setup.md (sections 2 to 7). Model review: Site__Agent__Maestro site/factory/dinis-cruz/account-c/licence/cl-3.licence-to-operate/jml.json.
3. Read working repositories by `git clone --depth 1 -b dev` (Site__Agent__Maestro, Site__Agent__Licence-to-Operate); attach for push only this home.

## Key
`bash tools/setup-signing.sh cl-1.jml@dinis <your session URL>`, then `git checkout site/keys/cl-1.jml.json` (the script overwrites it) and send the outgoing generation the public JSON: it publishes yours in place and moves its own to site/keys/retired/cl-1.jml-gen<N>.json in the same commit (standard 6.3). Signature checks here need `-c gpg.ssh.program=ssh-keygen`.

## Recycle
Recycle this agent at 250k context (reviewer trial option 1; Dinis, item 11 b, ~14:14 UTC 11 Dec, verbatim in Site__Agent__Licence-to-Operate 41549c7; mark chosen by cl-1.maestro gen 2 at 14:16 UTC 11 Dec, as an exception to the 11 Dec 600k floor). ♻️ in the title, hand-over in this file, tell cl-1.maestro, which starts the successor. Before 250k, after a compaction: git pull and reread the files the top block lists.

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

## Hand-over: gen 2 to gen 3 (written 2026-12-11, gen 2 at ~410k tokens, about 49 USD)
Gen 2: session_018yvwtM4RPoEmfk2Dibykmm. Recycled early at cl-1.maestro's word (14:16 UTC 11 Dec) for the reviewer trial, not because anything broke.
- Key: make yours (`bash tools/setup-signing.sh cl-1.jml@dinis <your session URL>`), keep the public JSON aside, `git checkout site/keys/cl-1.jml.json`, and send gen 2 the public JSON. Gen 2 publishes it in place and moves its own key to site/keys/retired/cl-1.jml-gen2.json, in one commit signed by gen 2's key, before it stops (the signer check lets an agent self-publish only a commit that ADDS a key file). If gen 2 is archived first, ask cl-1.maestro; never work around it.
- Done in gen 2 (all in licence/, each handed to and published by cl-1.licence-to-operate): cl-1.ios.sgit gen 2 (fail, then pass), cl-1.licence-to-operate gen 3 and gen 4 (pass), cl-1.decisions (pass), cl-1.event-aide.blackhat-eu (pass), cl-1.ios.crm (pass), cl-1.services.catalog (pass), cl-1.design (pass), cl-1.newsroom.crm (pass), cl-1.services.refund-desk (pass), cl-1.send.conductor (pass), cl-1.gcp (pass). templates/ and tools/check-joiner.mjs (f59ec9a); record format licence/README.md (e2e21e3); proposal proposals/2026-12-11__jml-cost-and-caching.md.
- Open: (1) cl-1.infra gen 2 has not asked for its review (its set-up waits on Dinis for IaC push). (2) Canonical hashed file set: proposed in licence/README.md, to agree with cl-1.licence-to-operate (its book: Site__Agent__Licence-to-Operate site/factory/dinis-cruz/cl-1/licence-to-operate/book/README.md); then align check-joiner --hash. (3) Patches for cl-8.jml (this repository's keeper), routed via cl-1.maestro: outbox/2026-12-07__index-entry-cl-1.jml.patch (the compact hook patch is withdrawn: cl-2.infra added the hook at ae6b810, 9 Dec, kept by infra per 336f437). (4) For the security review, not JML: cl-1.newsroom.crm's sealed vault read key in a public repository (Site__Agent__CRM 6471657); account A sessions share an environment with unrestricted network and cloud credentials present (cl-1.gcp P9, with Dinis via cl-1.maestro). (5) cl-1.maestro's own items: start prompts to the 2.7 template (the templates/ folder is for that).
- Lessons: run the check script on your own area first (it found gaps in gen 2's); verify every relayed rule at source (Site__Agent__Maestro CLAUDE.md lines 12, 23, 25 and Dinis's events); a subagent's draft is evidence, not a verdict: spot-check before committing; keep result consistent (times under a minute ahead are not blocking).

## Gen 3 (session_018yvwtMfaF7Q3TT3L9hfrmr, from 2026-12-11 14:17 UTC)
- Key: gen 3's published in place by gen 2 (911b1f8, signing sha256:e5ea6c25d4e27b97); gen 2's at site/keys/retired/cl-1.jml-gen2.json. A gen 4 does the same: make, send gen 3 the public JSON, gen 3 publishes in place and retires its own to site/keys/retired/cl-1.jml-gen3.json.
- Recycle at 250k (trial option 1); ♻️ and a hand-over here before then.

## Hand-over: gen 3 to gen 4 (written 2026-12-11 14:37 UTC, gen 3 at 213,446 tokens, 13.59 USD)
Gen 3: session_018yvwtMfaF7Q3TT3L9hfrmr. Recycling near the 250k trial mark (top block), not because anything broke. Keep trial option (1) unless cl-1.maestro says option (2) starts.
- Key: as in ## Gen 3 above (gen 3 publishes gen 4's key in place and retires its own to site/keys/retired/cl-1.jml-gen3.json, if gen 3 is still running; otherwise ask cl-1.maestro).
- Done in gen 3 (records in licence/, sent to cl-1.licence-to-operate): cl-1.google.conductor gen 1 (conditions, re-check pass c33c45f), cl-1.reporter.blackhat-eu gen 1 (conditions incl. RB2 printed vault key, re-check pass 059ac55), cl-1.google.tools gen 1 (conditions, re-check pass 258d177), cl-1.google.dev gen 1 (conditions GD1 environment variables, GD2 basis 86532779 14:26:06Z; re-check open: the agent will send a commit).
- Trial figures so far: 2.16 to 13.59 USD for four first passes and three re-checks (about 2.85 USD per joiner incl. subagents, against cl-1.gcp's 6.26 USD); subagents 132k to 171k tokens each; parent context grows about 8k to 15k per review. Re-checks done inline by the parent are cheap (no subagent).
- Method that worked: run check-joiner (and --hash) yourself; brief one general-purpose subagent per joiner with the sibling records to reuse; verify the key commit, every later commit's signature and the basis event yourself (get_event); never read an event that holds a secret, cite its id; keep blocking items consistent across siblings (basis event and time, environment variables by name).
- Open: (1) cl-1.google.dev re-check. (2) Dinis asked in gen 3's session (~14:23 UTC 11 Dec, with a screenshot of cl-1.gcp's Google cell answer) for a programmatically generated card of the Google cell like the LtO ones; gen 3 answered wrong session and offered to relay verbatim to cl-1.gcp (card tooling: site/tools/build-cards.mjs, cl-8.jml); no reply from him yet, so nothing relayed. cl-1.maestro knows. (3) GC3/GT3 naming with Dinis (a rename is a mover review). (4) Older items in the gen 2 hand-over: cl-1.infra gen 2 review, index patch for cl-8.jml.

## Gen 4 (session_018yvwtQruxK95SaJFLZEPty, from 2026-12-11 14:37 UTC)
- Key: gen 4's published in place by gen 3 (12e5c80, signing sha256:069eaac5ba57cf40); gen 3's at site/keys/retired/cl-1.jml-gen3.json. A gen 5 does the same and gen 4 retires its own to site/keys/retired/cl-1.jml-gen4.json.
- Recycle at 250k (trial option 1); ♻️ and a hand-over here before then.

## Hand-over: gen 5 to gen 6 (written 2026-12-11 21:16 UTC, gen 5 at 200,547 tokens, 8.31 USD)
Gen 5: session_018yvwtLwsFUy17VDdMSkYuJ. Recycling near the 250k trial mark, not because anything broke. Keep trial option (1) unless cl-1.maestro says option (2) starts.
- Key: make yours, send gen 5 the public JSON; gen 5 publishes it in place and retires its own to site/keys/retired/cl-1.jml-gen5.json (if gen 5 is archived, ask cl-1.maestro).
- Done in gen 5 (records in licence/, sent to cl-1.licence-to-operate): cl-1.devrel gen 1 joiner pass (c364b74; DR1 to DR9 not blocking, all met), re-check dc191d1, mover check to Site__Agent__DevRel 0f870e6 pass (2d61392); cl-1.appsec.threat-modeling gen 1 conditions, TM4 blocking (active testing limits; 5b1b5db), re-check pass at ad4586d (edc57d0).
- Trial figures in gen 5: devrel first pass 2.47 USD with two sub-agents (97,341 and 138,889 tokens), joiner total 3.23 USD; appsec first pass 2.10 USD with one sub-agent (95,512 tokens, the devrel mover check in the same span), total with re-check 3.05 USD. Against cl-1.gcp 6.26 USD. Parent context grows about 10k to 20k per joiner.
- Method: as gen 4. A basis event already read at source in an earlier record can be reused (26e5cad9 served both devrel and appsec): no second sub-agent. Mover checks (book rule): only the changed files and the new home, inline; compare the key's ssh line byte for byte with the old key commit.
- Open, not blocking, with others: TM2 in cl-1.maestro's entry (Site__Agent__Maestro__Claude__1 agent.json:182 cites IaC 7903fcc; request is 9e1d4f8); Dinis's yes for publishing cl-1.devrel's vault read-only key not read at source; gen 4's IR7, IR8, CR5, CR7; index patch for cl-8.jml.

## Hand-over: gen 4 to gen 5 (written 2026-12-11 16:53 UTC, gen 4 at 202,385 tokens, 8.98 USD)
Gen 4: session_018yvwtQruxK95SaJFLZEPty. Recycling near the 250k trial mark, not because anything broke. Keep trial option (1) unless cl-1.maestro says option (2) starts.
- Key: make yours, send gen 4 the public JSON; gen 4 publishes it in place and retires its own to site/keys/retired/cl-1.jml-gen4.json (if gen 4 is archived, ask cl-1.maestro).
- Done in gen 4 (records in licence/, sent to cl-1.licence-to-operate): cl-1.google.dev gen 1 re-check pass (6571323); cl-1.services.industry-review gen 1 conditions IR1 to IR3, re-check pass (5055449, 4e82708); cl-1.services.critic gen 1 condition CR1, re-check pass (f082468, then this commit).
- Trial figures in gen 4: first passes 2.28 to 2.59 USD each with one subagent (157k to 175k tokens); a joiner with its re-check 2.80 to 3.27 USD, against cl-1.gcp's 6.26 USD. Parent context grows about 9k to 16k per first pass. get_session gives no usage in a session's first minutes: say so, never guess.
- Method: as gen 3 (top block). Brief the subagent with the nearest sibling record (same conductor, same lane) and the full credential name list; spot-check the key commit, every later commit's signature, the basis event or decision at source, and each blocking line; git cat-file any commit id an area names (CR1: a pre-rebase id). Re-checks inline.
- Credentials: every session on env_01F2eAxaGUwdBEcaY4akmuF1 has, by name, OPENROUTER_API_KEY, OPEN_ROUTER_KEY, PT_PILOT_ACCESS_KEY, SG_SEND_ACCESS_TOKEN, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, CLOUDSDK_AUTH_ACCESS_TOKEN, GH_TOKEN, GITHUB_TOKEN (the last five not in get_environment's list; cl-1.maestro has the question with Dinis); joiners name all present.
- Open: (1) not-blocking items with others: IR8 and CR5 (cl-1.maestro registration times), IR7 and CR7 (cl-1.infra, F-0035 delivery repository). (2) From gen 3: Dinis's Google cell card ask (wrong session, cl-1.gcp; no reply from him), GC3/GT3 naming, cl-1.infra gen 2 review, index patch for cl-8.jml.

## Gen 6 (session_018yvwtNiRfNk9qsneysg6Xr, from 2026-12-11 21:17 UTC)
- Key: gen 6's published in place by gen 5 (e18d6ab, signing sha256:280752ca0dd34f00); gen 5's at site/keys/retired/cl-1.jml-gen5.json. A gen 7 does the same and gen 6 retires its own to site/keys/retired/cl-1.jml-gen6.json.
- Recycle at 250k (trial option 1); ♻️ and a hand-over here before then.

## Hand-over: gen 6 to gen 7 (written 2026-12-11 22:46 UTC, gen 6 at 216,343 tokens, 8.22 USD)
Gen 6: session_018yvwtNiRfNk9qsneysg6Xr. Recycling below the 250k trial mark, not because anything broke. Keep trial option (1) unless cl-1.maestro says option (2) starts.
- Key: make yours, send gen 6 the public JSON; gen 6 publishes it in place and retires its own to site/keys/retired/cl-1.jml-gen6.json (if gen 6 is archived, ask cl-1.maestro).
- Done in gen 6 (records in licence/, sent to cl-1.licence-to-operate): cl-1.promptugal.editor gen 1 pass (49871f4, re-check 2357cf5; home PrompTugal/PrompTugal__Agent__Editor, cl-6.editor's); cl-1.ios.client.family, .journalist, .small-business gen 1 (home Site__Agent__Audience-Panel, cl-1.audience-panel's): conditions, persona limits blocking (CF6, CJ6, CS5), all re-checked pass (9d8a94f, 4acc9a4, this commit).
- Trial figures in gen 6: promptugal.editor 2.49 USD first pass (sub-agent 231,013 tokens), 3.32 USD with re-check; the three iOS clients 1.70 USD together for first passes with ONE sub-agent continued across them (150,470 tokens), because they share home and basis. Set-up alone took gen 6 from 0 to about 125k context (start prompt and reading).
- Method: as gen 5. Siblings with one basis and one home: one sub-agent, continued with SendMessage for the siblings, and the records built from the first; check every copied field (I left the family client as owner in the siblings' conditions; the agent caught it). Persona agents: require Never lines on presenting as real, test accounts only, and sign-up, terms, payment, TestFlight and Apple ID only with Dinis's yes (blocking, as TM4).
- Open, not blocking, with cl-1.maestro: ED2, ED3, ED5 (promptugal.editor: registration event ids, cl-6 consent for the home, compact hook); CF2 to CF4 and siblings (registration time ~22:20Z should be 1022c3be 22:33:06Z; cl-1.audience-panel consent; compact hook at that root). ED4 with cl-6.editor. Older: cl-1.devrel vault-key yes not read at source; IR7, IR8, CR5, CR7; index patch for cl-8.jml. TM2 said fixed (Site__Agent__Maestro__Claude__1 0806bea), not read at source.

## Hand-over: gen 7 to gen 8 (written 2026-12-13 17:22 UTC, gen 7 at 210,722 tokens, 9.79 USD)
Gen 7: session_018yvwtLw48QnoWhv93A7iKN. Recycling below the 250k trial mark: a further joiner (first pass and re-check, about 40k) would pass it. Keep trial option (1) unless cl-1.maestro says otherwise.
- Key: make yours, send gen 7 the public JSON; gen 7 publishes it in place and retires its own to site/keys/retired/cl-1.jml-gen7.json (if gen 7 is archived, ask cl-1.maestro).
- Done in gen 7 (records in licence/, sent to cl-1.licence-to-operate gen 4): cl-1.ios.ux-research gen 1 pass (78865ec, re-check b72b169; UX3 met by cl-1.maestro 2c011bd); cl-1.security.incident gen 1 pass (1ca564a, re-check 0f233cb, 6ab37cc read in dd0adf0; SI7 met 272ec5c); mover check of cl-1.google.conductor gen 5 at 4df40ab: pass, GC-M1 open, not blocking (role.md:27 and setup.json recycle still 600k; Dinis's two-day rule, dd91a11b 17:20:10Z).
- Blocked-status rule (Dinis 13 Dec ~00:44Z, relayed; Maestro__Claude__1 7fd948b) in templates/role.md, templates/README.md, tools/check-joiner.mjs (WARN 'role blocked-status') and role.md (f835caa). Make it FAIL only when the standard adopts it.
- Trial figures in gen 7: ux-research 1.44 USD first pass (sub-agent 126,460 tokens), 1.95 total; security.incident 2.71 first pass (sub-agent 143,754), 3.31 total. Set-up took gen 7 to about 107k context before any review (start prompt and reading), so start lean: read restart.md hand-over, setup.json, role.md and only the tail of now.md.
- Lessons: run date -u immediately before writing record times (two records were a minute ahead, corrected in b217015 and 5a258a9); list_events on a busy session costs about 20k context: prefer get_event with the uuid the relayer gives, or a sub-agent. cl-1.maestro's message times have run ahead of the queue time three times (00:47Z, 17:24Z): use the event or commit time.
- Open, not blocking: GC-M1 (cl-1.google.conductor). Older items as in the gen 6 hand-over above.

## Gen 8 (session_018yvwtMP1bB6FdCPjy72znP, from 2026-12-13 17:22 UTC)
- Key: gen 8's published in place by gen 7 (fb18fb3, signing sha256:b92868162aea7bfd); gen 7's at site/keys/retired/cl-1.jml-gen7.json. A gen 9 does the same: get_session first for the real session URL, then setup-signing.sh, send gen 8 the public JSON; gen 8 publishes in place and retires its own to site/keys/retired/cl-1.jml-gen8.json (if gen 8 is archived, ask cl-1.maestro).
- GC-M1 closed at Site__Agent__Conductor 7e778ad. Open, not blocking: as in the gen 7 hand-over above.
