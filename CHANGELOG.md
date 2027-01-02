# Changelog

Notable changes to jao.life. Dates and times are Eastern Time (Augusta, Georgia), newest first. Changes on the same day are split into time blocks.

## 2027-01-02

### 01:56 ET

- Take the username out of the Storyline post header and add back the Footer field with per-icon handles for the footer. Add more Storyline icons: Cash App, Venmo, PayPal, Zelle, Ko-fi, Patreon, Substack, Spotify, Pinterest, Reddit, Discord, Telegram, WhatsApp and Email. Restore the `.handle-fields` style, bump the saved copy to `storyline-v42` and update the Storyline README.

### 01:43 ET

- Load the Storyline script as `storyline.js?v=41` and fetch it with `no-cache` in the service worker, so a new deploy shows at once on a phone. Bump the saved copy to `storyline-v41` and update the Storyline README.

### 01:40 ET

- Put all the Storyline post header fields in one horizontal row: the date and the username on the left, the day and the percent on the right. The row shrinks to fit and takes less height above the words. Bump the saved copy to `storyline-v40` and update the Storyline README.

### 01:28 ET

- Remove the year progress bar from the Storyline post header. The header keeps the day text on the left and the percent on the right. Bump the saved copy to `storyline-v39` and update the Storyline README.

## 2027-01-01

### 23:58 ET

- Combine the Storyline username fields into one. Rename the Footer field to Username, remove the per-icon handle fields and the Use a different handle for an icon box, and draw the one username in the post header, the footer and the studio bar. Remove the `.handle-fields` style, bump the saved copy to `storyline-v38`, and update the Storyline README.

### 23:33 ET

- Add a post header to Storyline at the top of the 4:5 safe zone, above the small label and the words: three separate blocks for the date, the username (the handle in the footer), and the year progress with the day, a bar and the percent. The header draws on the canvas, so it shows in both previews and in both saved PNG files. Bump the saved copy to `storyline-v37` and update the Storyline README.

### 17:36 ET

- Add the shared search box from `search.embed.js` to every other site except the games: it filters the cards on Pictures and Icons, filters the change entries on Updates, and highlights matching words in the page text on Calculator, Origin Checker, Storyline, Midnight, Privacy Policy, Resume, Video, Tip, Markdown Preview, Notes Pad, and Flash Cards. Move the search box styles from `links.css` to `kernel.css`, update the `search` script and README, and bump the page cache on each site that keeps one.

### 16:48 ET

- Add autocomplete to the link search box from the `search` repo: a list of card titles and badge names shows under the field as you type, with arrow keys, Enter or Tab, or a tap to pick one. Add the list styles to `links.css` and note it in the README.

### 16:38 ET

- Add the `/` key to jump to the link search box, keep Escape to clear it, and show a small `/` key hint inside the empty field on a device with a mouse or trackpad. Add the hint styles to `links.css` and update both READMEs.

### 16:24 ET

- Add a search box to the link page from the `search` repo (`search.embed.js`). It filters the link cards as you type, looks in each card's words and its Android badge words, and works with the group filter buttons. Add the search box styles to `links.css`, note it in the README, and bump the page cache to `jao-page-v69`.

### 16:05 ET

- Add the Markdown Preview site at john0ogletree.github.io/markdown with its own repo and the tool: type Markdown on the left and see the formatted result on the right, with headings, bold and italic text, inline code, code blocks, bullet and numbered lists, quotes, divider lines, and http and https links only. Typed HTML shows as plain text. Add a Clear button, a draft saved in this browser only under `jao-markdown-draft`, and an offline copy named `markdown-v1`. Add `markdown.css`, the Markdown Preview icons, the share card and the phone and wide install screenshots, the Markdown Preview link card and three picture cards on the link page, a sitemap entry, and a privacy policy note. Add the new repos to the README and the picture check, update the repo and picture counts, update the footer date to January 1, 2027, and bump the page cache to `jao-page-v68`.

### 01:19 ET

- Move the Tip share card to `tip-og/og-v2.png` and point the Tip page share links, the pictures page and the link page at the new address, so old copies with Chime stop showing. Bump the page caches to `jao-page-v67` and `media-page-v53`.

### 00:50 ET

- Remove Chime from the tip card and the payment text on the link page. The tip dialog now offers PayPal, Cash App, Venmo and Bitcoin. Redraw the Tip share card without Chime and update its alt text on the pictures page, and bump the page caches to `jao-page-v66` and `media-page-v52`.

## 2026-12-31

### 22:20 ET

- Add the 2048 site at john0ogletree.github.io/2048 with its own repo and the tile puzzle: arrow keys, WASD keys and touch controls to slide, a score, a 2048 win line, and a best score saved in this browser only under `jao-2048-best`. Add the 2048 icons, the `2048.css` page styles, the 2048 share card and phone and wide install screenshots, the 2048 link card and three picture cards on the link page, a sitemap entry, and a privacy policy note. Add the new repos to the README and the picture check, update the repo and picture counts, and bump the page cache to `jao-page-v65`.

### 18:30 ET

- Add the Snake site at john0ogletree.github.io/snake with its own repo and the classic game: arrow keys and touch controls to steer, a score, and a best score saved in this browser only under `jao-snake-best`. Add the Snake icons, the `snake.css` page styles, the Snake share card and phone and wide install screenshots, the Snake link card and three picture cards on the link page, a sitemap entry, and a privacy policy note. Add the new repos to the README and the picture check, update the repo and picture counts, and bump the page cache to `jao-page-v64`.

### 16:36 ET

- Redraw the Origin Checker and Privacy Policy install screenshots from the live full-width pages, so the wide pictures no longer show the old centered column. The privacy picture now shows the 31 December 2026 date and the Minesweeper mention. Note the redrawn pictures in the media README.

### 15:50 ET

- Add the Minesweeper phone and wide screenshot picture cards, add the two new screenshot repos to the README, update the repo and picture counts, update the footer date to 31 December 2026, and bump the page cache to `jao-page-v63`.

### 15:46 ET

- Add the Minesweeper link card and the Minesweeper share card picture card to the link page, add the new repo and picture repo to the README, update the repo and picture counts, and bump the page cache to `jao-page-v61`.

### 15:18 ET

- Make the link page fill the screen at every width by dropping the 600 px column cap in `links.css`, update the README, and bump the page cache to `jao-page-v60`.

### 15:07 ET

- Add 35 picture link cards to the link page, one for each picture in the single-image repos, with a small picture tile, the picture title, and its repo and file. Add a **Pictures** filter chip to show them. Update the README and bump the page cache to `jao-page-v59`.

## 2026-12-30

### 16:31 ET

- Move the link page pictures and share card into single-file repos, update links, manifest screenshots, and README, and bump the page cache to `jao-page-v58`.

