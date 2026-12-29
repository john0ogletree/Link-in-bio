#!/data/data/com.termux/files/usr/bin/bash
# Run the mail server in always-on mode for set hours each day.
# The hours are in mail-schedule.conf next to this script.
# Start it from Termux: bash schedule-mail.sh
# Keep this window open, or run it in tmux. Press Ctrl+C to stop.

set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONF="$HERE/mail-schedule.conf"

if [[ "${1:-}" == "--config" ]]; then
  [[ $# -ge 2 ]] || { echo "--config needs a file path."; exit 1; }
  CONF="$2"
elif [[ $# -gt 0 ]]; then
  echo "Usage: bash schedule-mail.sh [--config FILE]"
  exit 1
fi

if [[ ! -f "$CONF" ]]; then
  echo "No schedule file at $CONF."
  exit 1
fi

START_HM=""
END_HM=""
while IFS= read -r line || [[ -n "$line" ]]; do
  line="${line%%#*}"
  line="${line//[[:space:]]/}"
  [[ -z "$line" ]] && continue
  key="${line%%=*}"
  value="${line#*=}"
  case "$key" in
    START) START_HM="$value" ;;
    END) END_HM="$value" ;;
    *) echo "Unknown setting in $CONF: $key"; exit 1 ;;
  esac
done < "$CONF"

to_sec() {
  local t="$1"
  if [[ ! "$t" =~ ^([01][0-9]|2[0-3]):([0-5][0-9])$ ]]; then
    return 1
  fi
  echo $(( 10#${BASH_REMATCH[1]} * 3600 + 10#${BASH_REMATCH[2]} * 60 ))
}

START_SEC="$(to_sec "$START_HM")" || {
  echo "START in $CONF must be a time like 08:00."
  exit 1
}
END_SEC="$(to_sec "$END_HM")" || {
  echo "END in $CONF must be a time like 22:00."
  exit 1
}
if [[ "$START_SEC" -eq "$END_SEC" ]]; then
  echo "START and END in $CONF must be different times."
  exit 1
fi

echo "Mail schedule: $START_HM to $END_HM each day."
echo "Keep this window open, or run it in tmux. Press Ctrl+C to stop."

while true; do
  now=$(( 10#$(date +%H) * 3600 + 10#$(date +%M) * 60 + 10#$(date +%S) ))

  in_window=0
  if [[ "$START_SEC" -lt "$END_SEC" ]]; then
    if (( now >= START_SEC && now < END_SEC )); then in_window=1; fi
  else
    # The window crosses midnight, for example 22:00 to 06:00.
    if (( now >= START_SEC || now < END_SEC )); then in_window=1; fi
  fi

  if [[ "$in_window" -eq 1 ]]; then
    if (( now < END_SEC )); then
      left=$(( END_SEC - now ))
    else
      left=$(( 86400 - now + END_SEC ))
    fi
    mins=$(( (left + 59) / 60 ))
    (( mins < 1 )) && mins=1
    if (( mins < 60 )); then
      left_text="about $mins min left"
    else
      left_text="about $(( (mins + 59) / 60 )) hour(s) left"
    fi
    echo
    echo "$(date '+%H:%M') Server on until $END_HM ($left_text)."
    bash "$HERE/start-mail.sh" --awake --for "$mins"
    echo "$(date '+%H:%M') Window over. Waiting for $START_HM."
  else
    if (( now < START_SEC )); then
      wait_s=$(( START_SEC - now ))
    else
      wait_s=$(( 86400 - now + START_SEC ))
    fi
    echo
    echo "$(date '+%H:%M') Server off. Next start at $START_HM (in $(( wait_s / 3600 ))h $(( (wait_s % 3600) / 60 ))m)."
    sleep "$wait_s"
  fi
done
