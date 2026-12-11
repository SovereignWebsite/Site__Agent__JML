# <agent>@<owner>: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

The "## Key" and "## Recycle" sections are the fixed rules: the licence hashes only them from this file (check-joiner --hash), so keep open items and hand-overs out of them.

## Open now (keep this block current)
- <what is open, on whom, with links; updated in the same commit as the change>

## After every compaction
The home's SessionStart "compact" hook (.claude/settings.json, tools/after-compact.sh) prints this list; if it did not fire, do it by hand:
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md<, and the account's checks file if a reviewer>.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time from date -u, tokens before and after).
5. Never use Claude's memory tools; your state lives in your repositories.

## Recycle
- No new generation of this agent before 600k context_usage (maestros 700k), successor running before the autocompact threshold. Hand-over below written by then.
- <Delete what does not apply:> Licence issuer or reviewer: run on the lighter model Dinis named and compact instead of recycling; a next generation, if one is needed for another reason, starts on that model. / A session Dinis works in: let compaction happen instead of recycling.
- The successor is started by <parent agent>, with generation N+1 in its title and in the running list.

## Key
For a successor; order matters.
1. The successor makes its key: `bash tools/setup-signing.sh <agent>@<owner> <its session URL>`, then `git checkout site/keys/<name>.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place at `site/keys/<name>.json` and moves its own, unchanged but for `status: retired` and a `retired` note, to `site/keys/retired/<name>-gen<N>.json`, in one commit. Nothing either generation signed lands between.
3. A generation never replaces its own key in place. If the outgoing session has gone, <parent agent> arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, the parent has it marked retired there first; hold the key commit until it lands.

## Licence
- A successor carries the JML review forward only if the reviewed files are unchanged apart from name, session, key, generation and dates; the new key is still checked (signature, leaver key). Twins are not carried.
- Licence questions to <account>.maestro. Once licensed: publish it in this area, link it in setup.json `licence`, `Licence:` trailer on every commit.

## Hand-over: gen <N> to gen <N+1> (<YYYY-MM-DDTHH:MMZ from date -u>, at <used_tokens> tokens, <cost_usd> USD)
- Done: <commits, with ids>.
- Open, mine: <items>.
- Open, others': <item (owner)>.
- Lessons: <what the next generation should do differently>.
