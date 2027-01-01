# john0ogletree.github.io/Link-in-bio

My link page at [john0ogletree.github.io/Link-in-bio](https://john0ogletree.github.io/Link-in-bio).

## In plain words

john0ogletree.github.io/Link-in-bio is my main page on the web. It works like a single page of links.
You can open my resume, find my projects, follow me, or send a tip.
There is no login and no app to install.

## Words used in this README

- **Repository (repo):** a project folder on GitHub.
- **Style sheet:** a file that tells web pages how to look: colours, text sizes, spacing, and layout.
- **Helper script:** a small set of instructions that the browser runs.
- **Service worker:** a small helper that saves copies of a page and its files in the browser for offline use.
- **Web manifest:** a small setup file. It gives a page a name, colours, and icons, and lets a visitor add the page to a phone home screen.
- **Tab icon:** the small picture in a browser tab. **Home-screen icons:** the pictures on a phone's main screen. **Share card:** the picture shown when a link is shared.
- **Local storage (`localStorage`):** a small storage box inside the browser. It keeps data on this device only, not on a server.
- **Cookie:** a small file a website can ask your browser to store so it can remember you later. **Analytics:** tools that count visitors and see how people use a site. **Tracking:** tools that follow what you do across sites.
- **Commit:** one saved change in a project folder. **Merge commit:** a saved change that joins two lines of work.
- **RSS feed:** a simple file that news readers can follow to get new entries.
- **Workflow:** an automated job that runs on GitHub. **Secret:** a private password or key kept out of the files.
- **Submodule:** a link from one project folder to another project folder. This repo has none.
- **Framework:** a large ready-made code library. **Build step:** a separate step that prepares files before a site can run. **`package.json`:** a file that lists code tools.
- **Pixel (px):** a tiny dot on a screen or in a picture.

## What the page shows

- A round profile picture, my name, and a short bio.
- A notice that the site is still a work in progress.
- A large **Resume** button and a stack of link cards.
- A search box above the filter buttons. It narrows the link cards as you type and works with the filter buttons. It looks in each card's words and in its Android badge words, such as Android 16 and Baklava. Press `/` to jump to the search box. Escape clears it. On a device with a mouse or trackpad, a small `/` key hint shows inside the empty field. As you type, a short list of suggestions shows under the field. Pick one with the arrow keys and Enter or Tab, or tap it.
- Filter buttons named **All**, **Projects**, **Social**, **Support**, and **Pictures**.
- A contact bar under the Resume card with **Email me** and **Copy email**.
- Link cards for projects, social sites, and support causes. The project cards include my resume, Origin Checker, Calculator, Midnight, Storyline, Video, Reviews, Updates, Search, Icons, Minesweeper, Snake, 2048, and Markdown Preview.
- Picture link cards for the 47 pictures in the single-image repos: share cards, install screenshots, phone strips, print views, and review covers. Each card shows a small tile of the picture and links to the picture file. The **Pictures** filter chip shows only these cards.
- A deadline notice strip at the bottom. It also shows a countdown to the next holiday, or a greeting on the holiday itself, on the same line as the notice.
- A footer with an **About this site** note, an updated date, links to Search, Updates, and the privacy policy, and an **Auto / Light / Dark** theme switch.

## What this site is made of

The site uses plain files: `index.html`, `sw.js`, `manifest.webmanifest`, `404.html`, `robots.txt`, and `sitemap.xml`.
It has no framework, no build step, and no `package.json`.

- The shared style sheets and the links page style sheet come from `john0ogletree.github.io/css`.
- A small helper script comes from `john0ogletree.github.io/js/site.js?v=1`. It adds the theme switch and handles copy, share, and print buttons.
- Icons come from `john0ogletree.github.io/icon`. Pictures and share cards come from separate single-image repos under `john0ogletree.github.io`, listed at `john0ogletree.github.io/media`.
- The search box script comes from `john0ogletree.github.io/search/search.embed.js`. It adds the search field and narrows the link cards. Every other site except the games loads the same script: list pages filter their cards or change entries, and text pages highlight the matching words. It keeps nothing and sends nothing. Its styles are in `kernel.css`.
- The bottom notice strip comes from `john0ogletree.github.io/banner`.
- The tip dialog comes from `john0ogletree.github.io/Tip`.

The page sets no cookies and has no analytics. It saves the theme choice in this browser only, in local storage under `jao-theme`.
A safety rule on the page limits which other sites it may load files from.

A **service worker** saves a copy of the page, the shared style sheets, and the shared files in your browser.
This lets the page open on a slow or missing connection. When a new copy replaces an old one, an open tab reloads once so old styles do not stay on screen.
The worker also clears the banner's saved hide choice, so the strip shows again on each visit.

## Other repositories (project folders)

This repo has no submodules. The other sixty-seven repos are separate. Each one has its own history and no pointer in this repo.

- [john0ogletree/2048](https://github.com/john0ogletree/2048) — a 2048 tile puzzle at john0ogletree.github.io/2048.
- [john0ogletree/banner](https://github.com/john0ogletree/banner) — the deadline notice strip at john0ogletree.github.io/banner.
- [john0ogletree/calc](https://github.com/john0ogletree/calc) — a private calculator at john0ogletree.github.io/calc.
- [john0ogletree/check](https://github.com/john0ogletree/check) — the Origin Checker at john0ogletree.github.io/check. It looks for hidden signs in a file.
- [john0ogletree/css](https://github.com/john0ogletree/css) — the shared and per-site style sheets at john0ogletree.github.io/css.
- [john0ogletree/js](https://github.com/john0ogletree/js) — the shared helper script at john0ogletree.github.io/js.
- [john0ogletree/storyline](https://github.com/john0ogletree/storyline) — a tool to write a text update for Instagram at john0ogletree.github.io/storyline.
- [john0ogletree/icon](https://github.com/john0ogletree/icon) — tab icons, home-screen icons, and link card icons at john0ogletree.github.io/icon.
- [john0ogletree/markdown](https://github.com/john0ogletree/markdown) — Markdown Preview, a simple text tool at john0ogletree.github.io/markdown.
- [john0ogletree/media](https://github.com/john0ogletree/media) — the pictures gallery at john0ogletree.github.io/media. Each picture is also in its own single-file repo.
- Single-image repos: `2048-og`, `2048-screenshot-phone`, `2048-screenshot-wide`, `calc-og`, `calc-screenshot-phone`, `calc-screenshot-wide`, `check-og`, `check-screenshot-phone`, `check-screenshot-wide`, `jao-og`, `jao-phones`, `jao-phones-android`, `jao-screenshot-phone`, `jao-screenshot-wide`, `midnight-og`, `midnight-screenshot-phone`, `midnight-screenshot-wide`, `minesweeper-og`, `minesweeper-screenshot-phone`, `minesweeper-screenshot-wide`, `markdown-og`, `markdown-screenshot-phone`, `markdown-screenshot-wide`, `snake-og`, `snake-screenshot-phone`, `snake-screenshot-wide`, `og`, `privacy-og`, `privacy-screenshot-phone`, `privacy-screenshot-wide`, `resume-og`, `resume-phones`, `resume-phones-android`, `resume-print-a4`, `resume-print-head`, `resume-screenshot-phone`, `resume-screenshot-wide`, `review-avengers-doomsday`, `review-frasier`, `review-og`, `screenshot-phone`, `screenshot-wide`, `storyline-og`, `storyline-screenshot-phone`, `storyline-screenshot-wide`, `tip-og`, `video-og` — one picture each at its repo root and at john0ogletree.github.io/<repo>/<file>.
- [john0ogletree/midnight](https://github.com/john0ogletree/midnight) — a daily countdown to midnight at john0ogletree.github.io/midnight.
- [john0ogletree/minesweeper](https://github.com/john0ogletree/minesweeper) — a classic Minesweeper puzzle at john0ogletree.github.io/minesweeper.
- [john0ogletree/privacy](https://github.com/john0ogletree/privacy) — the privacy policy at john0ogletree.github.io/privacy.
- [john0ogletree/resume](https://github.com/john0ogletree/resume) — my resume at john0ogletree.github.io/resume.
- [john0ogletree/review](https://github.com/john0ogletree/review) — reviews of movies, TV, books, games, and music at john0ogletree.github.io/review.
- [john0ogletree/search](https://github.com/john0ogletree/search) — a catalog of films, TV, and music with links at john0ogletree.github.io/search.
- [john0ogletree/snake](https://github.com/john0ogletree/snake) — a classic Snake game at john0ogletree.github.io/snake.
- [john0ogletree/Tip](https://github.com/john0ogletree/Tip) — the tip dialog at john0ogletree.github.io/Tip.
- [john0ogletree/updates](https://github.com/john0ogletree/updates) — the list of changes at john0ogletree.github.io/updates.
- [john0ogletree/video](https://github.com/john0ogletree/video) — a video player utility at john0ogletree.github.io/video.

## Updates sync

`john0ogletree.github.io/updates` builds its page and RSS feed from the saved changes (commits) in all sixty-seven repos.
Each commit is one entry, newest first. Robot commits and merge commits are hidden.
The `updates` repo runs the sync every 15 minutes. A new commit shows on the next run.
No other repo has a workflow or a secret for it.

## Screen sizes

The page fills the full screen width and has no column cap. It starts with the profile header, then the Resume button, the link cards, and the privacy link.
The page fills the screen at every width. Text, spacing, and padding grow with the screen width.

The search box is at least 44 px tall and has no sideways scroll at 240 px wide.
The page has no sideways scroll from 200 px to 2560 px.

On a screen under 360 px tall, such as a watch, the tip button moves aside. The deadline notice stays at the bottom on one short line and rolls across the strip.

At 240 px wide and below, the page leaves extra clear space at the end. The bottom notice strip then does not cover the Privacy policy link.

The notice strip is in its own repo at `john0ogletree.github.io/banner`. The strip stays dark. Its countdown and notice text get warmer as the deadline comes: white while the date is far, amber in the last 30 days, light red in the last week, and pink-red on the day and after it.
On that day, the words also move to the past tense. The banner handles that itself. This page only loads its script.

## Phone sizes

<img src="https://john0ogletree.github.io/jao-phones/phones.png" width="760" alt="The link page on six phone sizes, from the iPhone 4 to the Surface Duo">

iPhone 4 (320 × 480), iPhone SE (375 × 667), iPhone 15 (393 × 852), iPhone 15 Pro Max (430 × 932), Galaxy Z Flip (415 × 1015), and Surface Duo (540 × 720).
Every phone is drawn at the same scale, so a 320 px phone looks smaller than a 540 px phone.

## Android sizes

<img src="https://john0ogletree.github.io/jao-phones-android/phones-android.png" width="760" alt="The link page on four Android phone sizes">

Galaxy S23 (360 × 780), Pixel 8 (412 × 915), Pixel 8 Pro (448 × 998), and OnePlus 11 (412 × 919).
The Pixel 8 and the OnePlus 11 are 4 px apart, so they look the same here.

## Share card

<img src="https://john0ogletree.github.io/jao-og/og.png" width="520" alt="The share card for the page">

This is `og.png` in the `jao-og` repo, 1200 × 630. It is the picture that other sites show when a link to john0ogletree.github.io/Link-in-bio is shared.

The phone pictures live in the single-image repos `jao-phones` and `jao-phones-android` at `john0ogletree.github.io/jao-phones` and `john0ogletree.github.io/jao-phones-android`. They show the current page on several phone sizes, with the contact bar and filter buttons.
