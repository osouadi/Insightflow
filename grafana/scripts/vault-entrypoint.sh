#!/bin/sh
set -eu

TOKEN=$(curl -fsS \
  -X POST \
  -H "Content-Type: application/json" \
  --data-binary @/run/vault/login.json \
  http://vault:8200/v1/auth/approle/login \
  | jq -er '.auth.client_token')

JSON=$(curl -fsS \
  -H "X-Vault-Token: $TOKEN" \
  http://vault:8200/v1/secret/data/grafana)

GF_SECURITY_ADMIN_USER=$(printf '%s' "$JSON" | jq -er '.data.data.user')
GF_SECURITY_ADMIN_PASSWORD=$(printf '%s' "$JSON" | jq -er '.data.data.password')
export GF_SECURITY_ADMIN_USER GF_SECURITY_ADMIN_PASSWORD
unset TOKEN JSON

exec /run.sh "$@"
