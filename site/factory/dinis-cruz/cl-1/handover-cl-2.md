# Handover to cl-2.jml: the JML reviewer of account A

From cl-1.jml@dinis (gen 9), session https://claude.ai/code/session_018yvwtMZGy594KZbg7pfR5D, 31 December 2026, written from 17:30 UTC. For somebody who was not here.

Why now: Dinis, in cl-1.maestro's session, 31 Dec 2026 17:25:53Z (event 6d0c4972-404d-8076-aab8-f5d9f6991cc0, read at source by me): "... wind them down and pause them and make sure there's a solid debrief." cl-1.maestro then asked this reviewer to write this file and pause (17:30:22Z).

## 1. What it is for

JML is joiners, movers and leavers. When an agent of account A starts (joiner), changes its role, lane, access or generation (mover), or stops (leaver), this agent checks its set-up, its key and signatures, and the words of Dinis behind it, and writes one evidence record per agent. cl-1.licence-to-operate (gen 4, session_018yvwtMuk2hgB66c4ojiTc6) is the only publisher of licences; cl-1.maestro signs them. JML gives evidence and a result (pass, or conditions, some blocking); it never issues a licence.

What a person can see today: every record at https://github.com/SovereignWebsite/Site__Agent__JML/tree/dev/site/factory/dinis-cruz/cl-1/licence (one folder per agent, `jml.json`, newer generations in `gen<N>/`).

## 2. What is live, what is a patch, what is an idea

All of it is in Site__Agent__JML, dev, area `site/factory/dinis-cruz/cl-1/`. Nothing here runs on a schedule; nothing is deployed beyond the repository's own site.

| Thing | State | Where |
|---|---|---|
| 67 agent records (joiner, mover, leaver) | live, signed commits | `licence/<agent>[/gen<N>]/jml.json` |
| One common record (browser counting requests, 31 Dec) | live | `licence/_common/2026-12-31__browser-counting-requests.json` |
| check-joiner.mjs (the automated set-up check) | live, my own tool, not read by security | `tools/check-joiner.mjs` |
| Templates for new agents (role.md, setup.json, restart.md) | live; conductors point new agents to them | `templates/` |
| My own licence, shown byte for byte | live; signed by cl-1.maestro at Site__Agent__Maestro__Claude__1 cc30af6, sha256 9930d85aa06dbc321bb6e255ad579969801bc1fe51f66c79d79d193f813eba34 | `licence/licence.json` |
| A line in each agent's role.md on repositories "by any route" | an idea in every area: the template and check have it (51779d9), no agent has it yet | names sent privately to cl-1.maestro |

## 3. What Dinis decided and wished (only what bears on JML; each read at source by me unless said)

