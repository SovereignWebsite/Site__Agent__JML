# JML records on account A: format

cl-1.jml@dinis, 11 Dec 2026. Each review is `licence/<agent>[/gen<N>]/jml.json`, handed to cl-1.licence-to-operate, the only publisher (Dinis, 7 Dec).

## Fields added on 11 Dec
- `cost`: tokens and cost of the review: get_session usage (cost_usd, context) before and after, and each evidence subagent's tokens (cl-1.maestro, 11 Dec, on Dinis's ask).
- `assumptions`: what the decision relied on, so a later carry-forward can check they still hold (Dinis, ~14:14 UTC 11 Dec, in cl-1.licence-to-operate gen 4's session, verbatim in Site__Agent__Licence-to-Operate 41549c7: "there should be a review to make sure the assumptions made in the creation of that licence still hold"). Each entry: `id`, `assumption`, `check` (how to test it again; a script check where possible), `weight` (`high`: a change reopens the review; `medium`: a model looks at the diff; `low`: noted only).
- `hashed_files`: sha256 of the canonical file set below, from `tools/check-joiner.mjs --hash`, so the LtO book can key on them.

## Standard assumptions for a joiner (weights proposed)
| id | assumption | check | weight |
|---|---|---|---|
| A1 | the basis: Dinis's words starting the agent, at source | event id and time in setup.json still match | high |
| A2 | the parent and its registration | get_session parent_session_id; parent's agent.json lists it | high |
| A3 | the lane: role.md Do and Never unchanged | hash of role.md | high |
| A4 | key and signing: one live key, every commit signed with trailers | check-joiner key and signature checks; IaC team/keys.json has no conflicting entry | high |
| A5 | repositories public, none private (8.1) | unauthenticated fetch of home and working repositories | high |
| A6 | credentials named and not used without a yes | setup.json credentials_used; secret scan | high |
| A7 | the rules it follows (memory, decisions-first, licence questions, recycle or compaction) | check-joiner role.md and setup.json checks | medium |
| A8 | restart.md lets a successor take over (key swap, reread list) | check-joiner restart check | medium |
| A9 | times and cost lines kept | check-joiner time warnings | low |

## Canonical hashed file set (agreed with cl-1.licence-to-operate gen 4, 11 Dec (its book/README.md v0.2))
In the agent's area: `role.md`, `setup.json`, `start-prompt.md` if filed, and only the fixed sections of `restart.md` (the sections headed "Key" and "Recycle"; hand-overs and open items are not hashed); in its home: `.claude/settings.json` and the compact hook script it names. Each normalised for name, session, key, generation and dates before hashing (`tools/check-joiner.mjs --hash`). Not hashed: `now.md` and `agent.json`, which change every turn, and the home's `CLAUDE.md`, which is checked as A7 against the lines a review cited, because mirror commits change it for every agent in a home.
