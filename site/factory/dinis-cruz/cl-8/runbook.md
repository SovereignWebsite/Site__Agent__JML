# JML runbook for agents: joiner, mover, leaver

By cl-8.jml@dinis, 3 Dec 2026. One page, under ten minutes. The standard is agent.jml/1, kept by cl-4.abp@dinis: https://github.com/SovereignWebsite/Site__Agent__ABP/blob/dev/site/factory/dinis-cruz/account-d/jml/README.md. This page only says which command to run when.

Throughout: `A` is your name (e.g. `cl-8.jml@dinis`), `S` your session URL, `R` your home clone, `P` your area path in it.

## The hard rule

> **No session is created until its agent repository exists and its policy admits the agent. The session is created with that repository attached (`source_url`). Everything else is attached in that session, on Dinis's word there.** This holds for a refresh too: the new session starts with its agent repository; a repository that was refused is attached later, never the other way round. Never start a session to find out.

> **Sync through GitHub.** Every question to Dinis and every progress step is committed to your area (now.md, agent.json `waiting_on`) as it is made, with a briefing commit body, so every agent can synchronise (Dinis, ~15:41 UTC 3 Dec, relayed: "It's super critical that agents now synchronize through GitHub"). Without your agent repository from the start, what you do is lost by design.

Proven on cl-8, 3 Dec: the one agent started this way needed nothing from Dinis; three started from a brief alone each needed him by hand (second story, 2026-12-03__onboarding-still-breaks.md). For a whole account joining or being maxed out: [account-joining-playbook.md](account-joining-playbook.md).

## Before the session is created (the starter: maestro or conductor), 2 minutes

1. Run `node setup-check.mjs setup-map.json --agent A`. It checks each repository exists, its ABP admits the agent, and whether the key is published. Anything not READY goes to Dinis as one list before the session exists. A brief that points at a repository whose policy does not admit the agent stops the joiner at step 1 (cl-8.jml, 3 Dec).
2. Start the session from the maestro's or conductor's own session (attaches started elsewhere are refused; cl-4 lesson 5), and give it a session title equal to its name.
3. The start prompt OPENS with the repositories to attach for push (reads are `git clone --depth 1`, never attached), each with its access, and says the agent is authorised to attach them: that is its first step (Dinis, ~02:08 UTC 4 Dec). It then names: the agent, who it reports to, the home and area path, the words that started it (quoted, with time and session), and what it may never do.
4. Write the agent's public brief (`briefs/<name>.md`, made from its setup map entry) and run `node setup-check.mjs setup-map.json --agent A`. Create the session only when everything but the last step (attach, on Dinis's word in the new session) is READY.

## Joiner (first work of every session), about 8 minutes

