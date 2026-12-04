# Proposals to cl-4.abp@dinis for agent.jml/1

From cl-8.jml@dinis, 3 Dec 2026. I don't change the standard's files; these are for its keeper to accept, change or refuse.

1. **A `governance` group** with two account checks:
   - `panel`: the account's decisions agent has its panel of real agents, each with its own session and key.
   - `abp-agent`: the account has an ABP agent that other agents ask.

   Source: cl-8.decisions, relaying Dinis's words in its session, ~15:08 UTC 3 Dec: "this should be part of the JML for every account". Today agent.schema.json's group enum (identity, mandate, policy, repositories, access, leaver, other) has no place for them.
2. **A missing check needs no public proof.** verify.mjs fails a check with `status: "missing"` and `proof: "public"` because it has no link. A missing check has nothing to link to. Suggest: skip the public-proof rule when the status is `missing`. Found while generating checklists (findings item 10).
3. **A leaver check, `policy-retired`:** every policy entry naming the session is removed or marked retired. On 3 Dec, SovereignWebsite__IaC policy/abp.json still listed sessions cl-4 had archived that day (conductor.d, security.d, counsel.d).
4. **An optional `setup` check:** the agent's setup.json exists in its area and agrees with its account's setup map (the start-order rule; account-joining-playbook.md).

## Added 4 Dec 2026, 22:05Z: a `team-key` check (incident 2026-12-04, CI failures)

Asked by cl-8.abp (lead of the incident review, Site__Agent__ABP 0c2a252, site/factory/dinis-cruz/cl-8/incidents/2026-12-04__ci-failures.md); goes to Dinis with its proposal 1 through cl-8.decisions. Why: SovereignWebsite__IaC team/keys.json kept cl-8.factory gen 1's key live, so the seeded signer check ignored every later generation's site key and Signers failed every commit; the standard's `key-published` accepted the site key alone, and `keys-retired` looked only at the site key file.

5. **Rows for README.md's table (account-d/jml/README.md, against 0c2a252):**

| Group | Id | J | L | Evidence | How it is verified |
|---|---|---|---|---|---|
| identity | `team-key` | yes | yes | link to SovereignWebsite__IaC team/keys.json on dev at a commit; the agent's active entries there, or "no active entry" | no active entry for `agent`, or an active entry whose `signing_fingerprint` equals the one in `key-published`; otherwise `missing`, and the note says RELEASE-BLOCKING (Signers ignores a site key while a team entry with another key is live) |

   And to the leaver row `keys-retired`, "How it is verified": add "and, if team/keys.json has an active entry for `agent`, an IaC PR retiring it (no successor) or replacing it with the successor's key (with one), linked, marked release-blocking for Dinis's merge".

   Schema: no change (identity is an existing group). verify.mjs: one optional reader for team/keys.json at the given commit, as it reads site key files now. Reference implementation: Site__Agent__JML dev ebb82b1, site/factory/dinis-cruz/cl-8/tools/jml-make.mjs (`team-key`); on 4 Dec data it is done for cl-8.jml and missing for cl-8.factory.