### 16:05 ET

- Remove the Map link card, footer link, and sitemap entry, drop the map repo from the README, and bump the page cache to `jao-page-v57`.

### 15:34 ET

- Update the Bluesky profile links in `index.html` to the new handle `john0ogletree.bsky.social`, and bump the page cache to `jao-page-v56`.

### 15:24 ET

- Add the icon, map, and search pages to `sitemap.xml`.

### 14:38 ET

- Update the remaining jao.life page titles, labels, and description text to use the GitHub Pages addresses, and bump the page cache to `jao-page-v55`.

### 13:51 ET

- Move the links page and all sites from jao.life to GitHub Pages. Point page, style, script, icon, media, feed, and manifest links at their new GitHub Pages paths, use `'self'` in the content security policy, update the README, and bump the page cache to `jao-page-v54`.

### 13:07 ET

- Add an Icons link card to the links page for `icon.jao.life`, and bump the page cache to `jao-page-v53`.

### 12:47 ET

- Load icons from `icon.jao.life` instead of `media.jao.life`, allow `icon.jao.life` in the content security policy image list, and bump the page cache to `jao-page-v52`.

### 12:18 ET

- Remove all utility classes from the jao.life pages and style sheets. Use semantic class names in every page, script, and CSS file; the shared `kernel.css` now has only base component styles with no utility layer. Bump the page cache to `jao-page-v51`.

### 10:01 ET

- Split `css.jao.life/kernel.css` into a shared core and per-site style sheets. The links page now loads `links.css` and the service worker keeps it for offline use.

### 09:36 ET

- Make every site load all of its style sheets from `css.jao.life`: move the map, Leaflet, video player, media, and Tip styles there and point each page at them.

### 09:03 ET

- Restore the regular style sheet on css.jao.life and the matching class names and script hooks across the converted sites instead of the utility-only markup. Keep the reduced-motion banner wrap fix.

## 2026-12-29

### 23:19 ET

- Fix the banner on narrow phones with reduced motion on: wrap the countdown and announcement instead of cutting off the announcement, and add the matching wrap utilities to `css.jao.life/kernel.css`.

### 23:11 ET

- Fix the layout and script problems found in browser checks of the utility-only sites: restore the manual Light and Dark theme colors and print colors in `css.jao.life/kernel.css`, fix calculator key colors and error spacing, links page spacing, duplicate `font-inherit` rules, the banner countdown under reduced motion, theme switch spacing, tip card title line height, the privacy and resume content security policy hashes, centered calculator and Midnight badges, video badge letter spacing, and media footer colors. Update the changelogs in the changed sites.

### 18:40 ET

- Make `kernel.css` utility-only: remove every defined shared and page class, move page colour and font settings to `data-page` attribute selectors, use `data-*` attributes for script hooks, and add the missing single-purpose utilities. Convert every site's markup and scripts to utility classes. Update the READMEs, changelogs and caches in all sites.

- Show a holiday countdown in the bottom strip all year: it counts down to the next holiday and shows a greeting on the day. The holidays cover US federal holidays plus Valentine's Day, St. Patrick's Day, Easter, Mother's Day, Father's Day, Halloween, and New Year's Eve. Update the README.

### 00:57 ET

- Keep the banner strip dark at every urgency level and color the countdown and notice text instead, from white to amber, light red, and pink-red as the deadline comes. Remove the brown, red, and maroon strip backgrounds and their unused classes in `css.jao.life/kernel.css`, load the shared style sheet as `kernel.css?v=13` on the Storyline page and bump the Storyline cache to `storyline-v19`. Update the README.

### 00:48 ET

- Add a countdown to New Year to the banner line: from 26 to 31 December it counts down to New Year, and on 1 January it says `Happy New Year`. Update the README.

### 00:45 ET

- Show the Christmas countdown on the same horizontal line as the deadline notice in the banner strip, in place of the second line above it. Make the `.jao-banner-count` styles inline in `css.jao.life/kernel.css`, load the shared style sheet as `kernel.css?v=12` on the Storyline page and bump the Storyline cache to `storyline-v18`. Update the README.

## 2026-12-27

### 09:12 ET

- Add a work in progress notice under the profile header and a line in the footer of jao.life. The notice uses the `.site-wip` rule in `kernel.css`. Bump the page cache to `jao-page-v49` and update the README.

## 2026-12-27

### 16:05 ET

- Add the search repo and site `search.jao.life` back. Add the Search card and the Search footer link, bring back the `.search-*` class mention in the README and the search repo to the repo list, update the repo counts to sixteen other repos and seventeen in the updates sync, bump the page cache to `jao-page-v48` and update the README.

## 2026-12-27

### 15:50 ET

- Add a Map card and a Map footer link that open `map.jao.life`, a simple map. Bump the page cache to `jao-page-v47` and update the README.

## 2026-12-27

### 15:20 ET

- Add the new `map` repo to the README repo list: a simple map at `map.jao.life`. Update the repo counts to fifteen other repos and sixteen in the updates sync.

### 15:00 ET

- Remove the `.search-*` class mention from the README, since the search site is deleted and its styles are gone from `kernel.css`.

## 2026-12-27

### 14:30 ET

- Delete the search repository and site `search.jao.life`. Remove the Search card and the Search footer link, update the Updated date to December 27, 2026, bump the page cache to `jao-page-v46` and update the README.

## 2026-12-26

### 19:40 ET

- Change the Search card text to say it searches the MCU film lineup, bump the page cache to `jao-page-v45` and update the README.

### 18:25 ET

- Move search to its own site and repo at `search.jao.life`. Remove the search box, its clear button, `/` chip and script from the link page, keep the filter chips, add a Search link card and footer link, update the Updated date to December 26, 2026, bump the page cache to `jao-page-v44` and update the README.

## 2026-12-24

### 20:56 ET

- Restore the Storyline card text to say 4:5 safe zone and bump the page cache to `jao-page-v43`, to match the Storyline 4:5 feed post.

### 20:43 ET

- Change the Storyline card text to say 3:4 safe zone and bump the page cache to `jao-page-v42`, to match the Storyline 3:4 feed post.

### 20:24 ET

- Change `storyline.jao.life` from a 4:5 feed post to a 4:3 feed post, update the Storyline card text to say 4:3 safe zone, and bump the page cache to `jao-page-v41`.

### 18:20 ET

- Move the shared helper script to `js.jao.life` and load it as `https://js.jao.life/site.js?v=1`. Allow `https://js.jao.life` in the content security policy, keep the same address in `sw.js`, bump the cache to `jao-page-v40` and update the README.

### 18:05 ET

- Make the `storyline.jao.life` preview panel on wide screens only as wide as the stage and its padding, centered in its column, so it no longer leaves empty dark space around the stage. Update the shared `.page-storyline` styles in `css.jao.life/kernel.css`, load the shared stylesheet as `kernel.css?v=6` and bump the Storyline cache to `storyline-v7`. Update the Storyline and css READMEs.

