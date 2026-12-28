#!/bin/bash
# Runs inside the Debian container on the phone.
# setup-termux.sh starts it for you:
#   proot-distro login mail-phone --bind "<phone folder>:/mnt" -- bash /mnt/install-inside.sh

set -euo pipefail

MADDY_VERSION="0.9.8"
MAILBOX="john@jao.life"
HERE="${1:-/mnt}"

if [[ ! -f "$HERE/maddy.conf" ]]; then
  echo "maddy.conf was not found in $HERE. Run this script through setup-termux.sh."
  exit 1
fi

echo "==> Installing tools in the Debian container"
export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y ca-certificates curl openssl zstd tar nano

arch="$(uname -m)"
case "$arch" in
  aarch64)
    maddy_arch="aarch64"
    maddy_sha="e0819ef7d2b3d7ee7703a6c3d493f34c89cb613cfdaca5820df868d0842359f1"
    ;;
  x86_64)
    maddy_arch="x86_64"
    maddy_sha="71774e8cf8cd205cb6887c2cfb82933aaf4ab9201da4db62c58f530df179e28c"
    ;;
  *)
    echo "This phone CPU ($arch) is not supported. It needs arm64 (aarch64) or x86_64."
    exit 1
    ;;
esac

echo "==> Installing maddy $MADDY_VERSION ($maddy_arch)"
tmp="$(mktemp -d)"
url="https://github.com/foxcpp/maddy/releases/download/v${MADDY_VERSION}/maddy-${MADDY_VERSION}-${maddy_arch}-linux-musl.tar.zst"
curl -fsSL "$url" -o "$tmp/maddy.tar.zst"
echo "$maddy_sha  $tmp/maddy.tar.zst" | sha256sum -c -
tar --zstd -xf "$tmp/maddy.tar.zst" -C "$tmp"
install -m 755 "$tmp/maddy-${MADDY_VERSION}-${maddy_arch}-linux-musl/maddy" /usr/local/bin/maddy
rm -rf "$tmp"
maddy version

echo "==> Making folders, settings, and the certificate"
install -d /etc/maddy/certs/mail.jao.life /var/lib/maddy /run/maddy
if [[ -f /etc/maddy/maddy.conf ]]; then
  echo "Keeping the existing /etc/maddy/maddy.conf."
else
  install -m 644 "$HERE/maddy.conf" /etc/maddy/maddy.conf
fi
[[ -f /etc/maddy/aliases ]] || : > /etc/maddy/aliases

if [[ ! -f /etc/maddy/certs/mail.jao.life/fullchain.pem ]]; then
  openssl req -x509 -newkey rsa:2048 -nodes -days 825 \
    -keyout /etc/maddy/certs/mail.jao.life/privkey.pem \
    -out /etc/maddy/certs/mail.jao.life/fullchain.pem \
    -subj "/CN=mail.jao.life" \
    -addext "subjectAltName=DNS:mail.jao.life,DNS:localhost,IP:127.0.0.1" 2>/dev/null
  chmod 600 /etc/maddy/certs/mail.jao.life/privkey.pem
else
  echo "Certificate already exists. Keep it."
fi

cat > /usr/local/bin/run-mailserver.sh <<'RUNNER'
#!/bin/bash
cd /var/lib/maddy || exit 1
exec /usr/local/bin/maddy --config /etc/maddy/maddy.conf run
RUNNER
chmod 755 /usr/local/bin/run-mailserver.sh

echo "==> Checking the settings"
cd /var/lib/maddy
maddy --config /etc/maddy/maddy.conf verify-config

if maddy --config /etc/maddy/maddy.conf creds list 2>/dev/null | grep -qF "$MAILBOX"; then
  echo "The user $MAILBOX already exists. Skip the password step."
else
  echo
  echo "Choose a strong password for $MAILBOX."
  echo "It will not show on screen. Press Enter after you type it."
  maddy --config /etc/maddy/maddy.conf creds create "$MAILBOX"
fi

if maddy --config /etc/maddy/maddy.conf imap-acct list 2>/dev/null | grep -qF "$MAILBOX"; then
  echo "The mailbox folder for $MAILBOX already exists. Skip."
else
  maddy --config /etc/maddy/maddy.conf imap-acct create "$MAILBOX"
fi

echo
echo "==> Mail server install is done."
echo
echo "Mail app settings for the same phone:"
echo "  Email address:   $MAILBOX"
echo "  User name:       $MAILBOX"
echo "  Password:        the password you chose just now"
echo "  Incoming (IMAP): 127.0.0.1  port 9930  TLS/SSL"
echo "  Outgoing (SMTP): 127.0.0.1  port 4650  TLS/SSL"
echo
echo "On another device on the same Wi-Fi, use the phone's Wi-Fi IP address"
echo "in place of 127.0.0.1. Keep the same ports."
echo
echo "The certificate is self-signed. Your mail app will warn about it."
echo "Accept it once in the app. K-9 Mail and Thunderbird for Android can do this."
echo
echo "DKIM record for direct sending (optional; a relay signs mail for you):"
echo "  Type:  TXT"
echo "  Name:  default._domainkey"
echo "  Value:"
cat /var/lib/maddy/dkim_keys/jao.life_default.dns 2>/dev/null || echo "  (not made yet; start the server once, then read /var/lib/maddy/dkim_keys/jao.life_default.dns)"
echo
echo "Next: go back to Termux and run: bash start-mail.sh"
