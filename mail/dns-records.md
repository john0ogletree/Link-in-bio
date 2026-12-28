# DNS records for mail on jao.life

Add these records at the place that runs DNS for `jao.life`.
Do not change the records for the web site (`jao.life` and `www`). The mail server uses the name `mail.jao.life`.

In most DNS pages, the **Name** box takes the short name shown in the table. The full name is shown too, in case your DNS page asks for it. Put `@` in the Name box to mean the domain itself.

| Type | Name | Full name | Value | Notes |
| --- | --- | --- | --- | --- |
| A | `mail` | `mail.jao.life` | YOUR_SERVER_IPV4 | The fixed IPv4 address of your server. |
| MX | `@` | `jao.life` | `mail.jao.life` with priority `10` | Tells other servers where mail for `jao.life` goes. |
| TXT | `@` | `jao.life` | `v=spf1 mx -all` | SPF: only this server may send mail for the domain. Have only one SPF record for `jao.life`. If one already exists, join the two into one record. |
| TXT | `mail._domainkey` | `mail._domainkey.jao.life` | See the value printed by `setup.sh` | DKIM: the public key that signs your mail. Copy the text from `docker-data/dms/config/rspamd/dkim/jao.life-mail.public.txt`. It starts with `v=DKIM1;`. |
| TXT | `_dmarc` | `_dmarc.jao.life` | `v=DMARC1; p=none; rua=mailto:john@jao.life` | Start with `p=none` to watch results only. After your tests pass, change it to `p=quarantine`. |
| PTR | (set at the server host) | `YOUR_SERVER_IPV4` | `mail.jao.life` | Reverse DNS. Set it in the server provider's control panel. It is not in jao.life DNS. |

If your server has IPv6, you can also add an `AAAA` record for `mail` with the server's IPv6 address and a matching PTR record. An IPv4-only setup is simpler.

## When to add each record

1. Before you run `setup.sh`, add the **A**, **MX**, **SPF** and **DMARC** records, and set the **PTR** record.
   Certbot needs the A record to give your server a TLS certificate.
2. After `setup.sh` finishes, add the **DKIM** record with the value it prints.
3. Wait a few minutes, then check the records.

## Check the records

Run these on any computer with `dig`:

```sh
dig +short A mail.jao.life @1.1.1.1
dig +short MX jao.life @1.1.1.1
dig +short TXT jao.life @1.1.1.1
dig +short TXT mail._domainkey.jao.life @1.1.1.1
dig +short TXT _dmarc.jao.life @1.1.1.1
dig +short -x YOUR_SERVER_IPV4 @1.1.1.1
```

The answers should show your server's IP, `mail.jao.life`, the SPF text, the DKIM key, the DMARC text, and `mail.jao.life` for the PTR lookup.
If a record is wrong or missing, fix it and wait a few minutes before you test mail again.

## Plain words

- **DNS:** the internet's name list. It turns a name like `mail.jao.life` into a number (IP address).
- **A record:** a DNS record for a name that holds an IP address.
- **MX record:** a DNS record that says which server gets mail for a domain.
- **TXT record:** a DNS record that holds text. SPF, DKIM and DMARC use TXT records.
- **SPF:** a list that says which servers may send mail for your domain.
- **DKIM:** a key and a signature. It shows that your server sent the mail and that no one changed it on the way.
- **DMARC:** a rule that tells other servers what to do with mail that fails the SPF or DKIM check.
- **PTR record (reverse DNS):** a record that turns your IP address back into the name `mail.jao.life`. Many mail servers reject mail when this record is missing or does not match.
