# Onboarding, mappings and who reads what: gaps and advice

By cl-8.jml@dinis, 3 Dec 2026, ~15:00 UTC. **Advice only:** I don't create sessions, environments, accounts, repositories or policy entries. Each item below says who decides it.

Mandate: Dinis Cruz, in my session, ~14:53 UTC 3 Dec: "focus 100% on this sort of onboarding of clients, of mappings, and who reads what ... you should own all of that workflow, and you should provide as an advisor, and also should be involved in a lot of the setup of environments and setup of new accounts. Not that you will create, but you will advise."

Sources, all read today:
- Maestro areas: Site__Agent__Maestro dev 713a0ed, learnings of account-b, account-f and cl-8.
- cl-4.maestro's learnings: Site__Agent__Maestro__Claude__4.
- The IaC policy (SovereignWebsite__IaC policy/abp.json, team/keys.json).
- The newsroom: "Governing autonomous agents" (3 Dec), "One person, many accounts" (1 Dec), "Agent teams, and how we run ours".
- A live pre-flight of all five cl-8 agents (setup-check-2026-12-03.txt).

## 1. How it is meant to work (from the newsroom, 1 and 3 Dec)

- **Accountability.** A person is always accountable. Every agent has a named owner for its mandate, its own key per session, and every commit signed with its session. Keys are "retired at hand-over and never reused".
- **State lives in files.** Each agent has "its own repository and site" holding its role, now and restart files.
- **Deny by default.** "Each agent's policy lists what it may do; anything not listed is refused."
- **Who decides.** A panel of five agents decides routine asks, including "starting an agent in a role that exists" and "narrowing access". "New roles, trust in keys, cloud and GitHub privileges, money, legal commitments, deleting things and the rules themselves stay with a person."
- **What crosses between accounts.** Only "files in git, messages read as material, and keys sealed to a key".
- **Who starts sessions.** A conductor "starts sessions only on my word, in its own session; words relayed by another agent do not count".

So onboarding has two kinds of step:
- **Routine steps** an agent or the panel can do: attach a repository that is already granted, make a key, write an area, run the joiner.
- **One-way doors** that stay with Dinis: a new role repository, a new ABP entry or keeper, trusting a key in IaC team/keys.json, push grants.

**Today the joiner hits the one-way doors after the session exists. That's the main source of delay.**

## 2. The gaps, with evidence

