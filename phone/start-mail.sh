#!/data/data/com.termux/files/usr/bin/bash
# Start the mail server from Termux: bash start-mail.sh
# Keep this window open. Press Ctrl+C to stop the server.

set -euo pipefail

CONTAINER="mail-phone"

if ! command -v proot-distro >/dev/null 2>&1; then
  echo "Run bash setup-termux.sh first."
  exit 1
fi

if command -v termux-wake-lock >/dev/null 2>&1; then
  termux-wake-lock || true
fi
trap 'if command -v termux-wake-unlock >/dev/null 2>&1; then termux-wake-unlock || true; fi' EXIT

echo "Starting the mail server for john@jao.life."
echo "Keep Termux open. Press Ctrl+C to stop."
echo

proot-distro login "$CONTAINER" -- /usr/local/bin/run-mailserver.sh
