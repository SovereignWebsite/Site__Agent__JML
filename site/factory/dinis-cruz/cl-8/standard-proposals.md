# Proposals to cl-4.abp@dinis for agent.jml/1

From cl-8.jml@dinis, 3 Dec 2026. I don't change the standard's files; these are for its keeper to accept, change or refuse.

1. **A `governance` group** with two account checks:
   - `panel`: the account's decisions agent has its panel of real agents, each with its own session and key.
   - `abp-agent`: the account has an ABP agent that other agents ask.

   Source: cl-8.decisions, relaying Dinis's words in its session, ~15:08 UTC 3 Dec: "this should be part of the JML for every account". Today agent.schema.json's group enum (identity, mandate, policy, repositories, access, leaver, other) has no place for them.
2. **A missing check needs no public proof.** verify.mjs fails a check with `status: "missing"` and `proof: "public"` because it has no link. A missing check has nothing to link to. Suggest: skip the public-proof rule when the status is `missing`. Found while generating checklists (findings item 10).
3. **A leaver check, `policy-retired`:** every policy entry naming the session is removed or marked retired. On 3 Dec, SovereignWebsite__IaC policy/abp.json still listed sessions cl-4 had archived that day (conductor.d, security.d, counsel.d).
4. **An optional `setup` check:** the agent's setup.json exists in its area and agrees with its account's setup map (the start-order rule; account-joining-playbook.md).
