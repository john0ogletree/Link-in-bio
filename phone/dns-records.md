# DNS records for the phone mail server

You do not need any DNS records to use the mailbox on the phone itself.
Use this file only when you want mail to go to or come from the internet.

Keep the records for the `jao.life` web site as they are. The web site stays on GitHub Pages.

## Records for receiving mail from the internet

These records only work if your home internet has a public IPv4 address and your ISP allows port 25. See Step 6 in `README.md`. Mobile data cannot receive mail this way.

| Type | Name | Full name | Value | Notes |
| --- | --- | --- | --- | --- |
| A | `mail` | `mail.jao.life` | YOUR_HOME_IPV4 | Your home IPv4 address. Update it if the address changes. |
| MX | `@` | `jao.life` | `mail.jao.life` with priority `10` | Tells other servers where mail for `jao.life` goes. |

In your router, forward WAN TCP port `25` to the phone's Wi-Fi address, port `2525`.

## Records for sending mail

Pick one of these two ways.

### Way A: send through a relay (recommended)

Your relay service tells you its exact records. They are usually these:

| Type | Name | Full name | Value |
| --- | --- | --- | --- |
| TXT | `@` | `jao.life` | The SPF record from the relay, like `v=spf1 include:relay.example.com ~all` |
| TXT | (name from the relay) | from the relay | The DKIM record from the relay, or add the relay's DNS records as it asks |
| TXT | `default._domainkey` | `default._domainkey.jao.life` | The text in `/var/lib/maddy/dkim_keys/jao.life_default.dns` |
| TXT | `_dmarc` | `_dmarc.jao.life` | `v=DMARC1; p=none; rua=mailto:john@jao.life` |

Have only one SPF record for `jao.life`. If you already have one, join the two into one record.
Start DMARC with `p=none`. Later change it to `p=quarantine` when tests pass.
Add the `default._domainkey` record as well: Maddy signs your mail before it hands the mail to the relay, so that signature must pass too. The relay's own DKIM record is still needed.

### Way B: send straight from the phone

This only works if your internet lets the phone use port 25 out, and if your IP has a good PTR record. Most home and mobile plans do not. Many receivers still put this mail in spam.

| Type | Name | Full name | Value | Notes |
| --- | --- | --- | --- | --- |
| TXT | `@` | `jao.life` | `v=spf1 mx -all` | Only your MX server may send mail for the domain. |
| TXT | `default._domainkey` | `default._domainkey.jao.life` | The text in `/var/lib/maddy/dkim_keys/jao.life_default.dns` | Read it inside the container. It starts with `v=DKIM1;`. |
| TXT | `_dmarc` | `_dmarc.jao.life` | `v=DMARC1; p=none; rua=mailto:john@jao.life` | Start with `p=none`; later try `p=quarantine`. |
| PTR | set at your ISP | YOUR_HOME_IPV4 | `mail.jao.life` | Ask your ISP. Most home plans do not allow this. |

To read the DKIM text, run in Termux:

```sh
proot-distro login mail-phone -- cat /var/lib/maddy/dkim_keys/jao.life_default.dns
```

## Check the records

Run these on Termux or any computer with `dig`:

```sh
dig +short A mail.jao.life @1.1.1.1
dig +short MX jao.life @1.1.1.1
dig +short TXT jao.life @1.1.1.1
dig +short TXT default._domainkey.jao.life @1.1.1.1
dig +short TXT _dmarc.jao.life @1.1.1.1
dig +short -x YOUR_HOME_IPV4 @1.1.1.1
```

If Termux does not have `dig`, install it with `pkg install -y dnsutils`.

## Plain words

- **DNS:** the internet's name list. It turns a name like `mail.jao.life` into an IP address.
- **A record:** a DNS record for a name that holds an IP address.
- **MX record:** a DNS record that says which server gets mail for a domain.
- **TXT record:** a DNS record that holds text. SPF, DKIM, and DMARC use TXT records.
- **SPF:** a list that says which servers may send mail for your domain.
- **DKIM:** a key and a signature. It shows that your server sent the mail and that no one changed it on the way.
- **DMARC:** a rule that tells other servers what to do with mail that fails the SPF or DKIM check.
- **PTR record (reverse DNS):** a record that turns your IP address back into the name `mail.jao.life`. Many mail servers reject mail when this record is missing or does not match.
- **Relay:** a mail service that sends your mail for you and signs it with its own DKIM key.
