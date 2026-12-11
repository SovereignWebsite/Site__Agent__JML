# Three-repository sweep of cl-8 agents (cl-8.jml gen 4, 2026-12-11T10:59Z)

Rule (Dinis Cruz, 10 Dec 2026 ~15:30Z, in cl-8.jml's session): every agent names three repositories: its agent-type repository, its cell repository and its project or delivery repository. Source: each agent's setup.json in its home, read by clone; built by site/tools/build-cards.mjs (data: site/cards/cl-8.json, page: https://jml.agents.sovereignweb.site/cards/).

Summary over 27 agents: agent repo: 26 named, 1 none (with a reason), 0 missing; cell repo: 14 named, 9 none (with a reason), 4 missing; delivery repo: 16 named, 9 none (with a reason), 2 missing.

| Agent | Gen | Agent repo | Cell repo | Delivery repo | Stated as |
|---|---|---|---|---|---|
| cl-8.maestro@dinis | 15 | named: SovereignWebsite/Site__Agent__Maestro (area site/factory/dinis-cruz/cl | missing | named: SovereignWebsite/Site__Agent__Conductor (read; conductors' homes); Sov | aliases: home, work |
| cl-8.jml-4@dinis | 4 | named: SovereignWebsite/Site__Agent__JML (push, dev; area site/factory/dinis- | none: none: an account-wide reviewer and the keeper of the agent-card schema | none: none: its deliverables (reviews, cards, tools) live in its own reposit | agent/cell/delivery |
| cl-8.licence-to-operate@dinis | 1 | named: SovereignWebsite/Site__Agent__Licence-to-Operate | missing | missing | home only |
| cl-8.accountant@dinis | 3 | named: SovereignWebsite/Site__Agent__Accountant | none: none: an account-wide reviewer in cl-8's Licence to Operate round, not | none: none: it delivers signed reviews in its own area, nothing is built or  | agent/cell/delivery |
| cl-8.security@dinis | 6 | named: SovereignWebsite/Site__Agent__Security (push; area site/factory/dinis- | none: none (role agent, no cell) | none: none (reviews go in reviews/ here; sent to cl-8.licence-to-operate) | agent/cell/delivery |
| cl-8.decisions@dinis | 12 | named: SovereignWebsite/Site__Agent__Decisions | none: empty list | none: empty list | agent/cell/delivery |
| cl-8.factory@dinis | 7 | named: SovereignWebsite/Site__Agent__Factory (home; area site/factory/dinis-c | none:  (no infra cell repository for cl-8 yet; listed in the survey) | named: SovereignWebsite/SovereignWebsite__IaC; SovereignWebsite/Site__Platfor | aliases: agent_type, cell, project |
| cl-8.conductor.account@dinis | 9 | named: SovereignWebsite/Site__Agent__Conductor (push, dev; area site/factory/ | none: none: the account cell has no repository of its own; its records live  | none: none: I deliver no product; my agents' delivery repositories are their | agent/cell/delivery |
| cl-8.crm.conductor@dinis | 8 | named: SovereignWebsite/Site__Agent__Conductor (push) | named: SovereignWebsite/AgileCell__Tool__CRM (read by clone; cl-4's record) | named: SovereignWebsite/Site__Tool__CRM (read by clone; lands via cl-8.crm.ke | aliases: agent_type, cell, project |
| cl-8.services.conductor@dinis | 5 | named: SovereignWebsite/Site__Agent__Conductor | missing | named: SovereignWeb-Site/Site__Factory | aliases: agent_type, where_i_work |
| cl-8.send.conductor@dinis | 5 | named: SovereignWebsite/Site__Agent__Conductor (push, this area) | none: none yet: the cell space is cell/ in this area; a Send cell repository | named: SGit-AI/SGit-AI__Website__Send (read by clone); SGit-AI/SGit-AI__Websi | aliases: agent_type, cell, project |
| cl-8.padel.conductor@dinis | 11 | named: SovereignWebsite/Site__Agent__Conductor | none: missing (no cl-8 padel cell repository; AgileCell__Video__Padel-Plays  | named: SovereignWebsite/Site__Sport__Padel and the coach sites (read only) | agent/cell/delivery |
| cl-8.conductor.observability@dinis (cl-8.observability.conductor) | 8 | named: SovereignWebsite/Site__Agent__Conductor (push, dev; area site/factory/ | named: SovereignWebsite/Site__Agent__Observability (my workers' home; I read  | none: none: the cell delivers sweeps, maps and reports in its own repository | agent/cell/delivery |
| cl-8.soundcloud@dinis | 2 | none: none: no agent-type home (Dinis, 10 Dec ~15:30Z, in cl-8.jml's session | none: none: no cell recorded | named: SovereignWebsite/Site__Platform__SoundCloud (doubles as home) | agent/cell/delivery |
| cl-8.elevenlabs@dinis | 1 | named: SovereignWebsite/Site__Platform__ElevenLabs | missing | missing | home only |
| cl-8.crm.blackhat-eu@dinis | 1 | named: SovereignWebsite/Site__Agent__CRM (home; push) | named: AgileCell__Event__BlackHat-EU-2026 (read by clone; led from another ac | named: SovereignWeb-Site/Site__Delivery__F-0021__Black-Hat-Presentation (per  | aliases: agent_type, cell, project |
| cl-8.crm.llm-dev@dinis | 3 | named: SovereignWebsite/Site__Agent__LLM | named: SovereignWebsite/Site__Agent__Conductor | named: SovereignWebsite/Site__Tool__CRM | aliases: agent_type, cell, project |
| cl-8.crm.ontologist@dinis | 1 | named: SovereignWebsite/Site__Agent__Ontologist (home; attached, push to dev) | named: SovereignWebsite/AgileCell__Tool__CRM (read by clone; not attached, no | named: SovereignWebsite/Site__Tool__CRM (record shapes; read by clone; not at | aliases: agent_type, cell, project |
| cl-8.crm.researcher@dinis | 1 | named: SovereignWebsite/Site__Agent__Researcher | named: AgileCell__Event__BlackHat-EU-2026 | none: vault lw6wfak9 | aliases: agent_type, cell, project |
| cl-8.crm.librarian@dinis | 1 | named: SovereignWebsite/Site__Agent__Librarian | named: SovereignWebsite/AgileCell__Event__BlackHat-EU-2026 | none: vault lw6wfak9 | aliases: agent_type, cell, project |
| cl-8.crm.outreach@dinis | 1 | named: SovereignWebsite/Site__Agent__Outreach | named: SovereignWebsite/AgileCell__Event__BlackHat-EU-2026 | named: {"vault":"lw6wfak9","access":"read only (Site__Agent__Conductor bc35ec | aliases: agent_type, cell, project |
| cl-8.crm.designer@dinis | 1 | named: SovereignWebsite/Site__Agent__Design | named: SovereignWebsite/AgileCell__Event__BlackHat-EU-2026 | none: vault lw6wfak9 | aliases: agent_type, cell, project |
| cl-8.crm.ux@dinis | 2 | named: SovereignWebsite/Site__Agent__UX | named: SovereignWebsite/AgileCell__Tool__CRM | named: SovereignWebsite/Site__Tool__CRM | aliases: agent_type, cell, project |
| cl-8.crm.ios@dinis | 1 | named: SovereignWebsite/Site__Agent__Dev-iOS | named: SovereignWebsite/AgileCell__Tool__CRM (led from account cl-4; my membe | named: voicedebrief/VoiceDebrief__App__iOS (Apps/CRM, work/crm) | aliases: agent_type, cell, project |
| cl-8.crm.security@dinis | 1 | named: SovereignWebsite/Site__Agent__Security | named: SovereignWebsite/AgileCell__Tool__CRM | named: SovereignWebsite/Site__Tool__CRM | aliases: agent_type, cell, project |
| cl-8.crm.qa@dinis | 1 | named: SovereignWebsite/Site__Agent__QA | named: SovereignWebsite/AgileCell__Tool__CRM | named: SovereignWebsite/Site__Tool__CRM | aliases: agent_type, cell, project |
| cl-8.crm.cell@dinis | 1 | named: SovereignWebsite/Site__Agent__Agile-Cells (home; session source, push  | named: SovereignWebsite/AgileCell__Tool__CRM (read by clone; not attached, no | named: SovereignWebsite/Site__Tool__CRM (not read yet: my work is the cell's  | aliases: agent_type, cell, project |

## Findings

1. Every agent names its agent-type repository except cl-8.soundcloud gen 2, which says it has none: its home Site__Platform__SoundCloud is its delivery repository (JML J5, open with infra and the conductor).
2. The names vary: agent/cell/delivery, agent_type/cell/project, home/work, agent_type/where_i_work. The card schema agent.card/0.1 asks for repositories {agent, cell, delivery}; the sweep reads the others as aliases. Proposed: one key set in agent.setup/1.
3. Missing (not stated at all): cell for cl-8.maestro, cl-8.licence-to-operate, cl-8.services.conductor and cl-8.elevenlabs; delivery for cl-8.licence-to-operate and cl-8.elevenlabs. cl-8.jml (this agent) was missing both until this commit.
4. Only the CRM cell has a cell repository in use (AgileCell__Tool__CRM, AgileCell__Event__BlackHat-EU-2026 forming, and the cell agent's Site__Agent__Agile-Cells area). Reviewers and account-wide agents state 'none' for cell, with a reason.
5. No licence is issued yet in the ledger, so no card shows an issued licence; the JML review result is shown beside it.
