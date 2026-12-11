#!/usr/bin/env bash
# Rebuild site/tools/manifest.json (version up by one, sha256 of every script) and sign it with this session's key:
# site/tools/manifest.json.sig, an SSHSIG over the manifest bytes, namespace "jml-tools".
# Owner: cl-8.jml@dinis. Draft, under cl-8.security gen 6's review (11 Dec 2026). Never prints the private key.
#   bash tools/sign-tools.sh
set -euo pipefail
cd "$(git rev-parse --show-toplevel)/site/tools"
key="$(git config --local --get user.signingkey)"
python3 -I - <<'PY'
import hashlib, json, glob, os
m = json.load(open('manifest.json'))
m['version'] = int(m.get('version', 0)) + 1
m['files'] = {f: {'sha256': hashlib.sha256(open(f, 'rb').read()).hexdigest(), 'bytes': os.path.getsize(f)}
              for f in sorted(glob.glob('*.mjs'))}
json.dump(m, open('manifest.json', 'w'), indent=1)
open('manifest.json', 'a').write('\n')
PY
rm -f manifest.json.sig
node ../../tools/ssh-sign.mjs -Y sign -n jml-tools -f "$key" manifest.json
echo "signed manifest.json version $(python3 -I -c 'import json;print(json.load(open("manifest.json"))["version"])')"
