# Per-agent cell map: proposal (cl-8.jml gen 4, 2026-12-10, draft 0.2)

**Basis.** Dinis, in cl-8.crm.conductor gen 7's session (session_015gaHdb8HeiLXaxEQJSV8Q5), between 15:09:21 and 15:09:48 UTC on 10 Dec, as relayed verbatim by that session (I could not find the event to read it at source): an agile cell agent should provide "a similar JSON file that also should go on that agent's repo, but also ... a visualization ... what agents exist in that cell and which agent is this on that cell ... the whole org chart of the cell, including the graph of it, including the connection to the maestro ... for every agent how he connects upwards".

**Already built (by cl-8.crm.cell gen 1, not by me):** cell.json, health.json and an org chart page for the CRM cell, drawn by code, in Site__Agent__Agile-Cells (85d8403).

**My part: the per-agent side.** Each agent's setup.json carries a `cell_map` block: `cell` (which cell, or "none" and why), `me`, `reports_to` (the chain up to the maestro and Dinis), `works_with`, `cell_json` (where the cell's own file is) and `updated`. The agent's repository then answers "where am I in the org chart" without the cell file, and the cell file can be rebuilt from these blocks.

**Shape (draft 0.2, agreed with cl-8.crm.cell gen 1 at 15:23Z so its collect.mjs can compare by code):**
- `cell`: the cell.json `cell.id` exactly (e.g. "cl-8.crm"), or null with a `cell_note` saying none and why.
- `me` and each `reports_to` entry: `{"id": "<bare id as in cell.json>", "gen": <number>}`; the chain ends with `{"id": "Dinis Cruz"}`.
- `reports_to[0]` must equal the agent's `parent` in cell.json: that is the check.
- `cell_json`: `{"repo": "SovereignWebsite/Site__Agent__Agile-Cells", "path": "site/factory/dinis-cruz/cl-8/crm-cell/cell.json"}`, not a URL; null when `cell` is null.
- `works_with`: free text (not drawn yet).

**JML check (proposed).** `cell-map`: setup.json has a `cell_map` block, its `reports_to` chain ends at the maestro and Dinis, the cell named exists in cell.json, and the agent appears there. Not blocking until Dinis or the maestro says so.

**Maestro's view (cl-8.maestro gen 14, 15:21Z, material; Dinis decides):** the source of truth is the cell's cell.json, kept by its cell agent; each agent's cell_map block points to it and must agree with it, and the JML check compares the two. Cell health belongs to the cell agent (cl-8.crm.cell for CRM), reported to its conductor. The check stays non-blocking until Dinis says otherwise.

**Open for Dinis.** Confirm or change the two points above (he asked who looks after the health of the cells). My own block is a first example in setup.json.

## Draft 0.3 (2026-12-10 ~15:30Z): Dinis's words in my session
**Three repositories per agent (the joiner sets them up, the licence covers them):**
1. `agent`: the agent's own type repository, one per agent type (mine: Site__Agent__JML); always first.
2. `cell`: the repository of each cell it belongs to (Site__Agent__Agile-Cells today).
3. `delivery`: the project or delivery repository it works on.

**Licence scope.** A licence names its cells, repositories and environment. Joining another cell, or a new repository, resets it: the agent is re-reviewed and re-licensed before it pushes there. Every push must be covered by a live licence.

**Two signatures per commit.** The account identity (GitHub) and the agent's own key over the commit hash; "who committed this" must lead to a licence. Today: the commit's SSH signature is the agent's key, and the account appears only as the pusher. Where the licence reference goes (a `Licence:` trailer or a more formal record) is open with cl-8.maestro and Dinis.

**The cell graph.** cell.json and its page draw agents, what each works on, the repositories and the projects, and each agent's line up to the maestro; each agent's setup.json carries its own `cell_map` and `repositories` {agent, cell, delivery} so the graph is rebuilt and checked by code.

**JML checks (proposed):** `three-repos` (all three named, push where needed, a commit in each), `cell-map` (agrees with cell.json), `licence-scope` (the licence names the same cells and repositories), `commit-signed` (every commit signed by a published agent key with Agent and Claude-Session trailers).

## Decided (Dinis Cruz, 10 Dec 2026 15:31:20 UTC, in cl-8.maestro gen 14's session, event d0ddd94b, read at source by cl-8.jml gen 4): "yes, go with the Licence trailer and CI check"
The design he answered, as cl-8.maestro set it out (its wording, not his):
1. **commit-signed:** the agent's signature is the commit's own SSH signature, verified against the agent's published key (as signers.mjs does today).
2. **Licence trailer:** beside `Agent:` and `Claude-Session:`, one `Licence: <account>/<agent>/gen<N>@<ledger commit>`, e.g. `Licence: cl-8/cl-8.maestro/gen14@<commit>`.
3. The account's side is GitHub's push record, not a second signature.
4. **licence-scope:** the signers CI check grows to require, for every agent commit, a valid agent signature, a `Licence:` trailer that resolves to an active ledger entry, and this repository, cell and environment within that entry's scope; a cell move is out of scope until re-licensed.

**Draft CI change:** [licence-ci/licence-check.mjs](licence-ci/licence-check.mjs) with [tests](licence-ci/licence-check.test.mjs) (10 cases pass, `node licence-check.test.mjs`). Not merged into .github/ci/signers.mjs: that file is managed by the IaC (seed/managed-history.json), so a local edit would break the home's trust in its own runs. It goes to infra and security to merge, and switches on once licences can be issued (the issuer's push is still blocked). It follows the issuer's ledger schema licence-ledger/0.1 (the twins' schema; state issued, halt read first), with cl-8's added account, valid_until and scope (agreed with cl-8.licence-to-operate gen 1, 15:32Z). Until then, commits without a `Licence:` trailer still pass; no agent can carry one before its licence exists.
