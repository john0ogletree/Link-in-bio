#!/data/data/com.termux/files/usr/bin/bash
# Run this inside Termux on the phone: bash setup-termux.sh
# It makes a Debian container, then runs install-inside.sh in that container.

set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONTAINER="mail-phone"
IMAGE="debian:13"

if [[ ! -d /data/data/com.termux ]]; then
  echo "Run this script inside Termux on your Android phone."
  exit 1
fi

if [[ ! -f "$HERE/install-inside.sh" || ! -f "$HERE/maddy.conf" ]]; then
  echo "Keep this script, install-inside.sh, maddy.conf, start-mail.sh, and dns-records.md in one folder."
  exit 1
fi

echo "==> Updating Termux packages"
pkg update -y
pkg upgrade -y

if ! command -v proot-distro >/dev/null 2>&1; then
  echo "==> Installing proot-distro and tmux"
  pkg install -y proot-distro tmux
else
  echo "proot-distro is already installed."
fi

if proot-distro list -q 2>/dev/null | grep -qx "$CONTAINER"; then
  echo "==> The Debian container '$CONTAINER' already exists. Skip the download."
else
  echo "==> Making the Debian container '$CONTAINER'. This takes a few minutes."
  proot-distro install "$IMAGE" --name "$CONTAINER"
fi

echo "==> Installing the mail server inside the container"
proot-distro login "$CONTAINER" --bind "$HERE:/mnt" -- bash /mnt/install-inside.sh /mnt

echo
echo "==> Setup is done."
echo "Start the server with: bash $HERE/start-mail.sh"
