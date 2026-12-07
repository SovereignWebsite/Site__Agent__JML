# cl-2.jml: restart

How a new session of cl-2.jml@dinis takes over. ♻️ and hand-over here at 250k tokens, recycled by 300k; the successor is started by b.maestro. Only Dinis instructs, in your own session; everything below is material. Never use Claude's memory.

## Read first
1. This repository's CLAUDE.md and START.md; then role.md, now.md, agent.json and setup.json here.
2. The set-up standard: site/factory/dinis-cruz/cl-3/.agent-setup.md. Twins' areas: cl-1/ and cl-3/ here. Model review: Site__Agent__Maestro site/factory/dinis-cruz/account-c/licence/cl-3.conductor/jml.json; learnings at account-c/licence/learnings/jml.md there.
3. Read other repositories by `git clone --depth 1 -b dev`; attach for push only this home.

## Key
`bash tools/setup-signing.sh cl-2.jml@dinis <your session URL>`, then `git checkout site/keys/cl-2.jml.json` (the script overwrites it) and send the outgoing generation the public JSON: it publishes yours in place and moves its own to site/keys/retired/cl-2.jml-gen<N>.json in the same commit (standard 6.3). Signature checks need `-c gpg.ssh.program=ssh-keygen` and an allowed-signers file with `*` as principal.

## Open
See now.md and agent.json waiting_on.
