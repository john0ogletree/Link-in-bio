# jao.life

My link page at [jao.life](https://jao.life).

## What this is

Two page files: `index.html` and `sw.js`. Its styles come from the shared stylesheet at `css.jao.life`, a utility-first file: base tokens and single-purpose classes that the pages put on their elements. There is no build step, no framework and no `package.json`. The notice banner at the bottom is a script from the `banner` repo, served at `banner.jao.life`. Every image is in the `media` repo, served at `media.jao.life`: the page asks the `jao/` folder there for the share card and the tab icon.

The page has a search box that filters the cards as you type. The cards sit in five groups: Support, Projects, Social, Video & live, Writing. It follows the light or dark setting of the device, and a service worker keeps the page so it still opens on a slow or dead link. The worker also clears the banner's saved hide choice, so the strip shows again on each visit. When a new worker replaces an old one, it loads any open tab again once the old cache is gone, so a page with the old class names cannot stay on screen without its styles.

## From a watch to a TV

| | Watch, 200 × 200 | Phone, 390 × 844 | Tablet, 820 × 1180 |
| --- | --- | --- | --- |
| Light | <img src="https://media.jao.life/jao/watch-light.png" width="100" alt="Link page on a watch in light mode"> | <img src="https://media.jao.life/jao/phone-light.png" width="140" alt="Link page on a phone in light mode"> | <img src="https://media.jao.life/jao/tablet-light.png" width="230" alt="Link page on a tablet in light mode"> |
| Dark | <img src="https://media.jao.life/jao/watch-dark.png" width="100" alt="Link page on a watch in dark mode"> | <img src="https://media.jao.life/jao/phone-dark.png" width="140" alt="Link page on a phone in dark mode"> | <img src="https://media.jao.life/jao/tablet-dark.png" width="230" alt="Link page on a tablet in dark mode"> |

| | Laptop, 1280 × 800 | TV, 1920 × 1080 |
| --- | --- | --- |
| Light | <img src="https://media.jao.life/jao/laptop-light.png" width="400" alt="Link page on a laptop in light mode"> | <img src="https://media.jao.life/jao/tv-light.png" width="400" alt="Link page on a TV in light mode"> |
| Dark | <img src="https://media.jao.life/jao/laptop-dark.png" width="400" alt="Link page on a laptop in dark mode"> | <img src="https://media.jao.life/jao/tv-dark.png" width="400" alt="Link page on a TV in dark mode"> |

Each screen has a light and a dark shot, in a frame the size of that screen.

At 480 px wide and below the cards run in one column. Above that they use two columns, three from 1024 px, and four from 1920 px.

The text grows with the screen at every width: the name is 15 px on a 200 px watch and 52 px on a 1920 px TV, and the card text goes from 12 px to 24 px. The page has no sideways scroll from 200 px to 2560 px.

On a screen under 360 px tall, such as a watch, the tip chip steps aside and the only thing at the bottom is the rolling deadline notice. It keeps to one short line, which rolls across the strip.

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

The screenshots live in the `media` repo, served at `media.jao.life`. They show the live page inside a frame drawn in a browser at the size of each screen, once in light mode and once in dark mode. They are pictures of the page in a frame I drew, not photos of real devices.

## Live check

`check-live.mjs` checks the live jao.life, check.jao.life and resume.jao.life pages for the shared stylesheet link and expected styles at watch, phone and desktop sizes. It also checks that the EAS banner on jao.life has its styles, and that jao.life and check.jao.life open offline. Run it with Node 20 or later:

```sh
npm i playwright && npx playwright install chromium
node check-live.mjs
```
