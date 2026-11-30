#!/bin/sh
# Fails when a file meant to be public holds something that must not be: a placeholder, a private host
# name, an address, a token, or a private repository. Usage: check-public.sh <path>...
set -u
bad=0
for pattern in \
  '<<owner:' \
  '[A-Za-z0-9-]+\.(prod|dev|canary|internal)\.kog\.tw' \
  '\b[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\b' \
  '(ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{10,}' \
  'BEGIN [A-Z ]*PRIVATE KEY' \
  'github\.com/KoG-teeworlds/(web2|kog-2\.0-server|temp_backend|edgeservice|infra-github|protocol|api-ws-rs|ws-client-rs|kog-hammer|geoip-service|ip-intel-api|profanity-service|backstage-app|discord-bot|edge-maps|parent-internal)'
do
  if grep -rEn -e "$pattern" "$@" 2>/dev/null; then
    echo "check-public: the pattern above is not allowed in public files: $pattern" >&2
    bad=1
  fi
done
exit $bad
