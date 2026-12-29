#!/data/data/com.termux/files/usr/bin/bash
# Start the mail server from Termux: bash start-mail.sh
#
# Battery saver (default): no wake lock. The server runs while the phone is
# awake and pauses when the phone sleeps. Mail on the phone works when you
# pick it up and open your mail app.
#
# Always on: bash start-mail.sh --awake
# This holds the Termux wake lock so the CPU stays on. It uses more battery.
# Use it only when mail from the internet must arrive all day.
#
# For a set time: bash start-mail.sh --awake --for 840
# This stops the server after 840 minutes (14 hours) and turns the wake lock off.

set -euo pipefail

CONTAINER="mail-phone"
AWAKE=0
FOR_MIN=""

usage() {
  echo "Usage: bash start-mail.sh [--awake] [--for MINUTES]"
  echo "  --awake       Hold the wake lock. Needed for mail from the internet."
  echo "  --for MINUTES Stop the server after this many minutes."
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --awake) AWAKE=1 ;;
    --for)
      [[ $# -ge 2 ]] || { usage; exit 1; }
      FOR_MIN="$2"
      shift
      ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown option: $1"; usage; exit 1 ;;
  esac
  shift
done

if [[ -n "$FOR_MIN" ]]; then
  if [[ ! "$FOR_MIN" =~ ^[0-9]+$ || "$FOR_MIN" -lt 1 ]]; then
    echo "--for needs a whole number of minutes, 1 or more."
    exit 1
  fi
fi

if ! command -v proot-distro >/dev/null 2>&1; then
  echo "Run bash setup-termux.sh first."
  exit 1
fi

LOCKED=0
release_lock() {
  if [[ "$LOCKED" -eq 1 ]] && command -v termux-wake-unlock >/dev/null 2>&1; then
    termux-wake-unlock || true
  fi
  LOCKED=0
}
trap release_lock EXIT

if [[ "$AWAKE" -eq 1 ]]; then
  if command -v termux-wake-lock >/dev/null 2>&1; then
    termux-wake-lock || true
  fi
  LOCKED=1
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

# Stop the server in the container and the container login around it.
stop_server() {
  local pid="$1" i
  if command -v pkill >/dev/null 2>&1; then
    pkill -TERM -f '/usr/local/bin/maddy' 2>/dev/null || true
  fi
  kill -TERM "$pid" 2>/dev/null || true
  for i in 1 2 3 4 5 6 7 8 9 10; do
    kill -0 "$pid" 2>/dev/null || return 0
    sleep 0.5
  done
  if command -v pkill >/dev/null 2>&1; then
    pkill -KILL -f '/usr/local/bin/maddy' 2>/dev/null || true
  fi
  kill -KILL "$pid" 2>/dev/null || true
}

echo "Starting the mail server for john@jao.life."
echo "Keep Termux open. Press Ctrl+C to stop."
echo

if [[ -n "$FOR_MIN" ]]; then
  proot-distro login "$CONTAINER" -- /usr/local/bin/run-mailserver.sh &
  server_pid=$!
  ( sleep "$((FOR_MIN * 60))"; kill -TERM "$server_pid" 2>/dev/null || true ) &
  timer_pid=$!
  trap 'kill "$timer_pid" 2>/dev/null || true; stop_server "$server_pid"; exit 130' INT TERM
  wait "$server_pid" || true
  kill "$timer_pid" 2>/dev/null || true
  echo
  echo "Server stopped after $FOR_MIN minutes."
  exit 0
fi

proot-distro login "$CONTAINER" -- /usr/local/bin/run-mailserver.sh
