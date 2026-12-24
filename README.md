# jao.life

My link page at [jao.life](https://jao.life).

## What this is

Files: `index.html`, `sw.js`, `manifest.webmanifest`, `404.html`, `robots.txt`, `sitemap.xml`. Its styles come from the shared stylesheet at `css.jao.life`, one global utility-first file with base tokens, shared utilities and the single-purpose classes that the pages put on their elements, including the link-in-bio page styles (`.page-links`, `.bio-*`, `.lead-card`, `.link-card`, `.search-*`, `.link-favicon`). `index.html` is a single-column link-in-bio page with a profile header, a featured Resume button, a search box and stacked link cards. There is no build step, no framework and no `package.json`. The notice banner at the bottom is a script from the `banner` repo, served at `banner.jao.life`. From 1 to 25 December the strip also shows a countdown to Christmas above the notice. The tab icon is in the `media` repo, served at `media.jao.life`, at `jao/favicon.svg`. The SVG tab icon follows the light or dark setting of the device; the app icons stay black on white. The share card is in the `media` repo, served at `media.jao.life`, at `jao/og.png`. The Resume lead card and every link card show a favicon in a small tile: the site's own favicon for the jao.life sites, and a local SVG copy from `media.jao.life/links/` for GoFundMe, Chuffed, GitHub, Bluesky, Facebook, Instagram, Threads, TikTok, X and Twitch. A web manifest adds the page to a phone home screen and opens it full screen, with app icons and screenshots from `media.jao.life/jao/`. The page sets no cookies, has no analytics and uses a content security policy. The only saved value is the theme choice in this browser's local storage. The footer has an About this site note, an Updated December 22, 2026 line, links to Updates and the privacy policy, and an Auto, Light and Dark theme switch. The switch comes from the shared helper script at `css.jao.life/site.js` and saves the choice in this browser only, under `jao-theme` in local storage. The footer links to the privacy policy at `privacy.jao.life`. The site also has `404.html` (the shared not-found page), `robots.txt`, `sitemap.xml` (listing jao.life, Updates and every site), and a Person entry in JSON-LD in the head. The tip dialog comes from the `Tip` repo, served at `tip.jao.life`.

Above the cards are filter chips (All, Projects, Social, Support) that narrow the list, and the search box filters the cards as you type. A contact bar under the Resume card has an Email me link and a Copy email button. An Updates card opens updates.jao.life, a separate site and repo with a public page built from `CHANGELOG.md` and a link to its RSS feed at updates.jao.life/feed.xml. A Reviews card opens review.jao.life, my movie, TV, book, game and music reviews.

The page has a search box that filters the cards as you type. On a device with a keyboard and a mouse or trackpad, a small `/` chip shows inside the box, and the `/` key jumps to the search box. It follows the light or dark setting of the device, and a service worker keeps the page, the shared stylesheet and its shared files so it still opens on a slow or dead link, even from a link with extra text or the index.html path. The worker also clears the banner's saved hide choice, so the strip shows again on each visit. When a new worker replaces an old one, it loads any open tab again once the old cache is gone, so a page with the old class names cannot stay on screen without its styles.

## Repositories

This repo links to the other thirteen repos as git submodules under `repos/`. Each one keeps its own history and sits in its own folder. The `.gitmodules` file lists each repo and its folder.

- `repos/banner/` — [john0ogletree/banner](https://github.com/john0ogletree/banner), the deadline notice strip.
- `repos/calc/` — [john0ogletree/calc](https://github.com/john0ogletree/calc), the private calculator at calc.jao.life.
- `repos/check/` — [john0ogletree/check](https://github.com/john0ogletree/check), the Origin Checker at check.jao.life.
- `repos/css/` — [john0ogletree/css](https://github.com/john0ogletree/css), the shared stylesheet at css.jao.life.
- `repos/frame/` — [john0ogletree/frame](https://github.com/john0ogletree/frame), the Frame text update tool at frame.jao.life.
- `repos/media/` — [john0ogletree/media](https://github.com/john0ogletree/media), the pictures at media.jao.life.
- `repos/midnight/` — [john0ogletree/midnight](https://github.com/john0ogletree/midnight), the daily countdown at midnight.jao.life.
- `repos/privacy/` — [john0ogletree/privacy](https://github.com/john0ogletree/privacy), the privacy policy at privacy.jao.life.
- `repos/resume/` — [john0ogletree/resume](https://github.com/john0ogletree/resume), the resume at resume.jao.life.
- `repos/review/` — [john0ogletree/review](https://github.com/john0ogletree/review), the movie, TV, book, game and music reviews at review.jao.life.
- `repos/Tip/` — [john0ogletree/Tip](https://github.com/john0ogletree/Tip), the tip dialog at tip.jao.life.
- `repos/updates/` — [john0ogletree/updates](https://github.com/john0ogletree/updates), the updates log at updates.jao.life.
- `repos/video/` — [john0ogletree/video](https://github.com/john0ogletree/video), the vanilla video player utility at video.jao.life.

To get the folders with their files, clone with submodules:

```
git clone --recurse-submodules https://github.com/john0ogletree/Link-in-bio.git
```

If the repo is already cloned, run `git submodule update --init --recursive`.

Each child repo has a workflow at `.github/workflows/update-root-submodule.yml`. When `main` changes in that repo, the workflow moves that repo's pointer in this repo right away. It commits with the message "Update submodule pointers" and pushes to `main`. If two pushes meet, it fetches, resets and tries again, up to five times. The workflow first checks that this repo has a `repos/<name>` submodule entry. If the entry is missing, the run fails and changes nothing. The workflow checks out this repo with the deploy key "Submodule pointer updates" in this repo. The private key is stored as the `ROOT_DEPLOY_KEY` secret in each child repo, not in this repo.

The workflow in `.github/workflows/update-submodules.yml` moves all thirteen pointers to the latest commit on each submodule's `main` branch in one run. Start it by hand from the Actions tab with "Run workflow". It also runs every day at 11:23 UTC (6:23 ET), so a pointer that a child workflow could not move is caught within a day. If a run fails, the workflow opens an issue in this repo titled "Submodule pointer update failed" with a link to the run log. If that issue is already open, it adds a comment to the issue instead of opening a new one.

After you pull this repo, run `git submodule update --init --recursive` if the pointers moved. `git pull --recurse-submodules` does both steps in one command.

To move the pointers to the latest commit on each submodule's `main` branch by hand, run these commands on `main`:

```
git submodule update --remote
git add repos
git commit -m "Update submodule pointers"
git push
```

## Screen sizes

The page is a single centered column up to 600 px wide, like a link-in-bio page. It starts with a profile header: a round avatar, the name and the bio. Below it are the featured Resume button, a pill-shaped search box, the stacked link buttons and the privacy link. The page fills the screen at every width, and its text, spacing and padding scale in a straight line with the screen width.

The page has no sideways scroll from 200 px to 2560 px.

On a screen under 360 px tall, such as a watch, the tip chip steps aside and the only thing at the bottom is the rolling deadline notice. It keeps to one short line, which rolls across the strip.

At 240 px wide and below, the page keeps clear space at the end, so the bottom notice strip does not cover the Privacy policy link in the footer.

The banner is in its own repo, at `banner.jao.life`. It holds the Android deadline notice. The words roll across the strip. The bar gets warmer as the deadline comes: dark while the date is far, brown in the last 30 days, red in the last week, and deep maroon on the day and after it. On that day the words also move to the past tense. The banner handles that itself; this page just loads its script.

## Phone sizes

<img src="https://media.jao.life/jao/phones.png" width="760" alt="The link page on six phone sizes, from the iPhone 4 to the Surface Duo">

iPhone 4 (320 × 480), iPhone SE (375 × 667), iPhone 15 (393 × 852), iPhone 15 Pro Max (430 × 932), Galaxy Z Flip (415 × 1015) and Surface Duo (540 × 720). Every phone is drawn at the same scale, so a 320 px phone looks smaller than a 540 px one.

## Android sizes

<img src="https://media.jao.life/jao/phones-android.png" width="760" alt="The link page on four Android phone sizes">

Galaxy S23 (360 × 780), Pixel 8 (412 × 915), Pixel 8 Pro (448 × 998) and OnePlus 11 (412 × 919). The Pixel 8 and the OnePlus 11 are 4 px apart, so they look the same here.

## Share card

<img src="https://media.jao.life/jao/og.png" width="520" alt="The share card for the page">

This is `jao/og.png` in the `media` repo, 1200 × 630. It is the image that other sites show when a link to jao.life is shared.

The phone pictures live in the `media` repo, served at `media.jao.life`. They show the live page on several phone sizes.

