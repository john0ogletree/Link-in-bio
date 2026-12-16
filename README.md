# jao.life

My link page at [jao.life](https://jao.life).

## What this is

Two page files: `index.html` and `sw.js`. Its styles come from the shared stylesheet at `css.jao.life`, a utility-first file: base tokens and single-purpose classes that the pages put on their elements. There is no build step, no framework and no `package.json`. The notice banner at the bottom is a script from the `banner` repo, served at `banner.jao.life`. The page draws its tab icon inline. The share card is in the `media` repo, served at `media.jao.life`, at `jao/og.png`. The page sets no cookies, has no analytics and uses a content security policy. The footer link comes from the shared data file at `data.jao.life`, filled by a small script there. The tip dialog comes from the `Tip` repo, served at `tip.jao.life`.

The page has a search box that filters the cards as you type. It follows the light or dark setting of the device, and a service worker keeps the page and its shared files so it still opens on a slow or dead link. The worker also clears the banner's saved hide choice, so the strip shows again on each visit. When a new worker replaces an old one, it loads any open tab again once the old cache is gone, so a page with the old class names cannot stay on screen without its styles.

## Repositories

This repo links to the other nine repos as git submodules. Each one keeps its own history and sits in its own folder. The `.gitmodules` file lists each repo and its folder.

- `banner/` — [john0ogletree/banner](https://github.com/john0ogletree/banner), the deadline notice strip.
- `calc/` — [john0ogletree/calc](https://github.com/john0ogletree/calc), the private calculator at calc.jao.life.
- `check/` — [john0ogletree/check](https://github.com/john0ogletree/check), the Origin Checker at check.jao.life.
- `css/` — [john0ogletree/css](https://github.com/john0ogletree/css), the shared stylesheet at css.jao.life.
- `data/` — [john0ogletree/data](https://github.com/john0ogletree/data), the shared text at data.jao.life.
- `media/` — [john0ogletree/media](https://github.com/john0ogletree/media), the pictures at media.jao.life.
- `privacy/` — [john0ogletree/privacy](https://github.com/john0ogletree/privacy), the privacy policy at privacy.jao.life.
- `resume/` — [john0ogletree/resume](https://github.com/john0ogletree/resume), the resume at resume.jao.life.
- `Tip/` — [john0ogletree/Tip](https://github.com/john0ogletree/Tip), the tip dialog at tip.jao.life.

The site repos also link to each other with submodules: `check` has `privacy`; `privacy` has `check` and `resume`; `resume` has `privacy` and `media`; and `media` has `resume`. This repo stays the parent for all nine repos.

Each of `check`, `privacy`, `resume` and `media` has a workflow in `.github/workflows/update-peer-submodules.yml`. When `main` changes in one of these repos, its workflow moves its pointer in the repos that point to it:

- When `check` changes, its pointer in `privacy` moves.
- When `privacy` changes, its pointers in `check` and `resume` move.
- When `resume` changes, its pointers in `privacy` and `media` move.
- When `media` changes, its pointer in `resume` moves.

The workflow skips commits with the message "Update submodule pointers", so an automatic pointer update does not start another update around a loop. It uses these deploy keys: `PRIVACY_DEPLOY_KEY` in `check`; `CHECK_DEPLOY_KEY` and `RESUME_DEPLOY_KEY` in `privacy`; `PRIVACY_DEPLOY_KEY` and `MEDIA_DEPLOY_KEY` in `resume`; and `RESUME_DEPLOY_KEY` in `media`.

To get the folders with their files, clone with submodules:

```
git clone --recurse-submodules https://github.com/john0ogletree/Link-in-bio.git
```

If the repo is already cloned, run `git submodule update --init --recursive`.

Each of the nine repos has a workflow in `.github/workflows/update-root-submodule.yml`. When `main` changes in that repo, the workflow moves its pointer in this repo right away. It commits the change with the message "Update submodule pointers". The workflow uses a deploy key stored as the `ROOT_DEPLOY_KEY` secret in that repo.

The root workflow in `.github/workflows/update-submodules.yml` moves all nine pointers. You can start it by hand from the Actions tab with "Run workflow".

To update the pointers by hand, run these commands in this repo on `main`:

```
git submodule update --remote
git add banner calc check css data media privacy resume Tip
git commit -m "Update submodule pointers"
git push
```

After you pull this repo, run `git submodule update --init --recursive` if the pointers moved. `git pull --recurse-submodules` does both steps in one command.

## Screen sizes

At 480 px wide and below the cards run in one column. Above that they use two columns, three from 1024 px, and four from 1920 px. On wide screens the page stops at 1600 px and sits in the centre, so the search box and cards keep a readable width.

The text grows with the screen at every width: the name is 15 px on a 200 px watch and 52 px on a 1920 px TV, and the card text goes from 12 px to 24 px. The page has no sideways scroll from 200 px to 2560 px.

On a screen under 360 px tall, such as a watch, the tip chip steps aside and the only thing at the bottom is the rolling deadline notice. It keeps to one short line, which rolls across the strip.

At 240 px wide and below, the page keeps clear space at the end, so the bottom notice strip does not cover the Privacy policy footer link.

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

