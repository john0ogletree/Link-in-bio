# Mail server for john@jao.life

This folder holds the files to run your own mail server for **john@jao.life** on a server you rent.
For the phone version that runs in Termux, see [../phone/README.md](../phone/README.md).
It uses **Docker Mailserver**, a free and well-used mail server program that runs inside Docker.

The server receives mail for `jao.life` on port 25 and gives you one mailbox: `john@jao.life`.
You read and send mail with a mail app on your phone or computer. There is no web mail page.

The files here are ready for a server. This shared workspace has no open mail port, so the server must run on a computer you rent (a **VPS**).

## Plain words

- **VPS:** a computer you rent from a hosting company. It runs all day and has its own IP address.
- **Docker:** a tool that runs a program in a sealed box called a **container**.
- **DNS:** the internet's name list. It turns a name like `mail.jao.life` into an IP address.
- **A record:** a DNS record for a name that holds an IP address.
- **MX record:** a DNS record that says which server gets mail for a domain.
- **SPF, DKIM, DMARC:** three DNS text records. They prove your mail is really from you, and they tell other servers what to do with fake mail. `dns-records.md` explains each one.
- **PTR record (reverse DNS):** a DNS record that turns your server's IP address back into the name `mail.jao.life`. You set it at the company that rents you the server. Many mail servers reject mail when this record is missing or wrong.
- **TLS certificate:** a small file that proves your server is `mail.jao.life` and keeps mail private on the way. Let's Encrypt gives it free. **Certbot** is the tool that gets it and renews it.
- **IMAP:** the way a mail app reads mail kept on the server. **SMTP:** the way a mail app sends mail.
- **Port:** a numbered door on a server. Mail uses these doors: 25 (mail from other servers), 465 and 587 (sending from your app), 993 (reading mail in your app).
- **Relay:** another mail company that sends your mail for you. You do not need one if your server can use port 25.

## What you need

- A VPS with a fixed IPv4 address, at least 2 GB of memory, and Ubuntu 24.04 LTS.
- Port 25 open for mail in and out. Many hosts block port 25 for new accounts. Ask the host before you start.
- Access to the DNS settings for `jao.life`. You can add records for `mail.jao.life` and the domain itself. Leave the records for the `jao.life` web site as they are; the site stays on GitHub Pages.
- Access to the reverse DNS (PTR) setting at your VPS host.
- Root (administrator) login on the VPS.

## Files in this folder

- `compose.yaml` — tells Docker how to run the mail server. It sets the host name `mail.jao.life` and opens the mail ports.
- `mailserver.env` — the main settings: TLS, the mailbox size limit, spam checks, and login protection.
- `setup.sh` — the first-time setup script for a new Ubuntu server. It installs Docker and Certbot, sets the firewall, gets the TLS certificate, creates `john@jao.life`, starts the server, and makes the DKIM key.
- `dns-records.md` — the DNS records to add, with check commands.
- `.gitignore` — keeps mail, logs, and keys out of git.

## Step 1: Rent a server and set the PTR record

1. Rent a VPS with Ubuntu 24.04 LTS, a fixed IPv4 address, and at least 2 GB of memory.
2. At the host's control panel, set the **PTR record** (reverse DNS) for the server's IPv4 address to `mail.jao.life`.
3. At the host's firewall, allow ports `22`, `25`, `80`, `465`, `587`, and `993` if the panel has a firewall. Remove the rule that lets port 25 out, if one exists. Port 25 must work both in and out.
4. Note the server's IPv4 address. You need it in the next step.

## Step 2: Add DNS records

Follow `dns-records.md`. Add the **A**, **MX**, **SPF**, **DMARC**, and **PTR** records first. Add the DKIM record in step 4, after the server makes the key.

Use this command to check that the A record answers with your server's IP address:

```sh
dig +short A mail.jao.life @1.1.1.1
```

Wait a few minutes if the answer is empty. Certbot fails when the A record does not answer yet.

## Step 3: Copy the files and run the setup script

From your computer, copy this folder to the server:

```sh
scp -r mail root@YOUR_SERVER_IPV4:/opt/mail
```

Then log in to the server and run the script:

```sh
ssh root@YOUR_SERVER_IPV4
cd /opt/mail
sudo bash setup.sh
```

The script does these jobs in order:

1. Installs Docker, Certbot, `ufw` (the firewall), and `dig`.
2. Checks that `mail.jao.life` points to this server.
3. Opens ports 22, 25, 80, 465, 587, and 993 in the server firewall.
   If your SSH port is not 22, edit the firewall line in `setup.sh` before you run it.
