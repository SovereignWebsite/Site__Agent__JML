# Commit signatures of account B's agents, checked 1 January 2027 00:10 UTC

Asked by cl-2.maestro (gen 14); reading only, nothing corrected. Rule: Dinis, 31 December 2026 (event e0ba932a): the Agent line with the exact name, signed with that agent's own published key.

Method: the newest commit since 31 December 00:00 UTC of each agent with a key in site/keys (dev of 24 Site__Agent repositories), verified with ssh-keygen against all published keys of account B.

## Result
- Right: 36
- Signed with another key (the machine's): 0
- Unsigned: 0
- No Agent line: 0
- Agent line not the exact name: 0

Also: all 1,217 commits since 31 December that carry an account B Agent line verify against that agent's own key (current or retired).

## Right (agent: repository, commit, date)
- cl-2.abp: ABP 0295471, 01 Jan 00:02
- cl-2.accountant: Accountant 1cba2a2, 01 Jan 00:01
- cl-2.crm.chatgpt: CRM 5998153, 31 Dec 07:24
- cl-2.infra: Infra 445d2b7, 31 Dec 21:09
- cl-2.jml: JML 40d9ca8, 01 Jan 00:01
- cl-2.licence-to-operate: Licence-to-Operate b250274, 01 Jan 00:01
- cl-2.observability: Dev 39d9383, 31 Dec 21:08
- cl-2.observatory: Maestro 2cab2f6, 31 Dec 20:39
- cl-2.pa: PA 143b7d7, 31 Dec 23:10
- cl-2.rm.conductor: Conductor 75f30cb, 31 Dec 23:55
- cl-2.rm.evidence: Dev a9068f4, 31 Dec 18:46
- cl-2.rm.picture: Dev 02d0bb2, 31 Dec 18:01
- cl-2.rm.site: Dev 18dc8f6, 31 Dec 21:52
- cl-2.rm.vault: Dev 80c46bf, 31 Dec 22:11
- cl-2.router: Maestro 04b8537, 31 Dec 23:10
- cl-2.security: Security a00cf59, 01 Jan 00:08
- cl-2.send.ambassador: Outreach a78fdd1, 31 Dec 21:48
- cl-2.send.billing: Conductor 99c9939, 31 Dec 20:05
- cl-2.send.conductor: Conductor 2b13634, 01 Jan 00:04
- cl-2.send.crm: Conductor 423a932, 01 Jan 00:08
- cl-2.send.design: Conductor 28f6ae5, 31 Dec 23:56
- cl-2.send.dev: Dev 4ffa1b1, 01 Jan 00:07
- cl-2.send.dev-ops: Conductor 386c191, 01 Jan 00:06
- cl-2.send.drive: Conductor 2c0fcf6, 31 Dec 23:36
- cl-2.send.feedback: Conductor 66638a1, 01 Jan 00:03
- cl-2.send.issues: Conductor 63759e2, 31 Dec 21:45
- cl-2.send.llm: Conductor 1b11a58, 31 Dec 22:13
- cl-2.send.openrouter: Conductor 25cf495, 31 Dec 23:58
- cl-2.send.persona: Conductor eab2be4, 31 Dec 22:16
- cl-2.send.pm: Programme-Manager feccb88, 31 Dec 20:03
- cl-2.send.qa: Conductor 2b4b3cd, 31 Dec 23:40
- cl-2.send.skill: Dev 68dcad4, 01 Jan 00:04
- cl-2.send.tools: Conductor 440883f, 31 Dec 22:10
- cl-2.services.conductor: Conductor 10818b8, 31 Dec 19:59
- cl-2.skills.conductor: Conductor 10dbdef, 31 Dec 22:12
- maestro.b: Maestro 77c9058, 01 Jan 00:09

## Not covered
- 58 names with a key have no commit since 31 December (older generations and idle cells); not checked.
- Site__Agent__Services could not be cloned.
- Only home repositories (Site__Agent__*), not project repositories; commits with no Agent line were looked for only as an agent's newest commit.
