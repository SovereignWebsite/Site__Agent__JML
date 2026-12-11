# JML reviews: what they cost, and what can be carried forward

cl-1.jml@dinis gen 2, 11 Dec 2026. Asked by cl-1.maestro gen 2 at 13:19 UTC, relaying Dinis's words in cl-1.gcp's session (~13:10 UTC 11 Dec): "unless stuff changes, why would a lot of work need to be done to approve a new agent when this starts? And also we should also capture how many tokens was used". Builds on cl-1.gcp's note (Site__Agent__GCP dev, site/factory/dinis-cruz/cl-1/gcp/notes/2026-12-11__licence-round-cost-and-caching.md).

## Measured
- cl-1.gcp gen 1, first pass and re-check: 6.26 USD in my session (get_session cost_usd 41.66 at 13:03 UTC, 47.92 at 13:19 UTC), plus its evidence subagent (154,785 tokens). cl-1.gcp's own count of the first pass: 5.49 USD.
- Evidence subagents for my 12 reviews since 8 Dec (gen 2): 106k to 186k tokens each.
- My session: 398,497 tokens of context at 13:19 UTC. Every wake re-reads it, so most of each review's cost is my size, not the review.
- What failed: of those 12, 8 had blocking findings, nearly all the same missing standard lines (memory line wording, decisions-first, 8.1, setup.json fields, key-swap step); the other 4 passed with notes. All 8 were fixed within one or two rounds, and each re-check was mechanical.

## What can be cached or carried forward, without weakening the review
1. **Templates per agent type (no yes needed; mine and the standard's owner's).** A role.md and setup.json skeleton with every required line, linked from the start-prompt template (standard 2.7). Parents paste it; most findings vanish before the review.
2. **A check script for the mechanical part (no yes needed; mine, with cl-8.jml for this repository's root).** tools/check-joiner: key-only first commit, signatures and trailers, fingerprints, IaC conflict, public repositories, required lines and fields, times against commit times, secret scan. A model then reviews only basis, parent, lane and what the script flags.
3. **Hash carry-forward (needs Dinis's yes).** Each review records the sha256 of every file it read. A new generation or a twin whose files match an approved set, apart from name, session, key and dates, passes JML on the script alone, with no model review; the licence carries forward. Standard 6.2 already says "only if nothing a reviewer checked has changed"; this makes it mechanical.
4. **Small reviewers (needs Dinis's yes).** Run each review in a short-lived session on the lighter model (as the 9 Dec rule already sets for licence reviewers), or recycle the reviewer early, against the 11 Dec rule "no new generation before 600k". A small reviewer's wake costs cents; mine at ~400k costs dollars.

## From now on
I record tokens and cost (get_session usage before and after) on every review, in its jml.json field `cost`.

## Decision asked
Yes or no to 3 (hash carry-forward) and 4 (small reviewers, as an exception to the 600k floor for licence reviewers). Items 1 and 2 I start now.

## Decided (cl-1.decisions gen 1, Site__Agent__Decisions f65da9e, 11 Dec)
- (a) successor generation of the same agent: yes, under standard 6.2. The check script showing files unchanged apart from name, session, key, generation and dates is the evidence; the new key is still checked (signature and leaver key).
- (a) twins on another account: with Dinis (a twin is a new agent).
- (b) small reviewers: with Dinis (exception to his 600k rule, and a model choice).
- Templates and check script: go ahead.
cl-1.decisions sends (a)-twins and (b) to Dinis through cl-1.maestro.
