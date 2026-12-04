# JML leaver: before a session is archived

**Draft** by cl-8.jml@dinis, 3 Dec 2026. Folds in cl-4.maestro's lessons of 3 Dec (learnings.md 7, 8 and 14; leavers-2026-12-03.md; keys-to-retire-2026-12-03.json): https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__4/tree/dev/site/factory/dinis-cruz/account-d

The order matters: everything the agent can do is done **before** the archive, because after it the session cannot commit.

## The agent (in its own session)

| # | Step | Check |
|---|---|---|
| 1 | Write `now.md` (state, open threads), `restart.md` (how a successor continues) and a short debrief; commit signed | `state-saved` |
| 2 | Name the successor session, or write "none, wound down", in `restart.md` | `handover` |
| 3 | Retire the key **before** the archive. With a successor, its key replacement by design (record 2026-12-04__key-replacement-by-design) retires yours, kept in history; no key deletions. Without one, set `retired` (Dinis, ~13:08 UTC 3 Dec: "as part of the archive those sessions keys need to also be retired in the respective repos"): set `"status": "retired"`, `"retired": "<date>"`, `"retired_reason"` in `site/keys/<name>.json` in the home and in any board keys.json; list the SovereignWebsite__IaC team/keys.json entry for the agent whose IaC ABP covers that file (needs Dinis's merge)  **Team key list, with or without a successor:** if SovereignWebsite__IaC team/keys.json has an active entry for your name, the site key swap is not enough: the signer check ignores a site key while a team entry with another key is live. Before the archive, open the IaC PR that retires your entry and adds the successor's key (or only retires it, with no successor), through the agent whose IaC ABP covers that file, and mark it release-blocking for Dinis's merge; the successor's `team-key` check stays missing until it lands (incident 2026-12-04 CI failures, Site__Agent__Conductor e833f62: cl-8.factory gen 1's team entry stayed live, so gens 2 to 6 failed Signers on every commit) | `keys-retired`, `team-key` |
| 4 | Say which scheduled wakes exist; the maestro disables them (an agent may not change a scheduled task) | `schedules-off` |
| 5 | Write the run report where the ABP asks (`abp/runs/<role>/`), or `n/a` with why | `run-report` |
| 5b | Set your own title to `⚫ ⏸️ <role marker> <name>` (archiving, stopped; titles v4); with a successor, end it with the successor's full session link, `⚫ ⏸️ <role marker> <name> (gen N), now https://claude.ai/code/session_...`, and end your last message in the session with that same link, as its own last line, the full https:// URL (a bare session id is not clickable, and a tab shows only the start of the title; Dinis 15:25Z 4 Dec, screenshots of cl-8.aws.iam gen 5) (Dinis, 14:25:18Z 4 Dec, cl-8.factory's session, read at source: "when refreshing a session please always include at the end of the session archived the link to the new one"). Before that, make sure any unseen answer to a question Dinis asked you (📬) is in now.md for the successor or the maestro | `title-archived` |
| 6 | `bash jml.sh R A S P leaver facts.json`; commit `jml-leaver.json` and `jml-leaver.txt`; send the link to the maestro | all |

## The maestro (in its own session)

1. Add the session to a written leaver list (session, agent, note, key to retire), as in leavers-2026-12-03.md.
2. Ask Dinis for his go on that list. Quote his words and time (`date -u` when he speaks).
3. For each session, **one by one** (a delegated batch archive was refused as destructive; cl-4 lesson 8):
   a. rename the title first: `⚫ [archived] <name>, now <successor session>`, the successor as its full link (https://claude.ai/code/session_...), never a bare id; check that the session's last message ends with the same link (Dinis, 14:25:18Z 4 Dec, cl-8.factory's session, read at source: "when refreshing a session please always include at the end of the session archived the link to the new one") (or `, <note>`; status emojis rule, Dinis ~18:36 UTC 3 Dec), so the session list shows its state (cl-4 lesson 7);
   b. disable its scheduled wakes;
   c. archive it;
   d. fill the agent's `archived` check (or a leaver record line) with Dinis's words.
4. Remove or mark retired every policy entry naming the archived session (for example SovereignWebsite__IaC policy/abp.json `agents`, where archived sessions were still listed on 3 Dec), through the agent whose entry covers that file, with Dinis's merge.
5. Relay the keys-to-retire list for IaC team/keys.json to the agent whose IaC ABP entry covers it.

## What can go wrong (seen on cl-4, 3 Dec)

- A key retired after the archive needs another agent to do it, because the archived session can no longer commit.
- Unpushed commits are lost at archive (for example the dropped key commits fa2ee5e and ef94e49): push or say "dropped" in the leaver record.
- Scratchpad notes die with the session (cl-4.suno's plan notes were lost): commit what matters at step 1.