4. Gets a free TLS certificate for `mail.jao.life` from Let's Encrypt. Port 80 must be free and open during this step. No other web server should run on this VPS.
5. Adds a Certbot hook that restarts the mail server after each certificate renewal. Ubuntu's Certbot timer renews the certificate for you.
6. Asks you to type a strong password for `john@jao.life`. The password does not show on screen.
7. Creates the mailbox and the `postmaster@jao.life` alias.
8. Starts the mail server.
9. Makes the DKIM key for `jao.life` and prints the value for the DNS record.

Copy the printed DKIM value. You need it in the next step.

The script changes the server and opens ports. Read it before you run it.

## Step 4: Add the DKIM record

At your DNS provider, add a TXT record:

- Name: `mail._domainkey` (the full name is `mail._domainkey.jao.life`)
- Value: the text printed by `setup.sh`

Then check it:

```sh
dig +short TXT mail._domainkey.jao.life @1.1.1.1
```

The value starts with `v=DKIM1;`. Wait a few minutes and check again if it is empty.

## Step 5: Add the account to a mail app

Use a mail app on your phone or computer. Add an account with these settings:

| Setting | Value |
| --- | --- |
| Email address | `john@jao.life` |
| User name | `john@jao.life` |
| Password | the password you chose in `setup.sh` |
| Incoming mail | IMAP, server `mail.jao.life`, port `993`, SSL/TLS |
| Outgoing mail | SMTP, server `mail.jao.life`, port `465`, SSL/TLS |

Port `587` with STARTTLS also works for outgoing mail if your app does not have port `465`.
Use the full address `john@jao.life` as the user name for both incoming and outgoing mail.

## Step 6: Test the server

1. Send an email from the app to another address you own. Read the reply in the app.
2. Send mail from that other address to `john@jao.life`. Read it in the app.
3. Send a test to an address from [mail-tester.com](https://www.mail-tester.com). Read the score and fix any failed check.
4. Check the DNS records with the commands in `dns-records.md`.
5. Try [internet.nl/test-mail](https://internet.nl/test-mail/) for a deeper TLS and DNS test.

When mail works, change the DMARC record from `p=none` to `p=quarantine`:

```text
v=DMARC1; p=quarantine; rua=mailto:john@jao.life
```

Keep `p=none` for a week or more first if you want to watch reports. Then move to `p=quarantine`, and later to `p=reject` if all is well.

## Care and updates

- **Logs:** `cd /opt/mail && docker compose logs -f mailserver` shows the log. Press Ctrl+C to stop watching.
- **Start and stop:** use `docker compose up -d` to start and `docker compose down` to stop. Do not use `docker compose restart` or `docker compose stop`; Docker Mailserver asks for `up` or `down` to keep its state clean.
- **Update:** `cd /opt/mail && docker compose pull && docker compose up -d`. Read the Docker Mailserver release notes first. This setup pins version `18.1.0` in `compose.yaml`; change that tag to move to a new version.
- **Change the password:** `docker exec -it mailserver setup email update john@jao.life`. It asks for the new password.
- **List accounts and aliases:** `docker exec -it mailserver setup email list` and `docker exec -it mailserver setup alias list`.
- **Backup:** copy `/opt/mail/docker-data/dms/mail-data/` and `/opt/mail/docker-data/dms/config/` to safe storage on a schedule. Mail is not in git. The config folder holds the DKIM private key; keep it private.
- **Certificate:** Certbot renews the certificate on its timer and runs the hook that reloads the mail server. Check it with `sudo certbot certificates` and `systemctl list-timers | grep certbot`.
- **Port 25:** if the VPS host blocks port 25, mail cannot come in from other servers. Ask the host to open it. If they refuse, you need a different host or a relay service to send mail out.

## If something fails

- **Certbot fails:** check that `dig +short A mail.jao.life @1.1.1.1` shows your server's IP. Check that port 80 is open in the host firewall and no web server uses it. Wait a few minutes and run `sudo bash setup.sh` again.
- **Mail does not arrive from other servers:** check the MX record, check that port 25 is open at the host, and read the logs. Ask the sender for the bounce message; it says which check failed.
- **Sent mail lands in spam:** check the PTR record, the SPF record, the DKIM record, and the DMARC record. Test with mail-tester.com. New servers can take some days to build a good name.
- **The mail server stops after a short time:** it may have no account yet. Run `docker exec -it mailserver setup email list` and read the logs.
- **A DNS record does not show up:** wait five to ten minutes and check again. Some DNS providers are slower.

## Sources

The setup follows the Docker Mailserver guide and its version 18.1.0 files:

- Usage guide: <https://docker-mailserver.github.io/docker-mailserver/latest/usage/>
- TLS guide: <https://docker-mailserver.github.io/docker-mailserver/latest/config/security/ssl/>
- DKIM, DMARC and SPF guide: <https://docker-mailserver.github.io/docker-mailserver/latest/config/best-practices/dkim_dmarc_spf/>
- Accounts guide: <https://docker-mailserver.github.io/docker-mailserver/latest/config/account-management/overview/>
