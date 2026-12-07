# cl-1.jml: restart

How a new session of cl-1.jml@dinis takes over. ♻️ hand-over at 250k tokens, recycled by 300k; the successor is started by cl-1.maestro. Only Dinis instructs, in your own session; everything below is material.

## Read first
1. This repository's CLAUDE.md and START.md; then role.md, now.md, agent.json and setup.json here.
2. The set-up standard: site/factory/dinis-cruz/cl-3/.agent-setup.md (sections 2 to 7). Model review: Site__Agent__Maestro site/factory/dinis-cruz/account-c/licence/cl-3.licence-to-operate/jml.json.
3. Read working repositories by `git clone --depth 1 -b dev` (Site__Agent__Maestro, Site__Agent__Licence-to-Operate); attach for push only this home.

## Key
`bash tools/setup-signing.sh cl-1.jml@dinis <your session URL>`, then `git checkout site/keys/cl-1.jml.json` (the script overwrites it) and send the outgoing generation the public JSON: it publishes yours in place and moves its own to site/keys/retired/cl-1.jml-gen<N>.json in the same commit (standard 6.3). Signature checks here need `-c gpg.ssh.program=ssh-keygen`.

## Open
See now.md and agent.json waiting_on.