### 16:45 ET

- Make the `storyline.jao.life` layout more compact: a smaller masthead and title, studio bar, starter cards, editor, preview, downloads and shelf, with tighter gaps and padding. Update the shared `.page-storyline` styles in `css.jao.life/kernel.css`, load the shared stylesheet as `kernel.css?v=5` and bump the Storyline cache to `storyline-v6`. Update the Storyline and css READMEs.

### 11:03 ET

- Fix the Storyline masthead title size so the new large serif title shows on phones, shrink the editor heading on small screens, load the shared stylesheet as `kernel.css?v=4` and bump the Storyline cache to `storyline-v5`.

### 10:58 ET

- Give `storyline.jao.life` a clearly new look: an ink masthead with a large serif title, studio bar and intro, a warm paper backdrop, an ink preview panel, cream editor and shelf cards, serif headings and field labels, round platform buttons, pill controls and a lime main download button. Update the shared `.page-storyline` styles and colour tokens in `css.jao.life/kernel.css`, the Storyline markup, manifest and meta theme colours, load the shared stylesheet as `kernel.css?v=3` and bump the Storyline cache to `storyline-v4`. Update the Storyline and css READMEs.

### 10:03 ET

- Load the Storyline shared stylesheet as `css.jao.life/kernel.css?v=2` and bump the Storyline cache to `storyline-v3`, so browsers show the new studio look at once instead of a cached copy. Update the Storyline README.

### 09:29 ET

- Give `storyline.jao.life` a new studio look: soft gradient backdrop, rounded cards, pill controls, restyled fields, platform icons, swatches and download buttons, and a preview that stays in view on wide screens. Update the shared `.page-storyline` styles and colour tokens in `css.jao.life/kernel.css`, the Storyline meta theme colours, and bump the Storyline cache to `storyline-v2`. Update the Storyline and css READMEs.

### 09:05 ET

- Rename the Frame tool to Storyline at `storyline.jao.life` and the repo `john0ogletree/frame` to `john0ogletree/storyline`. Update its title, text, file name (`storyline.js`), local storage keys, cache name (`storyline-v1`) and README. The old `frame.jao.life` links stop working.
- Update the Storyline card on jao.life with the new link and favicon, update `sitemap.xml`, and bump the page cache to `jao-page-v39`. Update the README.
- Move the icons, share card and screenshots from `media.jao.life/frame/` to `media.jao.life/storyline/` in the `media` repo, update its index and README, and bump its cache to `media-page-v34`.
- Rename the shared stylesheet hooks in `css.jao.life/kernel.css` from `.page-frame` to `.page-storyline` and `.motion-off-frame` to `.motion-off-storyline`, and update the css README.
- Change the `updates` repo sync source from `frame` to `storyline` and update its README.

### 08:56 ET

- Add a changelog check to `.github/workflows/signal-updates.yml` in this repo and in the ten child repos with a changelog: banner, calc, check, css, frame, midnight, privacy, resume, review and video. The workflow now runs on every push to `main`. If a push changes a site file (any file except `.github/`, `README.md` and `CHANGELOG.md`), the check fails unless `CHANGELOG.md` also gets a new `### HH:MM ET` block. It sends the dispatch only when `CHANGELOG.md` changed. On a first push or a force push, it prints a warning and skips the check.
- Update the template in `templates/signal-updates.yml` in the `updates` repo and update the README.

### 06:46 ET

- Make `updates.jao.life` build itself from the repo changelogs. A workflow in the `updates` repo, `.github/workflows/sync-updates.yml`, reads each source `CHANGELOG.md` every 15 minutes and on a repository dispatch, adds new time blocks to the page, rebuilds `feed.xml` with the newest 75 blocks, updates the footer date and bumps the `updates-page-v21` cache when something changes.
- Add `.github/workflows/signal-updates.yml` to this repo and to the ten child repos with a changelog: banner, calc, check, css, frame, midnight, privacy, resume, review and video. A change to `CHANGELOG.md` on `main` sends a repository dispatch named `changelog-updated` to the `updates` repo. The instant signal needs the `UPDATES_DISPATCH_TOKEN` secret in each repo; without it the workflow prints a warning and the 15-minute sync still runs. Update the README.

### 05:42 ET

- Remove every submodule link from this repo: delete the thirteen `repos/` entries, the `.gitmodules` file and the workflow at `.github/workflows/update-submodules.yml`. The thirteen child repos stay as separate repos, with no pointer in this repo. Update the README for the separate repos.

### 05:32 ET

- Add a Picture control to `frame.jao.life`: add an image with your post, up to 20 MB. The picture shows whole in a rounded box above the words inside the 4:5 safe zone, and the words shrink to fit below it. The picture stays on the device and is not saved in the draft, My look or the shelf. Update the Updated date on `frame.jao.life` to December 24, 2026 and bump its page cache to `frame-v27`.

### 05:06 ET

- Move pointer updates to one workflow in this repo, `.github/workflows/update-submodules.yml`. It now runs every five minutes, and can still be started by hand. It uses only the built-in token of this repo.
- Remove the workflow `.github/workflows/update-root-submodule.yml` from all thirteen child repos, remove the `ROOT_DEPLOY_KEY` secret from each child repo, and delete the deploy key "Submodule pointer updates" in this repo. The same private key is no longer saved in any child repo. Update the README.

### 04:58 ET

- Make the child workflow at `.github/workflows/update-root-submodule.yml` fail when this repo has no `repos/<name>` submodule entry, so a wrong folder name cannot add a new pointer by mistake.
- Add a daily run at 11:23 UTC (6:23 ET) to `.github/workflows/update-submodules.yml`. If a run fails, the workflow opens an issue titled "Submodule pointer update failed" with a link to the run log, or adds a comment to the open issue if there is one. Update the README for both workflows.

### 04:10 ET

- Add a workflow at `.github/workflows/update-root-submodule.yml` to each of the thirteen child repos. When `main` changes in a child repo, it moves that repo's `repos/` pointer in this repo right away. It uses the deploy key "Submodule pointer updates" in this repo; the private key is the `ROOT_DEPLOY_KEY` secret in each child repo.
- Remove the 15-minute schedule from `.github/workflows/update-submodules.yml`, so it now runs only on a manual run. Update the README for both workflows.

### 03:55 ET

- Add a GitHub Actions workflow at `.github/workflows/update-submodules.yml` that moves the thirteen `repos/` submodule pointers to the latest commit on each child repo's `main` branch. It runs every 15 minutes and can be started by hand. Update the README for the workflow.

### 03:50 ET