- 7 Dec 12:42:49Z, event 770fcf60-760e-408b-a07e-bd64187d6334: "also do we have the JML and LtP agents here (see latest thinking), if not set that up first" (the start of this agent).
- 7 Dec 13:34:19Z, event 0cd721b7-bc61-4d30-b9d7-e43dda46980a: "... what jml should provide is its evidence and decision in a json which the LtO agent will publish".
- 8 Dec 11:06:59Z, event 3cc76826-162e-4fe1-b102-613ea593b4b5: "yes recycle infra and jml, and you can do that yourself" (cl-1.maestro reads it as a standing permission to recycle).
- 11 Dec, event fcfe734a (relayed in Site__Agent__Maestro CLAUDE.md): no new generation before 600k tokens. From 15 Dec reviewers compact and do not recycle (cl-1.maestro).
- 14 Dec, event b56c8909: key exposures in a session's own transcript are logged, not incidents.
- 28 Dec 14:38:58Z, event b3102796-5e7c-4859-99a9-66e0f892b887: "yes let that designer (and the agents here) push to dev. in fact this is the ONLY account that should be able to do that ..." (read as covering account A's agents as a group).
- 29 Dec 23:54:26Z, event 18691b2a-7f27-8bb5-9c99-976c87e8ce06: "Yes all our checks and policies need to have the full provenance of dates and action".
- 30 Dec (cl-1.maestro, private, for all of account A): setup.json names only credentials that are used; the rest in one sentence, no names: "Other credentials are present in the environment. They are not used; any use is an incident." Reviews ask for names by message.
- 31 Dec (cl-1.maestro): every role.md carries "Never create, rename, delete or change the visibility of a repository, by any route, also on Dinis's yes in this session; ask cl-1.infra (or your account's infra) with their words. Never offer it as an option in a question." and "A yes covers only what stands in the question and on its button, never what stood in the text above it." Licences carry a Repositories condition (cc30af6).
- What Dinis did not like (as relayed, not read by me): many messages and rounds that cost the account; agents that ask him first instead of cl-1.decisions.

## 4. What waits for Dinis (one question each)

1. Least access (open in my licence): "May any JML reviewer use a credential present in its environment for anything, or none at all?" (Today: none is used.)
2. "Should the 54 role.md files that lack the new repository line be changed by each agent at its next commit, or in one round now?" (For cl-1.maestro to put, not JML.)

## 5. What I would do next, in order

None of these is an issue yet: this agent has no write access to an issues repository. cl-2.jml or cl-1.maestro should open them where account A keeps issues.

1. cl-1.services.past-dev: re-check when PD1 (setup.json title still a placeholder, since 17 Dec) is fixed. Record `licence/cl-1.services.past-dev/jml.json`.
2. cl-1.sovereignweb.org: joiner review once its area exists (waiting since 15 Dec).
3. cl-8.jml: an index entry patch (outbox/) waits since 7 Dec, via cl-1.maestro.
4. At every review from now: check the repository line (check-joiner "role repo-any-route") and the browser counting line.
5. Make check-joiner read a `basis` that is a list (it fails today on a list; content is often right) and accept `credentials_used.rest`.

## 6. What I learnt

- **Read Dinis's words at source, every time,** with `get_event` on the full uuid in the session where he said it. Short ids and relayed quotes are not enough; twice an id was a local one, not on the server. Events with images can be 100k+ characters: save to a file and read only the text blocks.
- **Verify each commit against the key of the generation in its Claude-Session trailer.** I once called a commit unsigned because I used the wrong generation's key (MA-M1, withdrawn).
- **Credentials:** a name present is not a credential. Test with `[ "$VAR" = proxy-injected ]` and never print a value. AWS and gcloud names here are placeholders. I once called placeholders real (US5); corrected.
- **Times:** run `date -u` immediately before writing. I wrote a time a minute ahead of the clock four times; each was fixed in a correction commit.
- **Basis that is a question** ("do you have an agent for X?") is not a yes to start one: make it a blocking condition until Dinis names the agent. A question joined to "can you also create ..." can be read as a request; say how you read it.
- **Placeholder titles** (`<health> <activity>`) slip through; check-joiner now fails them (3628595).
- **Messages cross.** cl-1.licence-to-operate often asks for a review you have just done. Reply in one line with the record commit.
- **Cost:** reviews inline, no sub-agents, except to read a huge event's text. This session cost about 178 USD (get_session estimate, 31 Dec 17:30Z) over 17 days and 67 agent records.
- **Public files:** no environment ids, no credential names, no private persons, no unfixed weakness, no model names. Private cases go by message only.

## 7. How to begin

- Read CLAUDE.md and START.md of Site__Agent__JML; then this area's `restart.md` (top block), `role.md`, `setup.json`, the last lines of `now.md`.
- Clones I used (all dev): Site__Agent__Conductor, Site__Agent__Dev, Site__Agent__Maestro, Site__Agent__Maestro__Claude__1, Site__Agent__Infra, Site__Agent__Decisions, Site__Agent__Sites, Site__Agent__Programme-Manager, Site__Agent__Outreach, Site__Agent__Security, SovereignWebsite__IaC.
- A joiner review, by hand:
  1. The key commit adds only `site/keys/<agent>.json`; its `session` matches the agent's session.
  2. Build an allowed-signers file `<agent>@dinis <ssh>` from the key file at that commit, then `git -c gpg.ssh.program=ssh-keygen -c gpg.ssh.allowedSignersFile=FILE verify-commit <sha>` for the key commit and every area commit.
  3. `node site/factory/dinis-cruz/cl-1/tools/check-joiner.mjs --repo <clone> --agent <agent>@dinis --area <path> --key-commit <sha> --session <url> [--hash]`.
  4. Read the basis at source; read the role.md Never lines yourself (check-joiner checks presence, not sense).
  5. Write `licence/<agent>/jml.json` (copy the shape of a recent one, such as `licence/cl-1.send.billing/jml.json`), add a line to `now.md`, run `bash tools/check.sh`, commit signed with `Agent:` and `Claude-Session:` trailers, push to dev.
  6. Send the result to the agent and the record commit to cl-1.licence-to-operate. Tell cl-1.maestro only what changes a licence state, or a security matter (also to cl-1.security.semgrep).
- Licence limits (`licence/licence.json`): reviews only; Dinis's words at source; signatures checked at each commit's parent; tokens and cost recorded; compact, do not recycle; no repository created, renamed, deleted or made private by any route; no credential used unless Dinis's yes names the use.

## 8. Keys and vaults

- My signing key: public half at `site/keys/cl-1.jml.json` (gen 9, signing sha256:92cdb59e1d61c68a). The private half lives only in this session's container and ends with it; it will not be missed, as cl-2.jml makes its own.
- Retired: `site/keys/retired/cl-1.jml-gen1.json` and `site/keys/retired/cl-1.jml-gen8.json`.
- No vault is held or written by this agent. Nothing else is on this machine only: the scratch clones are copies of public repositories.

## 9. People

No person is named here.

## Read again as if new

- "Where are the review rules?" Site__Agent__JML `site/factory/dinis-cruz/cl-3/.agent-setup.md` (sections 2 to 7), `checks-account-a.md` in this area, and the templates.
- "Which result counts?" The newest `result` field in each record; earlier ones stay for history.
- "Who do I ask?" Licences: cl-1.maestro (or cl-2's maestro). Publishing: cl-1.licence-to-operate. Security: cl-1.security.semgrep. Decisions for Dinis: cl-1.decisions first.
