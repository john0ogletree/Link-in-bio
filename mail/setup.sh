#!/usr/bin/env bash
# First-time setup for john@jao.life with Docker Mailserver.
# Run this on a new Ubuntu server as root: sudo bash setup.sh
# Read README.md first. Add the A record for mail.jao.life before you run this.

set -euo pipefail

DOMAIN="jao.life"
MAIL_HOST="mail.jao.life"
MAILBOX="john@jao.life"
IMAGE="ghcr.io/docker-mailserver/docker-mailserver:18.1.0"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONFIG="$HERE/docker-data/dms/config"

if [[ ${EUID:-$(id -u)} -ne 0 ]]; then
  echo "Run this script as root: sudo bash setup.sh"
  exit 1
fi

echo "==> Installing Docker, Certbot, and tools"
export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y ca-certificates curl dnsutils certbot ufw
if ! command -v docker >/dev/null 2>&1; then
  curl -fsSL https://get.docker.com | sh
fi
if ! docker compose version >/dev/null 2>&1; then
  echo "Docker Compose is missing. Install the docker-compose-plugin package and run this script again."
  exit 1
fi

echo "==> Checking the A record for $MAIL_HOST"
want="$(curl -fsS https://api.ipify.org 2>/dev/null || true)"
have="$(dig +short A "$MAIL_HOST" @1.1.1.1 | tail -n 1 || true)"
if [[ -z "$have" ]]; then
  echo "No A record for $MAIL_HOST yet."
  echo "Add an A record: $MAIL_HOST -> this server's IPv4 address, wait a few minutes, then run this script again."
  exit 1
fi
if [[ -n "$want" && "$have" != "$want" ]]; then
  echo "Warning: $MAIL_HOST points to $have, but this server's public address looks like $want."
  echo "Fix the A record first, or stop with Ctrl+C."
  read -r -p "Press Enter to continue anyway. " _
fi

echo "==> Setting up the firewall"
# This allows SSH on the default port 22. If your SSH port is not 22, edit this line first.
ufw allow OpenSSH >/dev/null 2>&1 || ufw allow 22/tcp >/dev/null
for port in 25 80 465 587 993; do
  ufw allow "$port"/tcp >/dev/null
done
ufw --force enable >/dev/null

echo "==> Making data folders"
mkdir -p \
  "$CONFIG" \
  "$HERE/docker-data/dms/mail-data" \
  "$HERE/docker-data/dms/mail-state" \
  "$HERE/docker-data/dms/mail-logs"

echo "==> Getting a TLS certificate for $MAIL_HOST"
if [[ ! -f "/etc/letsencrypt/live/$MAIL_HOST/fullchain.pem" ]]; then
  certbot certonly --standalone --non-interactive --agree-tos --email "$MAILBOX" -d "$MAIL_HOST"
else
  echo "Certificate already exists. Skip Certbot."
fi

# Certbot renews the certificate on a timer. This hook tells the mail server
# to use the new certificate.
install -d /etc/letsencrypt/renewal-hooks/deploy
cat > /etc/letsencrypt/renewal-hooks/deploy/reload-mailserver.sh <<HOOK
#!/bin/sh
# Reload Docker Mailserver after Certbot renews a certificate.
docker compose -f "$HERE/compose.yaml" up -d --force-recreate
HOOK
chmod +x /etc/letsencrypt/renewal-hooks/deploy/reload-mailserver.sh

echo "==> Creating the mailbox $MAILBOX"
if docker run --rm -v "$CONFIG:/tmp/docker-mailserver" "$IMAGE" setup email list 2>/dev/null | grep -qF "$MAILBOX"; then
  echo "Mailbox already exists. Skip."
else
  echo "Choose a strong password for $MAILBOX. It will not show on screen."
  docker run --rm -it -v "$CONFIG:/tmp/docker-mailserver" "$IMAGE" setup email add "$MAILBOX"
fi

echo "==> Adding the postmaster aliases"
for alias in "postmaster@$DOMAIN" "postmaster@$MAIL_HOST"; do
  if docker run --rm -v "$CONFIG:/tmp/docker-mailserver" "$IMAGE" setup alias list 2>/dev/null | grep -qF "$alias"; then
    echo "Alias $alias already exists. Skip."
  else
    docker run --rm -v "$CONFIG:/tmp/docker-mailserver" "$IMAGE" setup alias add "$alias" "$MAILBOX" \
      || echo "Could not add alias $alias. Add it later with: docker exec mailserver setup alias add $alias $MAILBOX"
  fi
done

health() {
  local i status
  for i in $(seq 1 40); do
    status="$(docker inspect -f '{{.State.Health.Status}}' mailserver 2>/dev/null || true)"
    if [[ "$status" == "healthy" ]]; then
      echo "Mailserver is healthy."
      return 0
    fi
    sleep 3
  done
  echo "Mailserver did not become healthy. Showing the last 40 log lines:"
  docker compose logs --tail 40 mailserver || true
  return 1
}

echo "==> Starting Docker Mailserver"
docker compose up -d --force-recreate
health

echo "==> Making the DKIM key for $DOMAIN"
docker exec mailserver setup config dkim domain "$DOMAIN"
docker compose up -d --force-recreate
health

DKIM_TXT="$CONFIG/rspamd/dkim/$DOMAIN-mail.public.txt"
echo
echo "==> Add this DNS record at your DNS provider:"
echo "Type:  TXT"
echo "Name:  mail._domainkey"
echo "Value:"
if [[ -f "$DKIM_TXT" ]]; then
  cat "$DKIM_TXT"
  echo
else
  echo "(No file at $DKIM_TXT. Check: docker exec mailserver ls /tmp/docker-mailserver/rspamd/dkim/)"
fi

cat <<EOF

==> Server setup is done.

Next steps:
1. Add the DKIM TXT record above at your DNS provider.
2. Make sure your DNS has these records:
   A     mail.jao.life        -> this server's IPv4 address
   MX    jao.life             -> mail.jao.life (priority 10)
   TXT   jao.life             -> v=spf1 mx -all
   TXT   _dmarc.jao.life      -> v=DMARC1; p=none; rua=mailto:john@jao.life
   PTR   this server's IP     -> mail.jao.life (set at your server provider)
3. Open ports 25, 465, 587, and 993 in your server provider's firewall, if it has one.
4. In your mail app, add the account john@jao.life:
   Incoming mail (IMAP): mail.jao.life, port 993, SSL/TLS
   Outgoing mail (SMTP): mail.jao.life, port 465, SSL/TLS
   User name: john@jao.life
   Password: the password you chose just now
5. Send a test message to an address you own, then reply to it.
   Send another test to a mail-tester.com address and read the score.

See dns-records.md and README.md for more help.
EOF
