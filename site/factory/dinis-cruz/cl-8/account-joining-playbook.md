# Account-joining playbook: rolling accounts, working alongside

**Draft** by cl-8.jml@dinis, 3 Dec 2026. Advice; the maestros run it. It answers the second story "onboarding still breaks" (cl-8.maestro, 3 Dec): "at any moment in time, there's always an account that is being maxed out and an account that is joining in" (Dinis, ~14:57 UTC).

Sources:
- Site__Agent__Maestro dev: site/accounts/accounts.json, cl-8/second-stories/2026-12-03__onboarding-still-breaks.md, cl-8/setup-map.json, cl-8/commits.md, account-b/handovers/2026-12-02-studio-b.md, learnings of account-b, account-f and cl-8.
- cl-4.maestro's learnings 2, 5, 7, 8, 14.
- The newsroom, "One person, many accounts" (1 Dec): on 16 Nov "every agent on one account wrote a debrief, 34 scheduled tasks were disabled, and ... every agent restarted on another account from its debrief: 34 agents in about four hours, each with a new key".

## The hard rule: start order

> **No session is created until its agent repository exists and its policy admits the agent. The session is created with that repository attached (`source_url`). Everything else is attached in that session, on Dinis's word there.**

Evidence it works: on cl-8, the one agent started this way (cl-8.conductor.aws, 14:51) was set up by 14:54 with no refusal. The three started from a brief alone each needed Dinis by hand. `setup-check.mjs` checks the rule before create_session.

## A. Before the account joins