- Add the other thirteen repos as git submodules under `repos/`: `banner`, `calc`, `check`, `css`, `frame`, `media`, `midnight`, `privacy`, `resume`, `review`, `Tip`, `updates` and `video`. Update the README for the submodules and the clone and update steps.

### 00:48 ET

- Remove the optional `date` field from `review.jao.life`: no date on cards or review pages, no month headings, no reviews-by-year line, no `datePublished` in the Review data and no date sorting. The default sort is now Title A–Z, then Highest rated and Lowest rated. Bump the review cache to `review-page-v18`.

### 00:42 ET

- Fix the share, copy and image links on the review pages of `review.jao.life`, so each link has one slash, as in `https://review.jao.life/r/frasier-1993-2004/`. Bump the review cache to `review-page-v17`.

### 00:29 ET

- Add a static page for each review on `review.jao.life` at `r/frasier-1993-2004/` and `r/avengers-doomsday-2026/`. Each page has the review title, summary, cover picture and Review data in its HTML, so a shared review link shows the review card. Links and share buttons now use these pages, and `review.html?slug=` still works. Bump the review cache to `review-page-v16`.
- Add `sitemap.xml` and `robots.txt` to `review.jao.life`. Give each review feed item a link to its page and a `pubDate`. Show part scores with one decimal place, so `1.0` reads "1.0 / 5".
- Update the Updated date on `review.jao.life` to December 24, 2026.

## 2026-12-23

### 22:25 ET

- Add part scores to the Frasier and Avengers: Doomsday reviews on `review.jao.life`, so the Score by part table shows on both review pages. Bump the review cache to `review-page-v15`.

### 21:45 ET

- Fix the kind headings on the Best of page on `review.jao.life` and bump the review cache to `review-page-v14`.

### 21:40 ET

- Add text size buttons, reading time, a reading progress bar, previous and next review links, related reviews, a spoiler fold, sort chips, a 4 stars and up filter, a `/` search key chip, a Clear search button, reviews-by-year and month headings, Copy review and Share image buttons, card Share buttons, a listening outline, the Best of page at `best.html`, the RSS feed at `feed.xml`, optional part scores, Review structured data and print styles to `review.jao.life`.
- Add the matching `.page-review` styles to `css.jao.life/kernel.css` and bump the review cache to `review-page-v13`.

### 21:25 ET

- Add a Listen to review button in the review title row on `review.jao.life`, beside the Share this review button. It reads the review aloud with the browser's built-in speech voice, with no network request from the site, and hides on a browser with no speech. Bump the review cache to `review-page-v12`.

### 21:20 ET

- Put the review title and the Share this review button in one row at the top of each review article on `review.jao.life`.
- Add `.review-article-title-row` in `css.jao.life/kernel.css` and bump the review cache to `review-page-v11`.

### 21:15 ET

- Move the Share this review button to the top of each review article on `review.jao.life`, above the title.
- Move the `.review-article-share` row in `css.jao.life/kernel.css` to match and bump the review cache to `review-page-v10`.

### 20:40 ET

- Add a Share this review button at the end of each review article on `review.jao.life`. It shares the review link and title, with a copy fallback.
- Add `.review-article-share` styles under `.page-review` in `css.jao.life/kernel.css` and bump the review cache to `review-page-v9`.

### 20:00 ET

- Add cover art for the Frasier review at `media.jao.life/review/covers/frasier.jpg` (1200 × 675), from a cast photo of the show. List it on media.jao.life and keep it in the media offline cache. Bump the media cache to `media-page-v33` and update the media Updated date to December 23, 2026.
- Show the cover on the Frasier review card and page on review.jao.life, and bump the review cache to `review-page-v8`.

### 19:55 ET

- Add a TV review of `Frasier` (1993–2004), rated 4.8 / 5, with the summary "The Golden Standard of the Sophisticated Farce", section headings and bullet lists, to review.jao.life.
- Update the Updated date on review.jao.life to December 23, 2026 and bump the review cache to `review-page-v7`.

## 2026-12-22

### 01:12 ET

- Move the Updates page and RSS feed into a new `updates` repo at updates.jao.life. The page is at the root of that site and the feed is at updates.jao.life/feed.xml. Remove `updates/` from this repo.
- Point the Updates card, the RSS link and the footer link on jao.life, the footers and 404 pages of every site, the sitemap and the README at updates.jao.life. Add updates.jao.life to the privacy policy.
- Add a web manifest, offline worker (`updates-page-v1`), 404 page, README and changelog to the updates repo. Bump the page caches: `jao-page-v38`, `calc-page-v16`, `origin-checker-v34`, `frame-v24`, `media-page-v32`, `midnight-page-v12`, `privacy-page-v28`, `resume-page-v16`, `review-page-v6`, `video-v19`. Update the Updated dates to December 22, 2026.

### 00:22 ET

- Remove the date from the Avengers: Doomsday review on review.jao.life, make the review `date` field optional, and bump the review cache to `review-page-v5`.
- Update the Updated date on review.jao.life, jao.life and the Updates page to December 22, 2026, update the READMEs, and bump the jao.life page cache to `jao-page-v37`.

## 2026-12-21

### 23:58 ET

- Remove the "How I review" box from review.jao.life and delete the unused `.page-review .review-note` rules from `css.jao.life/kernel.css`.
- Bump the review cache to `review-page-v4` and update the review README and changelogs.

### 23:45 ET

- Add cover image support to review.jao.life: a review can set `cover` to a URL on `media.jao.life`. The card and the top of the review show it in a 16:9 frame.
- Add cover art for Avengers: Doomsday at `media.jao.life/review/covers/avengers-doomsday.jpg`, list it on media.jao.life and keep it in the media offline cache. Bump the media cache to `media-page-v31`.
- Add `.review-card-cover` and `.review-article-cover` styles to `css.jao.life/kernel.css`. Bump the review cache to `review-page-v3` and update the review repo README and changelogs.

### 23:25 ET

- Add the first review to review.jao.life: the movie `Avengers: Doomsday`, rated 1.3 / 5, with the summary "How to Dismantle a Legacy in Real Time", section headings, bullet lists and a spoiler note at the top.
- Let review ratings have one decimal place, show the review summary under the title, and show section headings and bullet lists in the review body. Add `.review-article-summary`, heading and bullet list styles to `css.jao.life/kernel.css`.
- Bump the review cache to `review-page-v2` and update the review repo README, css README and changelogs.

### 15:20 ET

- Add a new `review` repo and the review site at `review.jao.life` for movie, TV, book, game and music reviews. It has a review list with search and category filter chips, a single review page at `review.html?slug=`, an empty state until the first review is added, the shared footer, banner, tip card, theme switch, 404 page, web manifest and offline worker. The reviews live in `reviews.js` in that repo.
- Add Reviews page styles to `css.jao.life/kernel.css` and a review favicon, app icons and share card at `media.jao.life/review/`. List them on media.jao.life and bump its cache to `media-page-v30`.
- Add a Reviews card to jao.life, list the new repo in the README, add `review.jao.life` to `sitemap.xml`, and cover it in the privacy policy. Bump the privacy cache to `privacy-page-v27` and the jao.life page cache to `jao-page-v36`.
- Update the Updated date on the media page and the privacy policy to December 21, 2026.

