#!/usr/bin/env bash
# Wiki-sample Vercel env setup.
#
# Reads the Google + encryption creds already set up in qorpera-app's .env
# and pushes them to this project's Vercel env (Production + Preview).
# Prompts for confirmation before pushing. Requires `vercel` CLI to be
# logged in and the current directory to be linked to the website project.

set -euo pipefail

SRC_ENV="${QORPERA_APP_ENV:-$HOME/projects/qorpera-app/.env}"
TARGETS="production preview"

if [[ ! -f "$SRC_ENV" ]]; then
  echo "❌ Source env not found: $SRC_ENV" >&2
  echo "   Set QORPERA_APP_ENV=/path/to/.env to override." >&2
  exit 1
fi

if ! command -v vercel >/dev/null 2>&1; then
  echo "❌ vercel CLI not found. Install with: npm i -g vercel" >&2
  exit 1
fi

# Read specific keys from source env. Strip surrounding quotes if present.
read_env() {
  local key="$1"
  local line
  line=$(grep -E "^${key}=" "$SRC_ENV" | head -1 || true)
  if [[ -z "$line" ]]; then
    echo ""
    return
  fi
  # Strip "KEY=" prefix, then strip matching surrounding quotes.
  local val="${line#*=}"
  val="${val%\"}"
  val="${val#\"}"
  val="${val%\'}"
  val="${val#\'}"
  echo "$val"
}

GOOGLE_CLIENT_ID_VAL=$(read_env GOOGLE_CLIENT_ID)
GOOGLE_CLIENT_SECRET_VAL=$(read_env GOOGLE_CLIENT_SECRET)
ENCRYPTION_KEY_VAL=$(read_env ENCRYPTION_KEY)

# Derive APP_SECRET — either reuse ENCRYPTION_KEY or generate fresh.
APP_SECRET_VAL="${ENCRYPTION_KEY_VAL}"

# The redirect URI MUST point at the website's callback, not qorpera-app's.
GOOGLE_REDIRECT_URI_VAL="${GOOGLE_REDIRECT_URI_OVERRIDE:-https://qorpera.com/api/wiki-sample/callback}"

# Sanity check
missing=()
[[ -z "$GOOGLE_CLIENT_ID_VAL" ]]     && missing+=("GOOGLE_CLIENT_ID")
[[ -z "$GOOGLE_CLIENT_SECRET_VAL" ]] && missing+=("GOOGLE_CLIENT_SECRET")
[[ -z "$ENCRYPTION_KEY_VAL" ]]       && missing+=("ENCRYPTION_KEY")
if (( ${#missing[@]} > 0 )); then
  echo "❌ Missing keys in $SRC_ENV: ${missing[*]}" >&2
  exit 1
fi

mask() {
  local v="$1"
  if (( ${#v} < 12 )); then echo "***"
  else echo "${v:0:6}…${v: -4}"
  fi
}

cat <<SUMMARY
────────────────────────────────────────────────────────
Source : $SRC_ENV
Target : Vercel env (${TARGETS// /, })

Will set these on the current Vercel project:

  GOOGLE_CLIENT_ID      = $(mask "$GOOGLE_CLIENT_ID_VAL")
  GOOGLE_CLIENT_SECRET  = $(mask "$GOOGLE_CLIENT_SECRET_VAL")
  GOOGLE_REDIRECT_URI   = $GOOGLE_REDIRECT_URI_VAL
  ENCRYPTION_KEY        = $(mask "$ENCRYPTION_KEY_VAL")
  APP_SECRET            = $(mask "$APP_SECRET_VAL")   (same as ENCRYPTION_KEY)

Override GOOGLE_REDIRECT_URI by setting GOOGLE_REDIRECT_URI_OVERRIDE.
────────────────────────────────────────────────────────
SUMMARY

read -p "Continue? [y/N] " -r confirm
if [[ ! "$confirm" =~ ^[Yy]$ ]]; then
  echo "Aborted."
  exit 0
fi

push_env() {
  local name="$1"
  local value="$2"
  for env in $TARGETS; do
    # Remove any existing value silently (ignore "not found" failures)
    vercel env rm "$name" "$env" --yes >/dev/null 2>&1 || true
    # Add the new value; pipe via stdin
    printf '%s' "$value" | vercel env add "$name" "$env" >/dev/null 2>&1
    echo "  ✓ $name → $env"
  done
}

echo ""
echo "Pushing to Vercel…"
push_env GOOGLE_CLIENT_ID     "$GOOGLE_CLIENT_ID_VAL"
push_env GOOGLE_CLIENT_SECRET "$GOOGLE_CLIENT_SECRET_VAL"
push_env GOOGLE_REDIRECT_URI  "$GOOGLE_REDIRECT_URI_VAL"
push_env ENCRYPTION_KEY       "$ENCRYPTION_KEY_VAL"
push_env APP_SECRET           "$APP_SECRET_VAL"

cat <<'DONE'

✓ Env vars set. Redeploy to pick them up:
    vercel --prod --force --yes

Remaining manual steps:

1. Add the redirect URI to your existing Google Cloud OAuth client:
   → https://console.cloud.google.com/apis/credentials
   Click on the OAuth 2.0 Client ID that matches the GOOGLE_CLIENT_ID
   you just pushed. Under "Authorised redirect URIs" click "Add URI"
   and paste:
        https://qorpera.com/api/wiki-sample/callback
   Save.

2. (Optional) Microsoft OAuth — register a new App at
   https://entra.microsoft.com → "App registrations" → "New registration"
     • Supported account types: "Accounts in any organizational directory
       and personal Microsoft accounts"
     • Redirect URI (Web):  https://qorpera.com/api/wiki-sample/callback
     • Add API permissions (delegated, Microsoft Graph):
         Mail.Read, Files.Read, Calendars.Read, User.Read, offline_access
     • Create a client secret under "Certificates & secrets"
   Then re-run this script with the MS_* values, or add them manually.
DONE
