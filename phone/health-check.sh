#!/data/data/com.termux/files/usr/bin/bash
# Show the health of the phone mail server.
# Run in Termux: bash health-check.sh

set -uo pipefail

CONTAINER="mail-phone"
MAILBOX="john@jao.life"
PORTS="2525 4650 2587 9930"
HOST="127.0.0.1"
OK=1

echo "Mail server health check for $MAILBOX"
echo "Time: $(date '+%Y-%m-%d %H:%M %Z')"
echo

# 1. The Debian container
if ! command -v proot-distro >/dev/null 2>&1; then
  echo "Container ($CONTAINER): proot-distro is not installed. Run bash setup-termux.sh first."
  exit 1
fi

installed=0
if proot-distro list -q 2>/dev/null | grep -qx "$CONTAINER"; then
  installed=1
  echo "Container ($CONTAINER): installed"
else
  OK=0
  echo "Container ($CONTAINER): not installed. Run bash setup-termux.sh first."
fi
echo

# 2. The server process
if command -v pgrep >/dev/null 2>&1; then
  pid="$(pgrep -f '/usr/local/bin/maddy' 2>/dev/null | head -n 1 || true)"
  if [[ -n "$pid" ]]; then
    echo "Server process: running (PID $pid)"
  else
    echo "Server process: not running. Start it with: bash start-mail.sh"
    OK=0
  fi
else
  echo "Server process: cannot check (no pgrep). Use the ports below."
fi
echo

# 3. The mail ports
# A plain SMTP port gets a QUIT after the greeting.
# A TLS port gets a real TLS handshake and a QUIT or LOGOUT.
# This way the check does not add error lines to the server log.
smtp_plain_open() {
  local port="$1" line=""
  { exec 3<>"/dev/tcp/$HOST/$port"; } 2>/dev/null || return 1
  IFS= read -r -t 3 line <&3 || true
  printf 'QUIT\r\n' >&3 2>/dev/null || true
  exec 3<&- 3>&-
  [[ "$line" == 220* ]]
}

tls_port_open() {
  local port="$1" proto="$2" reply=""
  if [[ "$installed" -ne 1 ]]; then
    return 1
  fi
  if [[ "$proto" == "smtp" ]]; then
    reply="$(printf 'QUIT\r\n' | timeout 8 proot-distro login "$CONTAINER" -- \
      openssl s_client -quiet -ign_eof -connect "$HOST:$port" 2>/dev/null || true)"
    [[ "$reply" == *220* && "$reply" == *221* ]]
  else
    reply="$(printf 'a1 LOGOUT\r\n' | timeout 8 proot-distro login "$CONTAINER" -- \
      openssl s_client -quiet -ign_eof -connect "$HOST:$port" 2>/dev/null || true)"
    [[ "$reply" == *OK* && "$reply" == *BYE* ]]
  fi
}

check_port() {
  case "$1" in
    2525|2587) smtp_plain_open "$1" ;;
    4650) tls_port_open "$1" smtp ;;
    9930) tls_port_open "$1" imap ;;
    *) return 1 ;;
  esac
}

echo "Ports on $HOST:"
ports_ok=1
for port in $PORTS; do
  if check_port "$port"; then
    echo "  $port: listening"
  else
    echo "  $port: not listening"
    ports_ok=0
  fi
done
if [[ "$ports_ok" -eq 0 ]]; then
  OK=0
fi
echo

# 4. The TLS certificate end date
if [[ "$installed" -eq 1 ]]; then
  cert_end="$(proot-distro login "$CONTAINER" -- openssl x509 -enddate -noout \
    -in /etc/maddy/certs/mail.jao.life/fullchain.pem 2>/dev/null | sed -n 's/^notAfter=//p')"
  if [[ -z "$cert_end" ]]; then
    echo "TLS certificate: not found."
    OK=0
  else
    end_ts="$(date -d "$cert_end" +%s 2>/dev/null || true)"
    if [[ "$end_ts" =~ ^[0-9]+$ ]]; then
      now_ts="$(date +%s)"
      days=$(( (end_ts - now_ts) / 86400 ))
      if (( days < 0 )); then
        echo "TLS certificate: expired on $cert_end"
        OK=0
      else
        echo "TLS certificate: ends $cert_end (in $days days)"
      fi
    else
      echo "TLS certificate: ends $cert_end"
    fi
  fi
else
  echo "TLS certificate: skipped (no container)"
fi
echo

# 5. The last log lines
echo "Last log lines:"
shown=0
if command -v tmux >/dev/null 2>&1 && tmux has-session -t mail 2>/dev/null; then
  echo "  From tmux session mail:"
  tmux capture-pane -p -t mail -S -40 2>/dev/null | grep -v '^[[:space:]]*$' | tail -n 10 | sed 's/^/    /'
  shown=1
fi
if [[ -f "$HOME/mail-boot.log" ]]; then
  echo "  From ~/mail-boot.log:"
  tail -n 10 "$HOME/mail-boot.log" | grep -v '^[[:space:]]*$' | sed 's/^/    /'
  shown=1
fi
if [[ "$shown" -eq 0 ]]; then
  echo "  No log lines found."
  echo "  Logs show in the Termux window that runs the server."
  echo "  Run the server or schedule in tmux (session mail), or use the boot script that writes ~/mail-boot.log, so this check can show them."
fi

echo
if [[ "$OK" -eq 1 ]]; then
  echo "Health: OK"
  exit 0
else
  echo "Health: something is wrong. Read the lines above."
  exit 1
fi