### 14:45 ET

- Add a Christmas countdown to the banner strip. From 1 December to 25 December the strip shows a line above the Android notice, such as `Christmas is in 4 days, 5 hours, 14 minutes`. It updates every 30 seconds, shows `Merry Christmas` on 25 December, and hides outside December. Add `.jao-banner-count` to `css.jao.life/kernel.css`.
- Update the Updated date on jao.life, the Updates page and the README to December 21, 2026, and bump the jao.life page cache to `jao-page-v35`.

## 2026-12-20

### 22:10 ET

- Add a contact bar to jao.life under the Resume card: an Email me link to the public email address and a Copy email button that copies it and flashes Email copied.
- Add an Updates card to jao.life and a public Updates page at jao.life/updates/ built from this changelog file: every day and time block, newest first, with a link to the RSS feed. Add updates/feed.xml (RSS 2.0) and an RSS link in the head of jao.life and the Updates page.
- Add filter chips above the link cards on jao.life: All, Projects, Social and Support. The chips work together with the search box, and each card now has a data-group.
- Add a shared footer to jao.life and every site: an About this site note, an Updated December 20, 2026 line, links to jao.life, Updates and the privacy policy, and an Auto, Light and Dark theme switch. The switch is part of the shared site script at css.jao.life/site.js and saves the choice in this browser only, under jao-theme in local storage.
- Add Share this page buttons (native share sheet with a copy link fallback) to frame.jao.life, midnight.jao.life, video.jao.life, media.jao.life and tip.jao.life.
- Add 404.html to jao.life and every site, using the shared not-found page from css.jao.life.
- Add robots.txt and sitemap.xml to jao.life, with the sitemap listing jao.life, Updates and every site.
- Add a Person entry in JSON-LD to jao.life and resume.jao.life, with the name, job title, public email and social links.
- Make tip.jao.life a real page: title, description, share card and a how-to page with three steps and a Send a tip button that opens the tip dialog. Add media/tip/og.png as its 1200 x 630 share card and list it on media.jao.life.
- Add Save as PDF, Copy email and an Open to work line to resume.jao.life. Add a paragraph about the saved theme choice to privacy.jao.life. Add the About note, updated date and footer to check.jao.life, calc.jao.life, frame.jao.life, midnight.jao.life, video.jao.life, media.jao.life and tip.jao.life, and the link home that check, resume and Tip were missing.
- Bump the page caches: jao-page-v34, resume-page-v15, privacy-page-v26, origin-checker-v33, calc-page-v15, frame-v23, midnight-page-v11, video-v18, media-page-v29. Tip has no service worker.
- Add shared page pieces to css.jao.life: manual light and dark theme overrides in kernel.css, .site-foot, .theme-switch, .site-btn, .filter-chip, .contact-bar, .error-page and .updates-page, plus site.js for the theme switch, copy, share and print buttons, and the shared 404.html.
- Every page loads one small shared script from css.jao.life and allows it in its content security policy. The pages still have no cookies, no accounts, no tracking and no build step.

### 19:51 ET

- Make the Tip repo fully vanilla: delete `package.json` and the jsdom tests, so there is no npm, no build step and no server. The widget is still one plain script, `tip.embed.js`, loaded with one script tag.
- Update the Tip README: drop the Tests section and note that the files are plain static files.

### 19:43 ET

- Make the backdrop behind the tip dialog much lighter, so the page it sits on stays visible: a 10% tint in both themes and no blur. The dialog keeps its solid surface, border and shadow.
- Bump the tip widget to version `4.0.1`.

### 19:37 ET

- Restructure the tip dialog on tip.jao.life into a sheet: a fixed header with the accent mark, title, step subtitle, Light/Dark and Close; a scrolling body; and a sticky footer that keeps the live summary ("Send $15 with PayPal") and the main button in view. The form step puts the amount presets and the custom field in one block with a large amount readout, and shows the payment methods as tiles with monogram marks beside the selected handle. Continue opens a handoff step (handle or BIP21 URI, Copy, Back and Open) in place of the old panel, and the theme and Close buttons stay in the header.
- Use the lime and deep green accent colours in the dialog, keep text at 12 px or larger and every control at 44 px or larger, and fit the dialog to 240 px wide phones and short screens without sideways scroll.
- Bump the tip widget to version `4.0.0`; add `tests/modal.test.js` for the amount, method, handoff and theme behaviour, and update the Tip README.

### 18:55 ET

- Review and simplify the Frame creator space script: share one look clean-up helper across the draft, My look and the shelf, apply starter cards and shelf posts through the same look helper, reuse the shelf save helper and remove an extra canvas redraw before a shelf thumbnail.
- Raise the phone context text in the Frame preview to the 12 px text floor, delete a duplicate CSS rule for it, and note the backdrop in the My look note.
- Refresh the frame.jao.life install screenshots from the live page for the larger context text. Bump the Frame page cache to `frame-v22` and the media page cache to `media-page-v28`.

### 18:48 ET

- Refresh the frame.jao.life install screenshots from the live page. They now show the creator space: the branded header, the studio bar, the starter cards, the preview switch and the Story 9:16 preview with a DAY 1 small label and matching highlight words, in the Night theme with the Instagram and TikTok icons. The phone picture shows the starter cards and the preview with the phone context and the 4:5 safe zone; the desktop picture shows the editor beside the preview. Both show the Send a tip card and the deadline banner at the bottom.
- Update the phone screenshot label in the Frame manifest and note the new screenshots in the media README.
- Bump the media page cache to `media-page-v27`.

### 10:46 ET

- Add a `/` key shortcut to the jao.life search box, with a small `/` chip inside the box on devices that have a keyboard and a mouse or trackpad. The chip hides while the box has text, and the shortcut does nothing while the visitor types in a field or holds a modifier key. Note the shortcut in the README and bump the page cache to `jao-page-v33`.

### 10:43 ET

- Refresh the jao.life pictures in the `media` repo from the live page: the six-phone and four-Android strips and the phone and desktop install screenshots. They now show the current link cards, without the Locked Phone card, with the new link card icons and the `/` chip in the desktop search box. The page pictures use a sans font that looks like the one on phones.
- Add the Video share card and favicon to the pictures page and the media offline cache.
- Note the refreshed pictures in the media README.

### 10:40 ET

