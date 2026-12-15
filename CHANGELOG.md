# Changelog

Notable changes to jao.life. Dates are newest first.

## 2026-12-15

- Load styles from the shared stylesheet at css.jao.life and remove version parameters from links and scripts.
- Use utility classes on the page.
- Ask the network for the shared stylesheet on each visit, with the stored copy for offline use.
- Reload open tabs when a new service worker replaces an old cached page, so old class names never show without styles.
- Add and remove a terminal live-check script; keep the site free of terminal-only files.

## 2026-12-14

- Serve the banner from banner.jao.life and load the EAS notice strip with one script tag.
- Fetch the banner after the page load and show the strip again on each visit.
- Show the saved page at once on a repeat visit.

## 2026-12-13

- Add the Origin Checker card and keep the release badges in order.
- Load the tip script on the first tap of the tip card.
- Adjust preconnects and remove the picture rebuild workflow.

## 2026-12-12

- Serve every image from the media repo.
- Keep only the page, its files and the README.

## 2026-12-11

- Scale text with the screen below 600px for small screens and watches.
- Keep the deadline notice and dock compact on short screens.
- Warm the deadline bar as its date comes, and use past tense once the date has passed.
- Add watch, TV, phone and Android screenshots to the README, using pictures from media.jao.life.
- Add the favicon.

## 2026-12-10

- Put the resume first, add a share card, and support light mode.
- Add the resume link card and order the Android badges.
- Add the Android deadline notice and the bottom dock with the tip card.
- Ask the host if the page changed before showing the stored copy.
- Remove the Translations card and its engine loader.
- Add screenshots and README notes.

## 2026-12-09

- Keep the page and translation engine in the service worker for slow or dead links.
- Cache translation packs and check them for new versions.
- Improve translated search and language names.
- Add the Chuffed fundraiser.

## 2026-12-08

- Add the loqui translation menu and in-page translation with cached packs.
- Let search work with translated pages and typed words.
- Fix card layout on phones and update the tip widget.
- Add the phone-replacement GoFundMe.

## 2026-12-07

- Add the first link page, CNAME, banner script and tip widget.
- Add the contributing conventions.