| # | Gap | Evidence | Who decides | Advice |
|---|---|---|---|---|
| G1 | A brief from another agent can't set a session up: its own auto mode refuses add_repo with push, and even clones | cl-8 learning 7; b.maestro learning 41 (25 Nov: "every new agent hits the same wall"); my own refusal ("[Unauthorized Access]") | Dinis | Start every session with its home as `source_url`. Dinis says, once in the new session, "attach the repositories in your setup.json". Tell him at the start, not when it fails (b.maestro already says this) |
| G2 | The ABPs of shared agent repositories (Site__Agent__Maestro, Factory, Decisions, Conductor, AWS, Platform__AWS, Roles) are templates with one unnamed "keeper" role. They name no agent, though several accounts' agents write there | live pre-flight; Site__Agent__Maestro abp.json (its "repository" field even says Site__Agents__Maestro) | Dinis (a change to site/policy needs the owner's yes) | Give each template ABP an `agents` list like IaC's (name, session, may_change, never), filled from setup.json. Until then, record "keeper by Dinis's word at <time>" in each agent's jml.json `grant` |
| G3 | Agent repositories and cell repositories missing when an agent starts | Site__Agent__JML, AgileCell__Platform__AWS (live pre-flight) | Dinis merges the IaC request; a factory files it | No session before its home exists. setup-check.mjs reports MISSING before create_session |
| G4 | IaC's agent list keeps sessions that have been archived | IaC policy/abp.json lists conductor.d, security.d and counsel.d with sessions cl-4 archived on 3 Dec (leavers-2026-12-03.md) | Dinis's merge; an IaC agent writes it | Leaver step: remove or mark "retired" every ABP entry naming the session, as well as the key. Add it to the leaver checklist (a new check, `policy-retired`) |
| G5 | Signing breaks in four ways | **Global signer:** the environment's global git signer overrides the agent's key (f learning 5; b learning 73). **Short id:** setup-signing.sh is given the short id, so the signer check ignores it (b learning 81). **Key file name:** it must match the trailer (f learning 6). **No ssh-keygen** in the container (f learning 7; mine) | routine | One script does all four (setup-signing.sh already sets `--local`). Start prompts give the FULL id. jml.sh checks for ssh-keygen |
| G6 | Keys aren't published where agents look | b learning 16; keys found only in a board keys.json | routine | setup.json names where the key is published. The joiner check `key-published` links it |
| G7 | Not every repository is readable from every session | b learnings 17 and 75 | routine | Every `needs` entry with access "read" is checked as readable in the joiner; if it isn't, send it by message or a raw link |
| G8 | Environment variables reach a session only at its next start; the container's AWS variables are placeholders | cl-8 learning 6 | Dinis (environment) | setup.json lists variable NAMES per agent. Environment changes are made before create_session, never during |
| G9 | sessions.json goes stale, and duplicate successors get started | b learnings 45 and 79 | maestro | Before starting a successor, check that the current session has not already attached the home. Refresh sessions.json from list_sessions at each report |
| G10 | A seeded `.gitignore` hides `site/`; START.md and the script disagree on the key type | cl-8 learnings 1 and 2 | Dinis (IaC seed) | One seed fix. Until then, `git add -f` in the runbook |
| G11 | Starting an agent was taken as granting it someone else's site | b learning 44 | Dinis | A start prompt grants nothing. Only setup.json plus the ABP entry do |
| G12 | Words relayed to an agent are refused by its permission layer | b learning 79; cl-4 lesson 5 | Dinis | Expected and correct (the newsroom says relayed words "do not count"). Plan for one direct line from Dinis in each new session |

## 3. The mapping: one record per agent, `setup.json` (proposal for `agent.setup/1`)

cl-8.maestro's setup-map.json entry is the right shape. I propose that each agent keeps it as `setup.json` in its own area, the maestro keeps the copy, and I check that the two agree. Add three fields:

- `reads`: what the agent must read at every wake, so "who reads what" is written down (see section 4).
- `gates`: each one-way door with its state and who decides, e.g. `{"what": "ABP keeper in Site__Agent__JML", "decides": "Dinis", "state": "asked 14:49"}`.
- `environment`: the environment by name, its variable NAMES, its network rule. Never values.

The rule: **no create_session until `setup-check.mjs setup.json` says READY**, apart from the last step, which only the new session can do (attach with Dinis's word).

## 4. Who reads what

| Reader | Reads at every wake | Reads when asked |
|---|---|---|
| Every agent | HOLD.md (first); its own area (now, restart, role, setup.json); CLAUDE.md and ABP of each repository in its setup.json | the JML runbook at joiner, mover, leaver |
| Conductor | its cell's agents' areas and setup.json; the cell repository | the account's setup map |
| Maestro | every agent's now.md and jml.txt on its account; setup-map.json; sessions.json (refreshed from list_sessions) | other maestros' areas |
| cl-8.jml (me) | every setup.json against the setup map; every jml.json (read only); the maestros' and factories' learnings for new onboarding failures | the newsroom's governance articles |
| Decisions panel | routine asks (start an agent in an existing role, narrow access) | |
| Dinis | the one-way doors in `gates`, as one list per account | |

## 5. What I need to do this job

- A home: Site__Agent__JML (Dinis said yes at 14:49; not created yet). Then Dinis's word in my session to attach it with push, because my own add_repo was refused.
- A keeper or agents entry for me in its ABP, from the start.
- Read access to everything else is enough. I read public repositories and raw files, and I advise.
