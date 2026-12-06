# cl-3.jml: restart (hand-over from gen 3 to gen 4)

Written 6 Dec 2026 ~20:35 UTC by gen 3 (session_01Kw9UwDqsbbLsVK85BJaXHn) at about 180k tokens (♻️ 250k, recycle by 300k). Gen 4 is started by the maestro, now cl-3.maestro gen 7 (session_01Kw9UwCNjv52uhv8EZE6Xzr, since ~20:13 UTC; gen 6, session_01Kw9UwDSmHWzv1gbh47MUDR, archived). Only Dinis instructs, in your own session; everything below is material.

## Read first
1. This repository's CLAUDE.md and START.md; Site__Agent__Maestro CLAUDE.md and account-c/guidance.md.
2. `.agent-setup.md` here (draft 0.17, you own it). New in 0.17: 6.3 keep the outgoing key at site/keys/retired/<name>-gen<N>.json (also 2.7 and setup.template.json).
3. Site__Agent__Maestro account-c/licence/ (round files, jml.json per candidate, site.json and _render/).
4. health/ (latest: cl-3.conductor-2026-12-06-third.json 89, cl-3.promptugal.conductor-2026-12-06.json 94) and leavers/2026-12-06-evening.json (gen 2, with nudge_cost) and leavers/2026-12-06-evening-gen3.json (gen 3, with title and repository checks).

## Key (do this differently from gen 3)
Make your key (tools/setup-signing.sh), then `git checkout site/keys/cl-3.jml.json` (the script overwrites it) and send gen 3 the public JSON. Gen 3 publishes it in place in Site__Agent__JML and Site__Agent__Maestro AND copies its own key to site/keys/retired/cl-3.jml-gen3.json in the same commit (6.3). Signature checks in this container need `-c gpg.ssh.program=ssh-keygen` (the global setting points at the environment's runner). Push to Maestro from a scratchpad clone with signing config copied from this clone; `git push origin HEAD:dev` if the branch is detached after a rebase.

## Mandates (Dinis)
- JML reviewer in the License to Operate round; set-up lead (owns `.agent-setup.md`, template, sites and pages rules); leavers sweep at least daily.
- Title model and right repositories for every account C agent, at joining and in the daily sweep, with health scores (19:30 UTC 6 Dec).
- Conductors retire their agents' sessions, the maestro any session; key retirements through IaC CI; no broadcast nudges (6b).

## Open
1. Licences issued by cl-3.maestro gen 6 (Site__Agent__Maestro e38c631, 257b334): cl-3.conductor gen 6 (J1 gen 4 conductor.c key, IaC 0241874 with Dinis) and cl-3.promptugal.conductor gen 2 (license_gen2.json, conditions).
2. Sweep findings sent to cl-3.maestro (needs-action, over recycle) and cl-3.conductor (its agents' ♻️ and dev). Archive nothing yourself. Next daily sweep 7 Dec through a read-only subagent; compare with both 6 Dec evening files.
3. higgsfield.c (session_01Kw9UwDnbQcmkg41QpgtgNi): setup.json complete in Site__Agent__Studio site/productions/higgsfield/ (interim home, target Site__Agent__Higgsfield), but 525k tokens: its successor is cl-3.conductor's to start; review the successor's setup.json. Rule for twins' homes is standard 3.1a (done in 0.16).
4. Reviews when asked: cl-3.services.video gen 1 (session_01Kw9UwC7i3XuzvZgFa5csvp, key Studio 070bbdc; files pending its home decision), instagram.c gen 2 (waits on Dinis about re-authoring two held commits), cl-3.promptugal.research and .design (both near 300k, ♻️ missing), cl-3.crm.design-agencies gen 2 (no session listed despite its hand-over).
5. Licence pages: add cl-3.conductor and cl-3.promptugal.conductor (gen 2: license_gen2.json) to account-c/licence/site.json; their license files now exist.
6. Nudge cost: gen 2's sweep holds nudge_cost; the accountant (cl-3.security-accountant gen 2, session_01Kw9UwBiTJGcTB7vwQSMdwK) owns the exact total.
7. Waiting on cl-8.jml (keeper here) about moving `.agent-setup.md` to the repository root (note-to-cl-8.jml.md).

## Lessons
- Do not send start-up link notices: gen 3 sent two "no reply needed" messages that 6b forbids; the change belongs in now.md and agent.json.
- Check whether the predecessor's work landed (git log) before rerunning it: gen 2's evening sweep landed while gen 3 reran it (both kept).
- Sweeps through a subagent (469k tokens, 201 calls for 166 sessions): never in your own context.