- Redraw the remaining social link card icons in the `media` repo as the J ring around their mark: Bluesky, Instagram, Threads, TikTok, X and Twitch. GitHub and Facebook already use the J ring. Update the picture labels on the pictures page and the icon notes in the media README.
- Make every `favicon.ico` in the `media` repo one 32 × 32 image made from the same art as its `favicon.svg`.
- Make the gold wreath in the Frame icon a little bolder so it reads at small sizes, and redraw Frame's icon, app icons and share card from it.
- Add a table of every icon and card file to the media README.
- Bump the media page cache to `media-page-v26`.

### 10:24 ET

- Redraw the Facebook link card icon in the `media` repo as the J ring around a disc with the f mark. Update the picture label on the pictures page, and bump the media page cache to `media-page-v25`.

### 10:21 ET

- Redraw the GitHub link card icon in the `media` repo as the J ring around a diamond with three connected dots, in place of the cat mark. Update the picture label on the pictures page, and bump the media page cache to `media-page-v24`.

### 10:20 ET

- New icons and share card for Frame in the `media` repo: the J ring now holds a laurel wreath around a sunny hill landscape, in place of the phone frame, and the share card shows the mark in a white tile next to the title. Update the Frame favicon description on the pictures page and in the media README, and note the new icons in the `frame` README and changelog. Bump the media page cache to `media-page-v23`.

### 09:54 ET

- Remove the Help Replace a Locked Phone GoFundMe card. Bump the page cache to `jao-page-v32`.

### 09:50 ET

- Add a Video player card for `video.jao.life` with the site favicon and the Android 9 Pie badge. Bump the page cache to `jao-page-v31`.

## 2026-12-19

### 23:48 ET

- Use colon responsive class names on the link page and the shared banner script, such as `max-w-240:hidden`, `print:hidden`, `motion-reduce:hide` and `can-hover:hover-bg-key-hover`. The page and banner look the same. Bump the page cache to `jao-page-v30`.

### 23:05 ET

- Share more duplicate utility classes in `css.jao.life/kernel.css`, so the link page uses fewer class names and the shared stylesheet is smaller. The page looks the same. Bump the page cache to `jao-page-v29`.

### 22:08 ET

- Share duplicate utility classes in `css.jao.life/kernel.css`, so the link page uses fewer class names and the shared stylesheet is smaller. The page looks the same. Bump the page cache to `jao-page-v28`.

### 21:49 ET

- Go back to one global utility-first stylesheet. Remove the local `page.css` file and load all page styles as utility classes from `css.jao.life/kernel.css`. Remove the page's own stylesheet from the content security policy and the service worker cache. Bump the page cache to `jao-page-v27`.

### 20:47 ET

- Move the link-in-bio page styles into a local `page.css` file loaded after the shared `kernel.css`, so the shared stylesheet stays small for every site. Allow the page's own styles in the content security policy. Bump the page cache to `jao-page-v26`.

### 20:15 ET

- Publish the vanilla video player utility at video.jao.life: one script tag and a `data-player` attribute build custom controls for any video, with captions, speed, picture in picture, fullscreen and keyboard shortcuts. Add the demo page, its icons and share card in the media repo, the `.page-video` page styles in the css repo, and list the repo in the README.

### 19:30 ET

- Show the time of every changelog in Eastern Time (Augusta, Georgia) instead of UTC. Past entries keep their order and text, and dates follow the new local time.

### 19:10 ET

- Add a close and reload warning to Frame when the update field has text, so an update is not lost by accident now that the update text is not saved in the draft. Bump the Frame page cache to `frame-v15`.

### 18:55 ET

- Stop saving the Frame update text in the local draft, so the update field is empty when the visitor comes back. All other draft settings stay the same, and an older saved update text is removed when the page loads. Bump the Frame page cache to `frame-v14`.

### 18:10 ET

- Refresh the frame.jao.life install screenshots from the live page. Both now show the Send a tip card and the deadline banner at the bottom.
- Note the tip card and banner in the media README and bump the media page cache to v22.

### 18:00 ET

- Add the tip card and the deadline banner to Frame. The banner sits under the tip card, the tip dialog loads only when the card is tapped, and the page keeps clear space at the end for the dock. Bump the Frame page cache to `frame-v13`.
- Clear the Frame banner's saved hide choice on each visit in the Frame service worker, so the strip shows again.
- Add the tip card colour aliases, the end space for the dock and the white banner text rules for Frame in `css.jao.life/kernel.css`, and note them in the css changelog.

### 13:02 ET

- Add a Share 9:16 PNG button to Frame. On phones that can share files, it opens the phone's Share menu with the story image, so it is easy to save to Photos. On browsers that cannot share files, the Share button stays hidden and the Download buttons remain the fallback. Bump the Frame page cache to `frame-v12`.
- Add `.page-frame .download[hidden]` to `css.jao.life/kernel.css` so the Share button stays hidden there, and note it in the css changelog.

### 12:10 ET

- Add per-icon usernames to Frame: tick Different username for an icon to show a username field for each selected icon, up to 40 characters. An empty field uses the footer text. Icons with their own username draw as an icon and username pair after the icons that share the footer, and the footer wraps to more lines when it does not fit one line. Keep the usernames and the box in the draft, and bump the Frame page cache to `frame-v11`.
- Add `.page-frame .field[hidden]` and `.page-frame .handle-fields` styles in `css.jao.life/kernel.css`, and note them in the css changelog.
- Refresh the frame.jao.life wide install screenshot from the live page. It now shows the Different username for an icon box.
- Note the box in the media README and bump the media page cache to v21.

### 11:47 ET

- Add YouTube, Snapchat, LinkedIn and Website icons to the Frame footer, for 12 platform icons in all. Keep a footer with many icons and a long text inside the 88 px side padding. Bump the Frame page cache to `frame-v10`.
- Refresh the frame.jao.life wide install screenshot from the live page. It now shows the 12 platform icon buttons in two rows.
- Note the wider platform row in the media README and bump the media page cache to v20.

### 01:46 ET

- Show a short note under the Frame update field when the fitted text is so small that it is hard to read in the image. The note hides again when the text fits larger. Bump the Frame page cache to `frame-v9`.

### 01:16 ET

- Refresh the frame.jao.life install screenshots from the live page. The editor now shows the character count, with no long text box.
- Bump the media page cache to v19.

### 01:14 ET

- Remove the Frame character limit and the long text box. Frame now shrinks the text until every line fits the 4:5 safe zone, so no line is cut. Bump the Frame page cache to `frame-v8`.

### 01:04 ET

- Keep Frame updates with many line breaks inside the 4:5 safe zone: the text shrinks to 12 px, then lines that still do not fit end with an ellipsis and a note says how many lines fit.
- Turn on the Frame long text box by itself when a paste takes the update past 500 characters. Bump the Frame page cache to `frame-v7`.

## 2026-12-18

