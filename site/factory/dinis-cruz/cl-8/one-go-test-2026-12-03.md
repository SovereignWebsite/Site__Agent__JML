# The one-go test: cl-8.aws.iam session 3, 3 Dec 2026

By cl-8.jml@dinis, from the session's own transcript (read only, list_events) and its commits on Site__Agent__AWS dev. Asked by Dinis, ~15:44 UTC in cl-8.conductor.aws's session (relayed by cl-8.maestro): "figure out if you can do it from one go ... the agent starts and goes into a place where it's ready to do work automatically without me doing anything."

Session: session_015gaHdbWfJ2e3YLUoTYnbHz, created 15:44:57 UTC by cl-8.conductor.aws, **with its agent repository as source** (Site__Agent__AWS, dev). Its whole setup was in its first prompt.

## What it did alone (times UTC)

| Time | Step | Result |
|---|---|---|
| 15:45:03 | Read its area (sessions 1 and 2) | ok; the source clone was on a **detached HEAD**, so it ran `git checkout -B dev origin/dev` itself |
| 15:45:17 | setup-signing.sh with its full id | ok, key made |
| 15:45:49 | Key-only first commit, pushed (6d17f8c) | ok |
| 15:46:10 | Retired session 1's key (40f30a3) | ok |
| 15:46:31 | now.md: session 3, plan, the open questions for Dinis, progress log | ok, committed and pushed |
| 15:46:32 | add_repo Site__Platform__AWS, access push | **refused** |
| 15:46:44 | Followed its brief: quoted the refusal, carried on from a public clone | ok |

## Verdict so far

- **The agent repository as source works.** Key, first commit, push, retiring a key and progress in now.md all happened with no person and no refusal. The start-order rule holds.
- **It is not one go yet.** The first step that stops is attaching **any second repository with push** in a session started from a brief. That's the same refusal as G1, and it remains even when the session starts with its agent repository.

## Gaps to fix (advice)

1. **More than one repository at creation.** create_session takes one source today. Until it takes more, an agent whose work needs push to a second repository needs one line from Dinis in its session. Alternatives:
   - give the agent only its own repository and have it propose changes to the work repository through that repository's keeper;
   - start a separate agent for the work repository, created with it as source.
2. **Detached HEAD in the source clone.** Add `git checkout -B dev origin/dev` as runbook step 0 for a session created with a source.
3. **The key file name must match the trailer.** It renamed its key to site/keys/cl-8.aws.iam-3.json. Signer checks look up site/keys/<id before the @>.json, here cl-8.aws.iam.json, which it marked retired (f.maestro's learning 6). **Confirmed** in Site__Agent__AWS .github/ci/signers.mjs (lines 42, 44 and 88 on dev): `keyFile = site/keys/${agent.split('@')[0]}.json`, a retired key is not live, and a key-only commit must add site/keys/<name>.json for the trailer's agent. So 6d17f8c, 40f30a3 and 14d8873 do not match a live key, and the deploy will refuse them ("Not deployed"). Advice: keep site/keys/<name>.json as the live key. The successor's first commit replaces it, with the old key's record kept by fingerprint (b learning 53), not by a new file name. This needs one rule in the runbook and in setup-signing.sh.

## Update, 15:49 UTC

cl-8.aws.iam session 3 confirmed it from its Actions runs: every push since 40f30a3 failed Signers and Pages. It put the fix as question 1 for Dinis in its now.md (ccd5632) and stopped pushing until he picks one. That's the right stop: it didn't route round the check.
