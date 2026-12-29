# Mail server on your phone with Termux

This folder runs your own mail server for **john@jao.life** on an Android phone, with no rented server.
It uses **Maddy**, a free mail server program. Maddy runs in a small Debian Linux setup inside Termux, made by `proot-distro`.
You start it from Termux. A mail app on the phone reads mail from it and sends mail through it.

## Read this first

A phone is not a normal place to run a mail server. These limits are real:

| What you want | Will it work? |
| --- | --- |
| Read and send mail on the phone itself, or between devices on your home Wi-Fi | Yes. Use a mail app with server `127.0.0.1` on the same phone, or the phone's Wi-Fi address on other devices. |
| Send mail to people on Gmail and other services | It can work, but mobile data almost always blocks port 25. Home internet often blocks it too. Mail sent from a home address that has no reverse DNS often lands in spam. For reliable sending, use a **relay**: an email company that sends the mail for you with a login. Step 5 shows how. |
| Receive mail from other people on the internet | Only if your phone can be reached on port 25. Mobile data cannot do this. On home Wi-Fi you need a public IPv4 address, an ISP that allows port 25, a router port forward, and a DNS record. Step 6 shows how. |
| Stay on all day | Android sleeps apps to save power. Battery saver mode (default) holds no wake lock: the server runs while the phone is awake and pauses when the phone sleeps. Always-on mode holds the wake lock: mail comes in all day, but the battery drains faster. |