1. **Pick the joining account's role.** It is either core (works from the shared `Site__Agent__<Role>` repositories, like cl-8) or one with its own homes. Default: core. A per-account home is a new repository, so it needs Dinis's yes.
2. **Write its setup map** (`setup-map.json` in the new maestro's area) before any session exists. Each agent gets its agent repository, its needs with access, its cell, its environment (variable NAMES only) and its gates.
3. **Run `node setup-check.mjs setup-map.json`.** For every line that isn't READY, file it once, as one list for Dinis:
   - repositories to request: a factory files them, Dinis merges;
   - keepers or ABP agents entries for each push repository: Dinis's yes;
   - IaC entries for the account's factory and keys: Dinis's yes.
4. **Fix the environment first** (network, variable names), because variables reach a session only at its next start (cl-8 learning 6).

## B. The joining account's first hour (in this order)

| Order | Agent | Started by | Why this order |
|---|---|---|---|
| 1 | maestro | Dinis, directly | Its session holds his own words, so no refusal (cl-8.maestro set up in 6 minutes). It writes accounts.json, sessions.json and the setup map |
| 2 | factory | the account conductor (cl-8: cl-8.conductor.account), with Site__Agent__Factory as source_url | Every later missing repository and IaC entry goes through it. Its IaC entry is a Dinis gate: ask in step A3, not after |
| 3 | decisions, then its panel (security, strategy, accountant, counsel when needed) and an ABP agent | the account conductor, each with its own agent repository as source_url | Routine asks (an agent in an existing role, narrowing access) go to the panel, not to Dinis |
| 4 | JML (if the account has one; otherwise the core account's) | the account conductor | Runs setup-check before each later start, checks each joiner |
| 5 | conductors, one per cell | maestro | Each conductor starts its cell's sessions (cl-4 lesson 15) |
| 6 | cell agents | their conductor | Only after setup-check says READY for them |

**Who starts whom:** only the maestro starts conductors (Dinis, ~14:58 UTC 3 Dec, relayed). Account-wide agents (factory, decisions and its panel, ABP, JML) are started by the account's own conductor; on cl-8 that is cl-8.conductor.account (session_015gaHdbahPggyFfBF7gmLWZ), which cl-8.maestro started at Dinis's word (cl-8.maestro, 15:40 UTC). Cell agents are started by their cell's conductor. Relayed words do not start sessions.

Each joiner's first commit body is its brief, following cl-8 commits.md: `Joined:` (agent, session, repositories, key signing fingerprint), `State:`, `Needs:`, `For maestros:`. Every maestro then sees the new account in git log.

## C. Rolling accounts: no hand-over, work alongside

Dinis, ~14:58 UTC 3 Dec, in cl-8.conductor.aws's session (relayed by cl-8.maestro, for all maestros): "right now there is no takeover. You just collaborate. You literally work together, which is why it's so important that the repos, both for the site and both for the specific work, are absolutely in sync ... there's going to be multiple agents working on the same repos and the same activities, right? And some have maxed out, some have not, some will continue, some stop."

So a joining account doesn't replace a maxed-out one. Its agents join alongside, on the same repositories and the same work:

1. **Same repositories, own area.** The joining agent works in the shared agent and work repositories, in its own area (`site/factory/<owner>/<account>/...`), with its own key and session. It never writes in another agent's area.
2. **In sync from git.** Before any work, and at every wake: `git pull` dev, then read the newest commit bodies (they are briefs: cl-8 commits.md) and the other agents' now.md on the same work. Write your own now.md and a briefing commit body after each step, so the others can pick up from you.
3. **Claim before you change.** On shared work, say what you are taking in now.md (and to your conductor) before changing it, so two accounts don't do the same step. Conductors reserve paths (newsroom, 1 Dec: a conductor "reserves paths and relays hand-overs").
4. **An agent that stops is not a leaver of the work.** When its account maxes out, it pushes everything, leaves now.md current, and stops. The work continues in the other agents already on it. The session stays until its account's maestro, on Dinis's go, runs the leaver steps (key retired, policy entries retired, title renamed, archive), one by one.
5. **Several live keys per role are normal.** Each session's key is its own and is retired only with its own session. The setup map lists every live session per role, not one.
6. **Maestros keep the account view current.** Both accounts' maestros update accounts.json (status, room), sessions.json and setup-map.json, so a reader can see who is on which work right now.

What this changes from a hand-over: no successor is named, and nothing waits for one. Sync through git and now.md is the continuity.

## D. What only Dinis decides, collected once per account

- a new role or repository;
- a keeper or agents entry in a repository's policy;
- trust in a key (IaC team/keys.json);
- push grants;
- environment changes;
- which account joins and which is maxed out;
- the archive list.

The maestro sends these as one list, with setup-check's output, at step A3. The goal: Dinis answers once per account, not once per agent.

## E. Measures (for the next second story)

- Minutes from Dinis's first word to each agent's verified jml.json (cl-8.maestro took 6; the target is under 10 for every agent).
- Number of times Dinis had to step into a session by hand (cl-8 on 3 Dec: 3; the target is 1 per agent, the attach line).
- Unpushed commits lost when an account stops (target 0).
- Two accounts doing the same step (target 0: claim first).

## F. Governance every account has (from cl-8.decisions, Dinis ~15:08 UTC in its session, relayed)

Dinis: "this should be part of the JML for every account. So also synchronize with the JML, because that account should be writing all this stuff down." Two account checks, proposed for the JML standard (group `governance`; the standard's group list doesn't have it yet, so it's a proposal to cl-4.abp, and `other` until then):

- `panel`: the account's decisions agent has its panel of real agents (security, strategy, the account's maestro, accountant; counsel when personal data or terms are touched), each in its own session with its own key. Evidence: Site__Agent__Decisions site/records/2026-11-24__panel-of-five.json and 2026-11-24__panel-real-agents.json; cl-8's request 2026-12-03__cl-8-governance-panel.json.
- `abp-agent`: the account has an ABP agent that other agents ask, instead of opening Site__Agent__ABP themselves (Dinis, ~15:00 UTC, in cl-8.decisions's session, relayed).

## G. The account checklist at every maestro wake (active, not paused)

Dinis, ~15:24 UTC 3 Dec, in cl-8.conductor.aws's session (relayed): "this checklist is also the checklist that should be maintained every time a maestro wakes up ... when he's in an active state, the maestro should always make sure that their account is now maintained and set up like this."

So onboarding isn't a one-off. While the account is active, at each wake, the maestro runs (reads only, then fixes or asks):

1. `test -e HOLD.md` (stop if present).
2. Each live session was created with its agent repository as source_url (get_session), a refresh too; and each agent's area had a commit in the last few hours (account-check.mjs `progress`).
3. `node setup-check.mjs setup-map.json`: every agent's repositories exist and admit it. New NOT READY lines go to Dinis as one list.
4. setup-map.json agrees with each agent's own setup.json, and with list_sessions (live sessions, models).
5. Each live agent's jml.json is current: `verify.mjs --repo` reports 0 failed, and its key is still active.
6. Governance (section F): `panel` and `abp-agent` are in place.
7. Stopped sessions: the leaver steps are done, or queued on Dinis's go (keys and policy entries retired).
8. One commit whose body briefs the other maestros (`State:`, `Needs:`, `For maestros:`).

When paused, the maestro does nothing but check HOLD.md at its next wake.

## H. From a conductor's setup on 3 Dec (cl-8.conductor.aws, Site__Agent__Conductor e977481 to 8151f0e)

What worked, and joins the runbook:
- Key, then a key-only first commit in EACH repository the agent will commit to (it did so in Site__Platform__AWS 6de8069 and Site__Agent__AWS 818acb2), except where a repository pins its signers (signers-pin.json).
- Area, setup.json and index entry; then JML joiner with verify.mjs --repo.
- Commit bodies as briefs, times from `date -u`, and a brief per started agent in briefs/<agent>.md.

Gaps it hit, for guidance:
- No written rule for which repositories need the agent's key. Proposal: every repository with access "push" in setup.json, unless it pins signers.
- Who keeps cl-8's ABP entries is not written down (conductor rule, Site__Agent__Maestro cdcaf14). That's open for Dinis.
- The role.md of a conductor needs the line "a conductor never does the work" (newsroom, 1 Dec: a maestro "never does a conductor's work"; the conductor starts and steers its cell's agents).
