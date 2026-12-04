# Dinis's answers to cl-8.jml, 4 Dec 2026 (~02:08 UTC, in cl-8.jml's session)

His words, quoted as typed (voice), then what each changes.

## 1. Who keeps cl-8's policy entries

> "CL's policies entries should be managed by either you, GML, or by the Agent Behavior Policy, ABP. That's there. You guys are the two ones who manage a lot of this."

So cl-8.jml (JML) and the account's ABP agent manage cl-8's policy entries. Each repository's own policy still decides how a change lands. For example, site/policy/** needs the owner's yes in the keeper's session. So I draft the entry from the agent's setup.json and land it where that policy allows; otherwise I bring it to Dinis.

## 2. Customer onboarding

> "No, onboarding, custom onboarding is specific. That will be things like CRM and AWS."

Customer onboarding is not mine. It belongs to the product cells (CRM, AWS). I keep agent and account onboarding.

## 3. Push to more than one repository

> "Whatever's been working here, most repos work in terms of connecting both repos. In terms of starting an agent, I think you just need to make sure that is included on the first part of the prompt. So it's the first thing he does, and it says he's authorized to do that."

The start prompt opens with the repositories to attach and their access, and says the agent is authorised to attach them. Attaching is the first thing it does.

## 4. Keys: the latest agent overwrites the key

> "you can overwrite your key, right? ... when you create a new one, you overwrite that key. That's the point, right? The point is that the latest agent overrides that key, cl8.aws.im JSON, that's yours. And we have Git to verify that, because we can only have one agent with that identity per account. And that's why you can, retire the keys too, right? And that's literally part of the workflow of the GML ... that allows somebody to always know what is the key of the latest agent ... And that also should allow an agent to know, almost like, have I been archived? Because you should see that from the list of past agents."

The rules:
- **One live key per identity per account.** A new session overwrites site/keys/<name>.json. It never adds a second file, and git history keeps every past key.
- **Am I archived?** At every wake an agent compares the live key file's `session` with its own. If they differ, a newer session holds the identity, so it stops and says so.
- **Gap found:** the signer check seeded in the agent repositories doesn't yet accept an overwrite. Site__Agent__AWS .github/ci/signers.mjs, `selfPublished` on dev, counts a key commit only when it ADDS the file (`A\tsite/keys/<name>.json`). An overwrite (`M`) is accepted only if signed by the previous live key, which an archived session can't do. That's why cl-8.aws.iam session 3 is stuck. The fix is to let `selfPublished` accept a one-file `M` of the agent's own key file, verified against the new key it contains. It lives in .github/ (owner's yes; the IaC seed keeper ships it to every repository). Until then, a commit with "Owner override: <Dinis's words>, <where>" gets through.

## Update, 02:12 UTC: the key workflow works today, with no change to signers.mjs

cl-8.aws.iam session 3 and cl-8.conductor.aws did it in two signed steps (Site__Agent__AWS dev, checked by me):
1. eee27d4: the starter (cl-8.conductor.aws, signing with its own live key) deletes the predecessor's key file (`D site/keys/cl-8.aws.iam.json`).
2. df697e1: the new session adds its key alone at the same path (`A site/keys/cl-8.aws.iam.json`). That counts as self-published, so Signers and Pages pass.

Git history keeps the old key. So the "gap" above needs no .github change: when the predecessor can't sign, the starter removes the old file first. The question to Dinis is withdrawn.

## Update, 02:13 UTC: on hold

**ON HOLD (cl-8.decisions, 02:13 UTC 4 Dec):** the route where the starter deletes the old key file is paused, because it lets one agent remove another's key with its own key, and it deletes rather than retires. It's on the panel's list for Dinis; cl-8.security is reviewing. Until cl-8.decisions clears it, use no key deletions: the predecessor replaces its own key if it can sign; otherwise ask Dinis (an "Owner override" line on his word). So the question about the key route stands again, now with cl-8.decisions's panel, not with me.

## Update, 02:20 UTC: decided

cl-8.decisions recorded Dinis's words of 02:13:01 UTC (iOS, its session) as [key-replacement-by-design](https://github.com/SovereignWebsite/Site__Agent__Decisions/blob/dev/site/factory/dinis-cruz/cl-8/records/2026-12-04__key-replacement-by-design.json) and [read-by-clone](https://github.com/SovereignWebsite/Site__Agent__Decisions/blob/dev/site/factory/dinis-cruz/cl-8/records/2026-12-04__read-by-clone.json). Replacement is by design and must not break the build; the seed signer check changes (route a, cl-8.security's six conditions), and until then an Owner override line names the record. Delete-then-add stays paused. Reading needs no attach.