If you need reliable mail for `jao.life` from any network, the rented-server setup in [my `mail` repo](https://github.com/john0ogletree/mail) is the better choice.
This folder is the phone version you asked for.

## Plain words

- **Termux:** a terminal app for Android. It runs Linux tools on the phone, with no root.
- **Container:** a small Linux system kept in its own folder. Here it is Debian, inside Termux, made by `proot-distro`.
- **Maddy:** the mail server program. It handles SMTP (sending and receiving mail) and IMAP (reading mail in an app).
- **Port:** a numbered door on the phone. Android lets Termux use only doors above 1024, so this setup uses `2525`, `4650`, `2587`, and `9930`.
- **SMTP:** the way mail travels from one server to another, and the way a mail app sends mail.
- **IMAP:** the way a mail app reads mail kept on the server.
- **TLS:** the lock that keeps mail private on the way. A **certificate** proves the server's name.
- **Self-signed certificate:** a certificate that the phone makes for itself. No public authority signs it. A mail app will warn about it once. You can accept it in the app.
- **Relay:** another mail company that sends your mail for you. You log in to it from your server. It signs your mail with DKIM and has its own good name.
- **DNS, MX, SPF, DKIM, DMARC:** records in the name list for `jao.life`. They tell other servers where mail goes and how to prove your mail is real. `dns-records.md` explains each one.
- **PTR record (reverse DNS):** a record that turns an IP address back into a name. Home and mobile plans usually do not give you one. Many mail servers want it before they trust mail from you.
- **127.0.0.1:** the phone itself. In a mail app, this means "the mail server on this phone".
- **LAN address:** the phone's address on your Wi-Fi, like `192.168.1.50`. Other devices on the same Wi-Fi use it to reach the phone.

## What you need

- An Android phone with an arm64 or x86_64 CPU and about 1.5 GB of free space.
- **Termux** from [F-Droid](https://f-droid.org/en/packages/com.termux/) or [the Termux GitHub releases](https://github.com/termux/termux-app/releases). Do not use the old Play Store version.
- A mail app that can accept a self-signed certificate. **K-9 Mail** or **Thunderbird for Android** can. The Gmail app is a poor fit for a local server.
- About 10 minutes.
- For mail to or from the internet: access to DNS for `jao.life` and, for sending, a relay account (optional but strongly recommended).

## Files in this folder

- `setup-termux.sh` — runs in Termux. Installs `proot-distro`, makes the Debian container, and calls the inside setup.
- `install-inside.sh` — runs in the container. Installs Maddy 0.9.8, makes the self-signed certificate, asks for your password, and creates `john@jao.life`.
- `maddy.conf` — the server settings. Ports: `2525` for mail from other servers, `4650` and `2587` for sending from your app, `9930` for reading mail in your app.
- `start-mail.sh` — starts the server from Termux. Battery saver by default. `--awake` holds the wake lock. `--for MINUTES` stops it after that time.
- `schedule-mail.sh` — runs the server in always-on mode for set hours each day, then stops it.
- `mail-schedule.conf` — the hours for the schedule. Default: `08:00` to `22:00`.
- `health-check.sh` — shows if the container is installed, if the server runs, if the mail ports listen, the certificate end date, and the last log lines.
- `dns-records.md` — the DNS, router, and PTR records you need for internet mail.
- `.gitignore` — keeps mail and logs out of git.

## Step 1: Get the folder on the phone

The easy way is to clone it with git in Termux:

```sh
pkg install -y git
git clone https://github.com/john0ogletree/Link-in-bio.git
cd ~/Link-in-bio/phone
```

You can also copy the `phone` folder to the phone, for example to `~/phone`.
If it is in the phone's Download folder, run `termux-setup-storage` first, then use `~/storage/downloads/phone`.

## Step 2: Install the server

Open Termux, go to the `phone` folder from Step 1, and run:

```sh
cd ~/Link-in-bio/phone
bash setup-termux.sh
```

First time only, this takes a few minutes. It does these jobs:

1. Updates Termux first with `pkg update` and `pkg upgrade`. Always update Termux before you add packages, or a new package can fail with a missing library error.
2. Installs `proot-distro` and `tmux` in Termux.
3. Downloads a Debian 13 container named `mail-phone`.
4. Inside the container, installs tools and downloads Maddy 0.9.8 for your phone CPU. It checks the file's SHA-256 checksum.
5. Writes `/etc/maddy/maddy.conf` and makes a self-signed certificate for `mail.jao.life`, `localhost`, and `127.0.0.1`.
6. Checks the settings. It makes a DKIM key for `jao.life` at this point.
7. Asks you to type a strong password for `john@jao.life`. The password does not show on screen.
8. Creates the mailbox and its folders (Inbox, Sent, Drafts, Junk, Trash, Archive).

Run it again later to repair the install. It keeps your settings, certificate, mailbox, and password if they exist.

## Step 3: Start the server

```sh
bash start-mail.sh
```

Keep that window open while you use mail. Log lines show in the window. Press `Ctrl+C` to stop the server.

To keep it running when you close the Termux window, use `tmux` (it is installed in Step 2):

```sh
tmux new -s mail
bash start-mail.sh
```

Then press `Ctrl+B`, then `D` to leave it running. To come back, run `tmux attach -t mail`.

### Battery saver mode (default)

Plain `bash start-mail.sh` does not hold a wake lock. The phone can sleep, so the battery drains very little. The server pauses while the phone sleeps and starts again when you pick up the phone. Mail on the phone itself works each time you open your mail app. Maddy uses almost no power while it waits.

Keep Termux in the **Unrestricted** battery group so Android does not stop the server for real: Android Settings → Apps → Termux → Battery → **Unrestricted** (the words may differ). This lets Termux stay in memory. It does not keep the CPU awake.

Check that no wake lock is on: the Termux notification must not say `wake lock held`. If it does, run `termux-wake-unlock` in Termux.

### Always-on mode

Use this only if mail from the internet must arrive all day. It holds the Termux wake lock, so the CPU stays on and the battery drains faster:

```sh
bash start-mail.sh --awake
```

The stop script releases the wake lock when you press `Ctrl+C`. In always-on mode, the Termux notification shows `1 session (wake lock held)`. Do not swipe the notification away.

To start it for a set time only, add `--for` and the number of minutes:

```sh
bash start-mail.sh --awake --for 840
```

This runs always-on mode for 840 minutes (14 hours), then stops the server and turns the wake lock off.

### Schedule (8:00 to 22:00 by default)

To run the server in always-on mode for set hours each day, use the schedule script:

```sh
bash schedule-mail.sh
```

Keep the window open, or run it in tmux like the server. Press `Ctrl+C` to stop the schedule and the server.

The schedule runs the server with the wake lock from 8:00 to 22:00, then stops it. From 22:00 to 8:00 the server is off and the phone can sleep. The hours are in `mail-schedule.conf`:

```text
START=08:00
END=22:00
```

Edit that file to change the hours. Use 24-hour time with two digits, like `07:30` or `23:00`. A window that crosses midnight also works, like `START=23:00` and `END=07:00`. Restart the schedule after you change the file.

If the phone is asleep when the start time comes, the schedule cannot wake the phone by itself. It starts the server when the phone next wakes up. Inside the window it still stops at the end time.

### Start after a reboot

Install the Termux:Boot add-on, open it once, and set it to **Unrestricted** too. Then make `~/.termux/boot/start-mail.sh`:

```sh
#!/data/data/com.termux/files/usr/bin/sh
export PATH="$PREFIX/bin:$PATH"
exec "$HOME/Link-in-bio/phone/schedule-mail.sh" >> "$HOME/mail-boot.log" 2>&1
```

Make the file runnable with `chmod +x ~/.termux/boot/start-mail.sh`. This starts the schedule after a reboot, so the server runs from 8:00 to 22:00. To start the server in battery saver mode after a reboot instead, use `start-mail.sh` in place of `schedule-mail.sh`. To start it in always-on mode with no schedule, use `start-mail.sh --awake`.

After a reboot, check the log with `tail -n 20 ~/mail-boot.log`. Do not start a second copy if one is already running (`tmux ls`).

### Battery and charging

The phone does not need a charger for this setup. It runs on its own battery, so plug it in only when you can, like at night.
The schedule keeps the wake lock off outside the window. From 22:00 to 8:00 the server is off and the phone can sleep. Inside the window the wake lock keeps the CPU awake while the screen is off, which uses more battery than battery saver mode.

If the battery is low, stop the server or use battery saver mode. Mail on the phone still works each time you open your mail app.

### More ways to save battery

- Use the schedule so the wake lock is on only during your chosen hours.
- Stop the server with `Ctrl+C` when you do not need mail. Start it again when you do.
- Use battery saver mode and open your mail app only when you want to read or send mail on the phone.
- Turn off the always-on `--awake` mode if you do not need mail from the internet all day.

## Step 4: Add the account to your mail app

In K-9 Mail or Thunderbird for Android, add an account by hand with these settings:

| Setting | Value |
| --- | --- |
| Email address | `john@jao.life` |
| Password | the password you chose in Step 2 |
| User name | `john@jao.life` |
| Incoming mail | IMAP, server `127.0.0.1`, port `9930`, TLS/SSL |
| Outgoing mail | SMTP, server `127.0.0.1`, port `4650`, TLS/SSL (or port `2587`, STARTTLS) |

When the app tests the connection, it will warn that the certificate is not trusted. That is the self-signed certificate from Step 2. Inspect it and accept it permanently. K-9 Mail asks this during the incoming and outgoing server check. Accept it for both.

On another device on the same Wi-Fi, use the phone's Wi-Fi address (like `192.168.1.50`) instead of `127.0.0.1`, and the same ports. You can find the phone's Wi-Fi address in the phone's Wi-Fi details or in your router's list of devices.

Try it now: send a message from the app to `john@jao.life` and read it in the Inbox. That works on the phone alone, with no internet mail.

## Step 5 (optional): Send mail to other people

As installed, Maddy sends mail straight to the other side's mail server on port 25.
Mobile data almost always blocks port 25. Home internet often blocks it. A home address also has no PTR record, so Gmail and others may reject the mail or mark it as spam.

**The better way: use a relay.** A relay is an email company that sends your mail for you. Maddy hands each outgoing message to the relay with your login. The relay signs the message and sends it out from its own name. Your phone then needs only a normal internet connection.

Sign up with a relay that gives you SMTP login details. Examples are SMTP2GO, Brevo, Resend, Postmark, and Mailgun. At the relay's site, add the domain `jao.life` and finish its domain setup. From the relay's pages, note these values:

| What you need | Where to find it |
| --- | --- |
| SMTP server name | The relay's SMTP or sending page. |
| Port | Use `465` with TLS, or `587` with STARTTLS. Some relays also give other ports, like `2525`. |
| User name | The relay's SMTP user name. It may not be `john@jao.life`. |
| Password | The relay's SMTP password or API key. |
| SPF, DKIM, and DMARC records | The relay's domain setup page. |

The relay can read your outgoing mail. Pick a company you trust.

### Step 5.1: Add the relay's DNS records

At your DNS provider, add or change these records (see `dns-records.md`):

- **SPF:** keep only one TXT record for `jao.life`. If a record already starts with `v=spf1`, add the relay's `include:` part to that record. Do not add a second SPF record.
- **DKIM:** add the record from the relay. Some relays ask for CNAME records instead of TXT.
- **DMARC:** add the record from `dns-records.md`.
- **Maddy's own DKIM key:** add the TXT record `default._domainkey` with the text from `/var/lib/maddy/dkim_keys/jao.life_default.dns`. Maddy signs your mail before it gives the mail to the relay, so this signature must pass too.

### Step 5.2: Point Maddy at the relay

Open a shell in the container:

```sh
proot-distro login mail-phone
nano /etc/maddy/maddy.conf
```

Find the block that starts with `target.remote outbound_delivery {` and its closing `}` just above `target.queue remote_queue {`. Replace that whole block with these lines, using the relay's values:

```text
target.smtp outbound_delivery {
    targets tls://RELAY_SERVER:465
    auth plain RELAY_USERNAME RELAY_PASSWORD
}
```

- Use the exact server name from the relay.
- The user name and password are the relay's SMTP login, not your phone mailbox password.
- If the password has a space or `#`, wrap the user name and password in double quotes, like `auth plain "RELAY_USERNAME" "RELAY_PASSWORD"`.
- If your relay uses STARTTLS on port 587 (or another port), use `targets tcp://RELAY_SERVER:587` instead.
- Leave the `target.queue remote_queue` block as it is. It sends queued mail to `&outbound_delivery`.

Save the file with `Ctrl+O`, Enter, then `Ctrl+X`. Then check the settings and leave the container:

```sh
cd /var/lib/maddy
maddy --config /etc/maddy/maddy.conf verify-config
exit
```

It must print `No errors detected`. If it prints an error, read the line it names and fix the file.

If you want a fresh container install to use the relay too, make the same edit in `~/Link-in-bio/phone/maddy.conf`. Setup keeps an existing `/etc/maddy/maddy.conf`, so running `setup-termux.sh` again does not erase your relay edit.

### Step 5.3: Restart the server

In the Termux window that runs the server (or tmux), press `Ctrl+C`. Start it again the way you normally do: `bash start-mail.sh`, `bash start-mail.sh --awake`, or `bash schedule-mail.sh`.

The relay changes how mail leaves the phone, not the battery modes. The server still must run when your mail app sends.

### Step 5.4: Test sending

1. In K-9 Mail, send a message to another address you own, like a Gmail address. Keep the Termux window in view to read the log.
2. Read the message in the other mailbox. If it does not arrive in a few minutes, read the log. Maddy prints the relay's reply and its error code.
3. In Gmail, open the message menu and choose **Show original**. SPF, DKIM, and DMARC should each say PASS. Or send a test to [mail-tester.com](https://www.mail-tester.com) and read the score.

If the log says the login failed, the relay user name or password is wrong. If it says the sender is not allowed, add or verify `jao.life` at the relay, and check that the From address is `john@jao.life`. If the connection fails, check the server name and port, and check that the phone has internet.

If the phone is offline, Maddy keeps your mail in its queue and sends it when the phone is back online.

**If you do not use a relay:** your phone must reach port 25 out. Add the SPF record from `dns-records.md`, the DKIM record from `/var/lib/maddy/dkim_keys/jao.life_default.dns`, and the DMARC record. Ask your ISP for a PTR record. Without a PTR record, many receivers will still refuse or filter your mail.

## Step 6 (optional): Receive mail from the internet

This needs a real public IPv4 address and port 25 open. It does not work on mobile data. It also does not work on home internet that uses CGNAT or blocks port 25. Check with your ISP first.

1. Give the phone a fixed address on your Wi-Fi with a DHCP reservation in your router.
2. In the router, forward port 25 to the phone:
   - WAN TCP `25` → phone port `2525` (mail from other servers).
   - Optional, only if you want to use a mail app while away from home: WAN `465` → phone `4650`, WAN `587` → phone `2587`, WAN `993` → phone `9930`.
3. At your DNS provider, point `mail.jao.life` to your home IPv4 address, and set the MX record for `jao.life` to `mail.jao.life` with priority 10. Leave the records for the web site alone. If your home IP changes, update the A record.
4. Add the SPF, DKIM, DMARC, and PTR records in `dns-records.md` so that mail you send is accepted.
5. Test from another network: send a message to `john@jao.life` from Gmail. Read the log in Termux.

The self-signed certificate works for incoming mail on port 25 because mail servers can fall back to unencrypted mail when a certificate is not trusted. Use the real certificate only if you later run this behind a server with a proper certificate.

If you have no public address or port 25 is blocked, receiving directly on the phone is not possible. Use the rented-server setup in [my `mail` repo](https://github.com/john0ogletree/mail) instead.

## Care, backup, and changes

- **Check the server health:** run `bash health-check.sh` in Termux. It reports:
  - whether the `mail-phone` container is installed,
  - whether the Maddy server process runs, and its process number,
  - whether ports `2525`, `4650`, `2587`, and `9930` listen on `127.0.0.1`. The check says hello and goodbye the right way for each port (with TLS on the TLS ports), so it does not add error lines to the server log,
  - the end date of the TLS certificate and how many days are left,
  - the last log lines,
  - the schedule hours in `mail-schedule.conf`. If the time is outside that window and the server is off, the check says this is planned and reports `Health: OK (outside the schedule window, server off as planned)`. If the time is inside the window and the server is off, it reports a problem. If the server runs outside the window, the check tests it as normal.

  It ends with `Health: OK` when all checks pass, or with a line that tells you to read the report above. It exits with code 0 when healthy and 1 when not.

  For the log lines, keep the server in the tmux session named `mail`, or start it by the boot script that writes `~/mail-boot.log`. If the server runs in a plain Termux window, the check cannot see the log and says so.
- **Stop the server:** press `Ctrl+C` in the Termux window that runs it. If it runs in tmux, stop it there.
- **Logs:** they show in the Termux window. Look there when mail fails.
- **Change the password:**

  ```sh
  proot-distro login mail-phone -- maddy --config /etc/maddy/maddy.conf creds password john@jao.life
  ```

  Type the new password and press Enter. Then change it in your mail app too.
- **See the mail and settings folders:** `proot-distro login mail-phone` opens a shell in the container. Mail is in `/var/lib/maddy`. Type `exit` to leave.
- **Backup:**

  ```sh
  proot-distro login mail-phone -- tar czf /root/mail-backup.tar.gz -C /var/lib maddy
  proot-distro copy mail-phone:/root/mail-backup.tar.gz ./mail-backup.tar.gz
  ```

  Keep the backup file safe. It holds your mail and your DKIM private key.
- **Re-run setup:** `bash setup-termux.sh` again. It keeps your existing `/etc/maddy/maddy.conf`, certificate, password, and mail.
- **Reset everything:** `proot-distro remove mail-phone` deletes the container and all mail on the phone.
- **Security:** use a strong password. Keep the phone locked and updated. Do not forward ports 465, 587, or 993 in your router unless you need to reach the server from outside your home. Treat the accepted certificate as private to your setup; if the app reports that the certificate changed, stop and check.

## If something fails

- **`CANNOT LINK EXECUTABLE "ssh-keygen": library "libcrypto.so.4" not found`:** Termux is part updated. It has a new OpenSSH package and an old OpenSSL package. Fix it in Termux with:

  ```sh
  pkg update -y
  pkg upgrade -y
  pkg install -y openssl
  ```

  If the error stays, run `pkg reinstall -y openssh openssl`. If a download fails or a package is still old, run `termux-change-repo`, pick another mirror, then run the three commands again. After that, run `bash setup-termux.sh` again.
- **`setup-termux.sh` fails while downloading Debian:** check your internet and free storage space. Run `pkg update -y && pkg upgrade -y` in Termux and try again.
- **The server stops right away:** run `bash health-check.sh` to see what is up. Read the lines in the Termux window. A wrong setting in `/etc/maddy/maddy.conf` is the common cause. Run `maddy --config /etc/maddy/maddy.conf verify-config` inside the container to check.
- **The app cannot connect:** the server must be running (`bash start-mail.sh`). On the same phone use `127.0.0.1`; on another device use the phone's Wi-Fi address. Check the ports: `9930` for reading, `4650` for sending.
- **The app warns about the certificate:** accept the self-signed certificate during setup. If you accept it once and maddy later shows a new one (for example after you remove the container), accept it again.
- **Mail to Gmail bounces or lands in spam:** port 25 is blocked or you have no PTR record. Use a relay (Step 5) and its SPF and DKIM records.
- **Mail from the internet does not arrive:** port 25 is not reaching the phone, the phone is asleep in battery saver mode, or the time is outside the schedule window. Check the router forward, the ISP, that your address is public and not CGNAT, the A and MX records, and that the server runs. Check `mail-schedule.conf` for the hours. Mobile data never works for this.
- **The schedule did not start at the set time:** the phone was asleep. The start runs when the phone next wakes up. Open Termux to wake it, or start the schedule again.
- **The schedule fails on start:** read the line it prints. `mail-schedule.conf` needs `START=` and `END=` lines with times like `08:00`. The two times must be different.
- **Forgot the password:** set a new one with the password command under "Care, backup, and changes".

## Sources

- Maddy install guide: <https://maddy.email/tutorials/setting-up/>
- Maddy SMTP target (relay) reference: <https://maddy.email/reference/targets/smtp/>
- Maddy releases (downloads and checksums): <https://github.com/foxcpp/maddy/releases/tag/v0.9.8>
- Termux: <https://termux.dev/>
- proot-distro: <https://github.com/termux/proot-distro>
- K-9 Mail server settings: <https://docs.k9mail.app/en/current/accounts/incoming_imap>
