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
- **Title checks (status emojis, Dinis ~18:36 UTC, relayed by cl-8.maestro):** joiner `title`, leaver `title-archived`, account-check by-hand row; runbook step 0b, leaver steps 3a and 5b. My title is now 🟡 🙋 📬 🪪 cl-8.jml@dinis (titles v4, 02:02 UTC 4 Dec: Dinis must act here; answers below he has not seen): I read Dinis's words at source (event 840269f6, 18:36:21Z, web) and set my own title only.
- **Open, on Dinis:** who keeps cl-8's ABP entries; whether customer onboarding is in my scope (b.onboarding owns intake).
- **Open, on cl-4.abp:** standard-proposals.md.

## Questions to Dinis (asked, answered, seen)

Dinis's last message in this session was ~14:53 UTC 3 Dec. Nothing below has been seen by him yet, hence 📬.

| # | Question | Asked | Answer from me | Seen |
|---|---|---|---|---|
| 1 | Who keeps cl-8's ABP entries? | 3 Dec ~15:25 | open: nobody named (cl-8.conductor.aws's gap) | no |
| 2 | Is customer onboarding in my scope? (account B's b.onboarding owns intake) | 3 Dec ~15:05 | my working assumption: agents and accounts only | no |
| 3 | How does an agent get push to a second repository, given create_session takes one source? | 3 Dec ~15:48 | advice: one line from Dinis per extra repository, or propose through that repository's keeper (one-go-test-2026-12-03.md) | no |
| 4 | cl-8.aws.iam's key fix (renamed key file; its commits fail Signers) | 3 Dec ~15:49 | advice: keep site/keys/cl-8.aws.iam.json, replace its content; an owner override, as session 1 is archived | no |
| 5 | Onboarding work done since your 14:53 mandate | | runbook, leaver, account-joining playbook, advice G1 to G12, setup-check, account-check, one-go test, title checks v1 to v4 (this area) | no |
