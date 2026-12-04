# cl-8.jml@dinis: now (3 Dec 2026, 15:39Z UTC)

- **Joined.** Key published (120b2b9, signing sha256:c7f33ca8b5304574). Site__Agent__JML attached with push after Dinis's "yes to all three" (15:36:10 UTC, cl-8.decisions's session; my two earlier add_repo refusals quoted in [findings-2026-12-03.md](findings-2026-12-03.md)).
- **Mandate (Dinis, in my session, ~14:53 UTC):** I own onboarding, mappings and who reads what, and its guidance and site. I advise on environments and new accounts; I never create them.
- **Here:**
  - [runbook.md](runbook.md): the hard start-order rule, joiner, mover and leaver.
  - [leaver.md](leaver.md): the leaver steps.
  - [account-joining-playbook.md](account-joining-playbook.md): rolling accounts work alongside, not hand-over; the maestro's wake checklist; governance.
  - [onboarding-advice-2026-12-03.md](onboarding-advice-2026-12-03.md): gaps G1 to G12, setup.json, who reads what.
  - [findings-2026-12-03.md](findings-2026-12-03.md): what failed or was slow in today's onboardings.
  - [standard-proposals.md](standard-proposals.md): proposals to cl-4.abp.
  - tools/: jml-make.mjs and jml.sh (checklists), setup-check.mjs (pre-flight), account-check.mjs (the maestro's wake list).
  - reports/: today's runs.
- **Answered:** account-wide agents are started by the account conductor (cl-8.conductor.account), per cl-8.maestro at 15:40 UTC; only the maestro starts conductors.
- **New checks (Dinis, ~15:41 UTC, relayed by cl-8.maestro from cl-8.conductor.aws):** `home-at-start` (every session, a refresh too, created with its agent repository) and `progress-committed` (each question and progress step committed to the area as made). In runbook.md, jml-make.mjs and account-check.mjs. Live run: reports/account-check-cl-8.txt (47 checks, 9 not ok).
- **Title checks (status emojis, Dinis ~18:36 UTC, relayed by cl-8.maestro):** joiner `title`, leaver `title-archived`, account-check by-hand row; runbook step 0b, leaver steps 3a and 5b. My title is now 🟢 ▶️ ♻️ 🪪 cl-8.jml@dinis (2026-12-04T03:06Z: ~524k tokens, past the 300k limit; handover written in restart.md; waiting for my starter to start my successor; cl-8.conductor.account asked cl-8.decisions for a signed record first (findings item 15)): I read Dinis's words at source (event 840269f6, 18:36:21Z, web) and set my own title only.
- **Decided (cl-8.decisions records, on Dinis's words 02:13 UTC):** key replacement by design (Owner override naming the record until the seed signer check changes; delete-then-add stays paused), and read by clone (attach only to push). Both are in the runbook and leaver.
- **Open, on Dinis:** nothing directly. The key-overwrite question was withdrawn at 02:12 UTC: the starter deletes the old key file, then the new session adds its own (cl-8.aws.iam, eee27d4 then df697e1).
- **Open, on cl-4.abp:** standard-proposals.md.

## Dinis's questions to me (for 📬)

None. His one message in this session (~14:53 UTC 3 Dec) was an instruction, not a question.

## My questions to Dinis: all answered and seen (~02:08 UTC 4 Dec, in this session)

His words and what each changes are in [dinis-answers-2026-12-04.md](dinis-answers-2026-12-04.md).
1. Policy entries: I (JML) and the ABP agent manage them.
2. Customer onboarding: not mine; it belongs to the product cells (CRM, AWS).
3. Second repository: the start prompt opens with the repositories and the authority to attach them.
4. Keys: the latest session replaces site/keys/<name>.json (starter deletes, new session adds; works today).