### 23:46 ET

- Refresh the frame.jao.life install screenshots from the live page. The editor now shows the Allow more than 500 characters box.
- Bump the media page cache to v18.

### 23:45 ET

- Add an Allow more than 500 characters box to Frame. It raises the update limit to 2,000 characters and lets the text shrink to 20 px to stay in the 4:5 safe zone.
- Bump the Frame page cache to `frame-v6`.

### 23:38 ET

- Refresh the frame.jao.life install screenshots from the live page. The Theme row now shows the six swatches, including Remembrance.
- Bump the media page cache to v17.

### 23:37 ET

- Add the Remembrance theme to Frame: deep slate with soft ivory text and a candle-gold accent, with its swatch in the Theme row.
- Put the swatch colours in `css.jao.life/kernel.css` under `.page-frame`, note the theme in the css changelog, and bump the Frame page cache to `frame-v5`.

### 23:27 ET

- Refresh the frame.jao.life install screenshots from the live page. They now show two platform icons, Instagram and TikTok, before the footer handle.
- Note the two icons in the media README and bump the media page cache to v16.

### 23:25 ET

- Let Frame show more than one platform icon before the footer text: tap the platform buttons to add or remove icons, and use None to clear them.
- Bump the Frame page cache to `frame-v4`.

### 23:16 ET

- Refresh the frame.jao.life install screenshots from the live page. They now show the platform icon row and the Instagram icon before the footer handle.
- Note what the Frame screenshots show in the media README and bump the media page cache to v15.

### 23:14 ET

- Add platform icons to the Frame footer: Instagram, TikTok, X, Threads, Facebook, Bluesky, GitHub and Twitch, or none. The icon draws on the canvas before the footer text, or alone.
- Put the Frame platform icon button styles in `css.jao.life/kernel.css` under `.page-frame`, note them in the css README and changelog, and bump the Frame page cache to `frame-v3`.

### 17:01 ET

- Move the Frame page styles into `css.jao.life/kernel.css` under `.page-frame`, and load them from there instead of a local stylesheet.
- Note the Frame styles in the css README and changelog, and bump the Frame page cache to `frame-v2`.

### 16:50 ET

- Refresh the frame.jao.life install screenshots from the live page on a phone and a desktop.
- Note what the Frame screenshots show in the media README and bump the media page cache to v14.

### 16:43 ET

- Add a Frame link card for frame.jao.life, with the Frame favicon and the Android 8.0 Oreo badge.
- List the frame repo in the README and bump the page cache to v25.
- Add Frame's share card, favicon and app icons to the pictures page and README, and bump the media page cache to v13.

### 13:25 ET

- Refresh the jao.life phone pictures, media page pictures and manifest screenshots for the new link-in-bio layout.
- Note the new layout in the media README and bump the media page cache to v12.

### 13:18 ET

- Restructure the page as a single-column link-in-bio: a profile header with a round avatar, a featured Resume button, a pill-shaped search box and stacked link buttons.
- Move the Android release badges beside the link titles and make the favicon tiles larger.
- Update the manifest colours and desktop screenshot label for the new layout.
- Bump the page cache to v24.

### 13:05 ET

- Add a favicon tile to the Resume lead card, with the same light and dark tile style as the link cards.
- Bump the page cache to v23.

### 12:58 ET

- Show local favicon tiles on the remaining link cards: GoFundMe, Chuffed, GitHub, Bluesky, Facebook, Instagram, Threads, TikTok, X and Twitch.
- Bump the page cache to v22.

### 12:19 ET

- Show the site favicon on the Resume, Origin Checker, Calculator and Midnight cards.
- Bump the page cache to v21.

### 11:49 ET

- Switch the SVG tab icon to a dark tile with white art in dark mode.

### 03:16 ET

- Use the new John Ogletree branded favicon, ICO fallback and app icons.
- Mark the 192 px app icon as maskable too.

### 02:11 ET

- Remove the Substack card for now.
- Bump the page cache to v20.

### 02:08 ET

- Remove the Patreon card for now.
- Bump the page cache to v19.

## 2026-12-17

### 20:55 ET

- Add a small ICO favicon fallback for old browsers, bookmarks and crawlers.
- Bump the page cache to v18.

### 20:04 ET

- Match the home screen and Apple touch icons to the new black J mark favicon.

### 19:29 ET

- Set a 12px floor on the small text, so the badges, link notes and banner stay legible on phones.
- Make the privacy link 48px tall, so it meets the tap target rule.

### 19:18 ET

- Remove the faded look from the Android version text in the link badges, so it meets the contrast rule in light mode.
- Bump the page cache to v17.

### 19:05 ET

- The page now fills the screen at every width, and its text, spacing and padding scale with the screen.
- Open the page offline from a link with extra text or the index.html path.
- Bump the page cache to v16.

### 18:42 ET

- Add phone and desktop screenshots to the web manifest, so the install prompt shows a preview of the page.

### 18:34 ET

- Add a web manifest and app icons, so the page can be added to a phone home screen and open full screen.
- Allow the manifest in the content security policy.
- Bump the page cache to v15.

### 17:53 ET

- Add the Midnight card for `midnight.jao.life` with the Android 7.0 Nougat badge.
- List the `midnight` repo in the README.
- Bump the page cache to v14.

### 17:28 ET

- Remove the Scam Checker card and the `scam` repo entry for now.
- Bump the page cache to v13.

### 14:55 ET

- Add the Scam Checker card for `scam.jao.life` with the Android 7.0 Nougat badge.
- List the `scam` repo in the README.
- Bump the page cache to v12.

### 14:38 ET

- Load the tab icon from `media.jao.life/jao/favicon.svg` instead of an inline data URL.
- Allow `media.jao.life` in the content security policy for images.
- Bump the page cache to v11.

### 14:15 ET

- Remove the data repo and its shared script. Restore the local Privacy policy footer link.
- Remove data.jao.life from the content security policy and stop caching the shared data files.
- Bump the page cache to v10 so open tabs reload without the shared footer.

### 13:32 ET

- Use the global footer from data.jao.life and remove the local footer link.
- Bump the page cache to v9 so open tabs reload with the new footer.

### 13:13 ET

- Remove the `.gitignore` files from the root repo and `Tip`.

### 13:10 ET

- Remove all git submodules from this repo and the site repos.
- Remove the workflows that moved submodule pointers.
- Update the README for the nine separate repos and ignore their local folders.

## 2026-12-15

### 20:11 ET

- Add the Calculator card for `calc.jao.life` with the next release badge.
- Make sure the search box finds the new card by its name, description and link.

### 20:06 ET

- Add the `calc` repo as the ninth git submodule at `calc/`, for the private calculator at `calc.jao.life`.
- Add the root pointer workflow to `calc` and rotate the deploy key used by all nine child repos.
- Update the README for the ninth repo and the new `git add` list.

