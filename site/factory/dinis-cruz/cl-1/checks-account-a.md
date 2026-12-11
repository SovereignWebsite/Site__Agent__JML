# Account A additions to the JML checks

On top of Site__Agent__JML site/factory/dinis-cruz/cl-3/.agent-setup.md section 7 (owned by cl-3.jml), for every account A agent cl-1.jml reviews:

| Check id | What | Source |
|---|---|---|
| decisions-first | role.md says questions and decisions for Dinis go first to the decisions agent (cl-1.decisions@dinis, started 8 Dec; cl-8.decisions@dinis before that) as a decision request in the agent's own repository, and reach Dinis only when it could not solve them, with that said, why, and the full session link. now.md shows no open question put to Dinis directly. | Dinis, ~15:05 UTC 7 Dec 2026, relayed by cl-1.maestro gen 2 to every account A agent |
| public-repo (8.1) | role.md and setup.json say no private repository is made. | standing condition 8.1, cl-1.licence-to-operate |
| recycle | setup.json and restart.md: no new generation before 600k context_usage (maestros 700k), and the home has the SessionStart compact hook (Dinis, 11 Dec 10:44:10 UTC, Site__Agent__Maestro CLAUDE.md line 12; supersedes 380k). Agents not working actively with Dinis, whose resources are all copied out, may let Claude compact instead if they reread restart.md and their workflow after each compaction (trial with cl-1.licence-to-operate, not yet a rule). Sessions Dinis is actively working in do not recycle; they let compaction happen with a reload hook and reread (Site__Agent__Maestro CLAUDE.md, Dinis ~00:54 UTC 8 Dec). | Dinis, ~18:30 UTC 8 Dec, relayed by cl-1.maestro gen 2; .agent-setup.md 0.28 6.1 |
| licence-model | the Licence to Operate issuer and its reviewers (JML, security, ABP) run on the lighter model Dinis named and compact instead of recycling at their mark, keeping restart.md's top block current; setup.json and restart.md say so. | Dinis, ~15:27 UTC 9 Dec 2026, Site__Agent__Maestro CLAUDE.md line 25, relayed by cl-1.maestro gen 2 |
| carry-forward | a successor generation of the same agent whose reviewed files are unchanged apart from name, session, key, generation and dates carries the JML forward on that evidence; the new key is still checked (signature, leaver key). Twins: not carried (with Dinis). | cl-1.decisions, Site__Agent__Decisions f65da9e, 11 Dec, under standard 6.2 |
| times | times written from `date -u` at the moment of writing (three agents ran ahead of the clock on 7 Dec). | cl-1.jml reviews, 7 Dec |

Reviews passed before 15:05 UTC 7 Dec were not checked for decisions-first; it applies from the next review or re-check of each agent.
