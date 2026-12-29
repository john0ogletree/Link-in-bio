#!/data/data/com.termux/files/usr/bin/bash
# Start the mail server from Termux: bash start-mail.sh
#
# Battery saver (default): no wake lock. The server runs while the phone is
# awake and pauses when the phone sleeps. Mail on the phone works when you
# pick it up and open your mail app.
#
# Always on: bash start-mail.sh --awake
# This holds the Termux wake lock so the CPU stays on all day. It uses more
# battery. Use it only when mail from the internet must arrive all day.

set -euo pipefail

CONTAINER="mail-phone"
AWAKE=0

case "${1:-}" in
  "") ;;
  --awake) AWAKE=1 ;;
  *)
    echo "Usage: bash start-mail.sh [--awake]"
    exit 1
    ;;
esac

if ! command -v proot-distro >/dev/null 2>&1; then
  echo "Run bash setup-termux.sh first."
  exit 1
fi

if [[ "$AWAKE" -eq 1 ]]; then
  if command -v termux-wake-lock >/dev/null 2>&1; then
    termux-wake-lock || true
  fi
  trap 'if command -v termux-wake-unlock >/dev/null 2>&1; then termux-wake-unlock || true; fi' EXIT
  echo "Always-on mode. The wake lock is on, so the phone will not sleep."
  echo "This uses more battery."
else
  # Release a wake lock left over from an earlier run.
  if command -v termux-wake-unlock >/dev/null 2>&1; then
    termux-wake-unlock || true
  fi
  echo "Battery saver mode. No wake lock. The server pauses while the phone sleeps."
  echo "For mail all day, stop the server and run: bash start-mail.sh --awake"
fi

echo "Starting the mail server for john@jao.life."
echo "Keep Termux open. Press Ctrl+C to stop."
echo

proot-distro login "$CONTAINER" -- /usr/local/bin/run-mailserver.sh