### 19:32 ET

- Add `.github/workflows/update-peer-submodules.yml` to `check`, `privacy`, `resume` and `media`, so their submodule pointers move when the linked repo changes.
- Skip pointer-only commits in the new workflows, so the links do not update each other in a loop.
- Add write deploy keys for the four site repos and store them as repo secrets: `CHECK_DEPLOY_KEY` in `privacy`; `PRIVACY_DEPLOY_KEY` in `check` and `resume`; `RESUME_DEPLOY_KEY` in `privacy` and `media`; and `MEDIA_DEPLOY_KEY` in `resume`.
- Describe the automatic peer updates and the loop guard in the README.

## 2026-12-16

### 14:19 ET

- Add the Tip repo as a git submodule, so the root links to all eight child repos.
- Add peer submodules to the site repos: `check` points to `privacy`; `privacy` points to `check` and `resume`; `resume` points to `privacy` and `media`; and `media` points to `resume`.
- Add the root pointer workflow to `Tip` and rotate the deploy key used by all child repos.
- Update the README for the new submodules and repo count.

### 14:06 ET

- Move a submodule pointer as soon as its repo changes, using a workflow in that repo and a deploy key.
- Keep the root workflow for manual runs instead of the hourly check.
- Describe the automatic update in the README.

### 13:50 ET

- Add an hourly GitHub Actions workflow that points each submodule at the latest commit on its `main` branch.
- Track `main` for each submodule and add update steps to the README.

### 13:44 ET

- Add the banner, check, css, data, media, privacy and resume repos as git submodules.
- Describe the submodules and how to clone them in the README.

### 13:38 ET

- Load the renamed shared stylesheet, `kernel.css`, and bump the page cache to v8 so open tabs reload with it.

### 13:33 ET

- Keep clear space above the bottom dock at 240 px wide and below, so the banner no longer covers the Privacy policy footer link.
- Note the clear footer space in the README.

### 11:58 ET

- Cap the page at 1600 px and centre it on wide screens, and note that in the README.
- Bump the page cache to v7 so open tabs reload with the new layout.

### 07:21 ET

- Remove the picture tool, the frames folder and the 22 framed pictures from the media repo.
- Update the media index and README to keep only the remaining phone and print pictures, and note that the pictures are static with no rebuild tool.
- Remove the device picture links and rename the README heading to "Screen sizes".

### 05:40 ET

- Remove the five group headings from the link list. Search now matches only card text and links.

### 05:08 ET

- Load the footer link from the shared data file at data.jao.life.
- Allow data.jao.life in the content security policy and keep the shared data files for offline use in the service worker.

### 04:44–05:05 ET

- Link to the privacy policy at privacy.jao.life in the footer.

### 04:10–04:20 ET

- Add a content security policy, a no-referrer policy, a colour-scheme meta and an inline tab icon.
- Use noreferrer on every outbound link, remove unused preconnects and update the README.

### 03:31–03:53 ET

- Reload open tabs when a new service worker replaces an old cached page, so old class names never show without styles.
- Check the banner styles on the live page, then remove the live check script and keep the site free of terminal-only files.

### 00:26–00:29 ET

- Use utility classes on the page.
- Add a live style check script for the live pages.

## 2026-12-15

### 23:34–23:46 ET

- Load styles from the shared stylesheet at css.jao.life and remove version parameters from links and scripts.
- Ask the network for the shared stylesheet on each visit, with the stored copy for offline use.

## 2026-12-14

### 15:09–15:24 ET

- Load the rolling banner and show the strip again on each visit.

### 14:16–14:58 ET

- Serve the banner from banner.jao.life and load the EAS notice strip with one script tag.
- Fetch the banner after the page load.
- Show the saved page at once on a repeat visit.
- Describe the banner repo in the README and remove the countdown page note.

## 2026-12-13

### 12:09–12:43 ET

- Adjust preconnects to the jao.life pages and drop unused ones.
- Load the tip script on the first tap of the tip card.

### 11:38–11:58 ET

- Add the picture rebuild workflow and its README note, then remove the workflow again.

### 10:13–10:33 ET

- Add the Origin Checker card and keep the release badges in order.
- Say the screenshots are drawn in a browser, not in Firefox.

## 2026-12-11

### 19:46–19:51 ET

- Serve every image from the media repo.
- Keep only the page, its files and the README.

### 16:20–16:44 ET

- Move the deadline words to the past once the date is here.
- Add the favicon.

## 2026-12-10

### 22:31 ET

- Warm the deadline bar as its date comes.

### 20:27–21:50 ET

- Scale text with the screen below 600px for small screens and watches.
- Keep the deadline notice and dock compact on short screens.
- Add watch, TV, phone and Android screenshots to the README, using pictures from media.jao.life.

### 18:41 ET

- Add a README with screenshots of the page.

### 16:32–16:55 ET

- Add the resume link card and order the Android badges.
- Alphabetise the cards.
- Put the resume first, add a share card, and support light mode.

### 12:41–13:36 ET

- Ask the host if the page changed before showing the stored copy.
- Set the browser bar colour to the page background.
- Add the Android deadline notice and scrolling strip.
- Turn the tip button into a small card and put it in a bottom dock with the deadline strip.
- Keep the page end clear of the dock and adjust short screens.

### 10:01–10:25 ET

- Drop the Translations card and remove the dead translate menu and engine loader.

## 2026-12-08

### 20:52–22:47 ET

- Cache translation packs, check them for new versions, and drop duplicate pack copies.

## 2026-12-09

### 12:06–16:35 ET

- Check translation packs when they are used.
- Keep the page and translation engine in the service worker for slow or dead links.
- Keep the engine in browser storage, open the loqui connection early, and translate every word on the page.
- Improve language names and say when an untranslated language needs a connection.
- Add the Chuffed fundraiser.

## 2026-12-08

### 17:00–18:42 ET

- Answer typed search words from translation packs.
- Cache downloaded packs and keep the better answer when two arrive.
- State the browser-only rule for every repository.

### 16:44 ET

- Add the phone-replacement GoFundMe to Support.

## 2026-12-07

### 23:09–06:30 ET (ends next day)

- Fix the translate row loading guard and update engine pins.
- Let search match translated headings and typed words, and fetch the reverse pack on focus.
- Answer typed search words from the pack's word list.

### 20:25–22:44 ET

- Load the tip widget and pin its version.
- Give link cards a single column on phones and shrink the tip badge.
- Add the loqui translation menu and in-page translation, and load the engine without blocking the page.

### 15:32–17:08 ET

- Rework the tip widget and load it from tip.jao.life.
- Add the contributing conventions.

### 13:25–13:43 ET

- Add the first link page, CNAME and banner script.
- Remove unnecessary meta tags.
