# Link-in-bio

Source for **[jao.life](https://jao.life/)** — John Ogletree's link page: a single static page of link cards for social profiles, current projects and the jao.life ecosystem, plus a matching 404 page.

| File | Purpose |
| --- | --- |
| `index.html` | The page — markup, styles and link cards all live here |
| `404.html` | Custom not-found page |
| `social/preview.png` | `og:image` / Twitter card image (1200×630) |
| `favicon.svg`, `favicon.ico` | Icons |
| `robots.txt`, `sitemap.xml` | Crawler metadata |
| `CNAME` | Custom domain: `jao.life` |
| `LICENSE` | MIT license |

## Deploying

Deploys are a push to `main` — there is no build step:

```sh
git add -A
git commit -m "Update links"
git push origin main
```

## Hosting

GitHub Pages, configured under **Settings → Pages**:

- **Source:** Deploy from a branch — **legacy build**, branch `main`, folder `/` (repo root)
- **Custom domain:** `jao.life` (also recorded in the `CNAME` file); `www.jao.life` redirects to the apex
- **HTTPS:** enforced
- **Excluded from publishing:** `_config.yml` keeps this `README.md` out of the published site

## License

MIT — see [LICENSE](LICENSE).
