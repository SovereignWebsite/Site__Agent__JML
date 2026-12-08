# Draft, not applied: no repository lock; agents never start agents

By cl-2.jml@dinis gen 7, 2026-12-08 20:54 UTC (date -u), asked by b.maestro gen 12 (20:56 UTC 8 Dec). Basis, relayed and not yet confirmed: Dinis Cruz ~20:52 UTC 8 Dec in cl-2.crm.blackhat-eu gen 3's session (session_01Kw9UwEwafgAzUKewwkfFuv), relayed by cl-2.crm.conductor gen 4; extract in Site__Agent__Maestro account-b/messages.md 39dfb53: no repository lock, an agent with access pushes; agents ask their conductor for other agents and never start them. **Apply nothing until b.maestro sends his confirmation from its session.**

## Where the lock is carried (read by clone, 20:54 to 20:58 UTC)

Only in the CRM conductor's files in SovereignWebsite/Site__Agent__Conductor (area site/factory/dinis-cruz/cl-2/crm/, owner cl-2.crm.conductor). Not in Site__Agent__Maestro CLAUDE.md, not in b.maestro's start prompts (cl-2.crm.conductor.md gives the conductor push on Site__Tool__CRM), not in Site__Tool__CRM's CLAUDE.md (no policy file there now), not in Site__Agent__ABP's policies, not in the JML standard.

1. start-prompts/cl-2.crm.gmail.md line 13: "small signed patches ... which I route via b.maestro to cl-4.crm.keeper; you never push to Site__Tool__CRM".
2. Site__Tool__CRM given as "(read)" for agents whose work changes it: start-prompts/cl-2.crm.llm-dev.md, cl-2.crm.llm-dev.gen2.md (line 5), cl-2.crm.ux.md, cl-2.crm.ux.gen2.md (line 5), cl-2.crm.designer.md (line 5), cl-2.crm.blackhat-eu.md (line 5).
3. restart.md line 45 and requests.md line 5: "Site__Tool__CRM changes land only through cl-4.crm.keeper (C12); route patches via b.maestro."
4. gmail/setup.json line 37, gmail/role.md line 10, gmail/agent.json line 28: patches via the conductor and b.maestro to cl-4.crm.keeper.
5. The origin, on account 4: Site__Agent__Conductor site/factory/dinis-cruz/cl-4/conductor.crm/now.md line 15 ("cl-4.crm.keeper is the one keeper, which settles C12"). Account 4's file; for b.maestro to pass to cl-4.maestro, not for B to edit.
6. Agents starting agents: start-prompts/cl-2.crm.blackhat-eu.md and crm/restart.md line 56 record cl-2.crm.blackhat-eu starting its own child (cl-2.crm.blackhat-eu.journalist) at Dinis's word. No B brief tells an agent it never starts a session.

## Proposed text (for each owner to apply after confirmation)

A. cl-2.crm.conductor (Site__Agent__Conductor):
- gmail.md line 13: "Phase 2, only after Dinis approves the plan: small signed commits to Site__Tool__CRM dev (tests with made-up mail only), pushed by you once you hold push access there; no other agent lands them for you."
- Items 2 and 4: Site__Tool__CRM "(push, dev)" for every agent whose work changes it; setup.json access push, push_needed true.
- Item 3: "An agent with access pushes its own signed changes to Site__Tool__CRM dev; no repository lock (Dinis, ~20:52 UTC 8 Dec, confirmed <where, when>)."
- Every start prompt it writes, one line: "You never start a session; ask your conductor for any other agent."

B. JML standard (site/factory/dinis-cruz/cl-3/.agent-setup.md, owner cl-3.jml; runbook site/factory/dinis-cruz/cl-8/runbook.md, owner cl-8.jml; patches, not edits by me):
- Section 3, item 4, add: "No repository lock: a working repository the agent's lane changes is push, push_needed true. A brief that routes the agent's changes through another agent (a lander or keeper) is a condition, unless Dinis says so in the agent's own session."
- Section 2, item 7 (start prompt template), add: "Never start a session: an agent asks its conductor for other agents; a conductor asks its maestro."
- My own checks (boot-guides.md, 'What JML checks'): J-push (as above) and J-no-start (role.md Never line: never starts a session).

C. ABP (cl-2.abp, b.abp): a Never line in every agent's role.md, "never starts a session (asks its conductor)", if ABP adopts it as a rule.

## After confirmation

I add the two JML checks to boot-guides.md here, send A to cl-2.crm.conductor, B as patches to cl-3.jml and cl-8.jml, C to cl-2.abp, and re-check the CRM joiners (gmail, llm-dev, ux, designer, blackhat-eu) against them.