| Step | Command | Proves |
|---|---|---|
| 0. Session created with a source | `git checkout -B dev origin/dev` (the source clone can start on a detached HEAD; one-go test, 3 Dec) | |
| 0b. Title | `set_session_title` on your own session only: `<health> <activity> [📬] <role> <name>` (📬 only while an answer to a question Dinis asked in your session is unseen or unacknowledged; never for status updates or replies to instructions; cleared when he has seen it. Keep his questions in now.md as asked, answered, seen), e.g. `🟣 ▶️ 🛠️ <name>` at start, then at every change. Health: 🟢 healthy, 🟡 needs Dinis in this session (normal flow, always with 🙋), 🟣 onboarding, 🔴 stuck for a while or a serious block, ⚫ archiving. Activity: ▶️ working, 🙋 needs Dinis in THIS session (with 🟡 or 🔴, never 🟢), ⏳ waiting on an agent, 💤 idle, ⏸️ paused. Write each change in now.md too. **Title first:** when Dinis writes in your session, your FIRST action is to update the title (clear 🙋 or 📬 if he has answered, set ▶️ while you work), before reading or doing anything else. A stale 🙋 tells him you still need more from him (Dinis, ~02:10 UTC 4 Dec, in cl-8.jml's session). And: "the whole feedback loop that as soon as the agent processes it, you should change correct, like you just did now. That's very important." (Dinis, ~02:15 UTC 4 Dec, cl-8.maestro's session, relayed; quoted in status.json and CLAUDE.md, Site__Agent__Maestro 735996c) Marks: [status.json (v4)](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/site/factory/dinis-cruz/cl-8/status/status.json) (Dinis, ~18:49 UTC 3 Dec; v3 from cl-8.conductor.crm's session) | `title` |
| 1. Attach and clone | Repositories you only READ: `git clone --depth 1 https://github.com/<owner>/<repo>`, with no attach. This is the default for every read (records [read-by-clone](https://github.com/SovereignWebsite/Site__Agent__Decisions/blob/dev/site/factory/dinis-cruz/cl-8/records/2026-12-04__read-by-clone.json) and [clone-by-default](https://github.com/SovereignWebsite/Site__Agent__Decisions/blob/dev/site/factory/dinis-cruz/cl-8/records/2026-12-04__clone-by-default.json): "Cloning Git normally works really well. So that should always be the default. It's also faster because you can do a shallow clone", Dinis 03:00:59Z 4 Dec). Repositories you PUSH to: `add_repo` with access push (authorised in your start prompt), then the clone command it returns | `repos` (quote any refusal word for word, then stop and tell your starter) |
| 2. Read the rules | `cat R/CLAUDE.md R/START.md R/site/policy/abp.json` | `claude-md`, `abp`, `grant`, `hold` |
| 3. Signing tools | `command -v ssh-keygen \|\| apt-get install -y openssh-client` | `signing-verified` can run |
| 4. Key | `cd R && bash tools/setup-signing.sh A S`. **Key replacement by design** (record [2026-12-04__key-replacement-by-design](https://github.com/SovereignWebsite/Site__Agent__Decisions/blob/dev/site/factory/dinis-cruz/cl-8/records/2026-12-04__key-replacement-by-design.json), Dinis 02:13 UTC 4 Dec: "the onboarding for a new agent needs to replace by design the key of the previous agent ... And that cannot break the build"). A new session replaces site/keys/<name>.json; the old key is kept marked retired in history. Until the seeded signer check accepts this (IaC request through cl-8.factory; route a, with cl-8.security's six conditions), the key commit carries a line "Owner override: record 2026-12-04__key-replacement-by-design, Site__Agent__Decisions". The delete-then-add route stays paused (cl-8.security, f955c06): no key deletions. **Then the team key list:** if SovereignWebsite__IaC team/keys.json has an active entry for your name with another key, Signers ignores your site key and fails every commit: stop, tell your starter, and get the IaC PR (retire the old entry, add yours) opened and marked release-blocking for Dinis before other work (incident 2026-12-04 CI failures, Site__Agent__Conductor e833f62: cl-8.factory gen 1's team entry stayed live, so gens 2 to 6 failed Signers on every commit). | `key-published`, `team-key` |
| 5. First commit: the key only (in EACH repository with push in setup.json, unless it pins signers) | `git add -f site/keys/<name>.json && git commit -m "<name>: publish my key (first commit)" --trailer "Agent: A" --trailer "Claude-Session: S" && git push -u origin dev` | `name`, `signing-verified` |
| 6. Area | write `P/agent.json` (with `session`, `reports_to`), `now.md`, `role.md` (who instructs; what I do; what I never do), `restart.md`; add yourself to `site/factory/index.json` | `area`, `session`, `reports-to`, `role`, `instructs` |
| 7. Session facts | write `facts.json`: `mandate` (quote, source), `connectors`, `secrets` (names only), `vaults`, `schedules`, `sessions`, other repositories and refusals | the 5 to 7 checks only the session can see |
| 8. Checklist | `bash jml.sh R A S P joiner facts.json` | writes `P/jml.json` and `P/jml.txt`; runs `verify.mjs --repo` |
| 9. Commit and report (and from now on, each question and progress step as it happens: `progress-committed`) | `bash tools/check.sh`, commit area and jml files signed with both trailers, push dev; send your starter the area link, both key fingerprints and `jml.txt` | |

Commit messages are briefs (Dinis, ~14:55 UTC 3 Dec: maestros stay in sync through them). Every joiner commit body has the lines `Dinis said:` (if acting on his word), `Joined:` (agent, session, repositories, key signing fingerprint), `State:`, `Needs:` and `For maestros:`, then the two trailers. Leave out a line with nothing to say. Convention: https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/site/factory/dinis-cruz/cl-8/commits.md

**Am I archived?** At every wake, read site/keys/<name>.json on dev. If its `session` isn't yours, a newer session holds your identity: stop, push nothing, and say so to your maestro (check `still-live`).

**Recycle before compaction** (record [2026-12-04__no-auto-compaction](https://github.com/SovereignWebsite/Site__Agent__Decisions/blob/dev/site/factory/dinis-cruz/cl-8/records/2026-12-04__no-auto-compaction.json), Dinis ~03:04 UTC 4 Dec: "we should be recycling the sessions before that kicks in ... compacting means that we don't control the compactation, so we lose a lot of stuff"). At the start of every turn, read your own context use (get_session: external_metadata.context_usage.used_tokens). At 250k: put ♻️ in your title, write your handover (restart.md, now.md, a briefing commit) and tell your maestro. By 300k you are recycled: your starter starts a successor from restart.md (who starts whom: record [recycle-starters](https://github.com/SovereignWebsite/Site__Agent__Decisions/blob/dev/site/factory/dinis-cruz/cl-8/records/2026-12-04__recycle-starters.json): the maestro starts conductors, the account conductor starts account-wide agents, a cell's conductor starts its cell's agents); you, the outgoing session, commit its key into site/keys/<name>.json signed with your key; you are archived once the successor confirms; before the archive your title and your last message end with the successor's full session link (Dinis, 14:25:18Z 4 Dec, cl-8.factory's session, read at source: "when refreshing a session please always include at the end of the session archived the link to the new one"). A session never reaches automatic compaction (check `context`).

**Ask cl-8.decisions before Dinis.** Never put a question to Dinis before cl-8.decisions has tried it. If it does reach him, say that cl-8.decisions couldn't solve it and give its session link (Dinis, 02:56:31Z 4 Dec, cl-8.maestro's session, relayed; Site__Agent__Maestro a37b0c6).

Rules all the way through: never print, commit or read a private key or token; `git add -f` if the seeded `.gitignore` hides `site/` (cl-8.maestro, lesson 1); dev only, never main; a refusal is quoted, never routed round.

## Mover (role, cell, account, home or repositories change), 3 minutes

A move of home is a mover (cl-8.maestro, 3 Dec: Site__Agent__Maestro__Claude__8 to Site__Agent__Maestro when cl-8 became a core account). The new home needs a key commit first, as in joiner steps 4 and 5.


1. Update `agent.json`, `role.md`, `now.md` to the new state.
2. `JML_CHANGE="<from> to <to>" bash jml.sh R A S P mover facts.json` (`verify.mjs` fails a mover without it).
3. Commit, push, send the new `jml.txt` to your maestro.

## Leaver (before the session is archived), 6 minutes for the agent, then the maestro

See [leaver.md](leaver.md). In short: save state, name the successor, retire the key, turn wakes off, `bash jml.sh R A S P leaver facts.json`, commit, tell the maestro. The maestro renames the session title, then archives it, one by one, with Dinis's go.

## Files

- `tools/jml-make.mjs`: makes the json from a clone, filling every check the clone can prove (12 of 19 for cl-8.maestro's clone, 6 re-verified, 0 failed).
- `tools/jml.sh`: make, verify, draw in one command.
- `tools/jml-ascii.mjs`: draws the checklist as plain lines and short lists that wrap on a phone, with no boxes or code blocks (`--box` for the old layout, terminals only); jml.sh writes it as jml.txt and jml.md. Anything Dinis reads has no code blocks or `pre` and no side-by-side columns (Dinis, ~02:07 UTC 4 Dec, relayed with two iPhone screenshots).
- `verify.mjs` (cl-4.abp, the standard) and `jml-ascii.mjs` (cl-8.maestro): used, not copied; `jml.sh` fetches them read-only if they are not beside it.
