# jao.life

My link page at [jao.life](https://jao.life).

## What this is

Two files: `index.html` and `sw.js`, plus `og.png` for the share card and `favicon.svg` for the tab icon. There is no build step, no framework and no `package.json`.

The page has a search box that filters the cards as you type. The cards sit in five groups: Support, Projects, Social, Video & live, Writing. It follows the light or dark setting of the device, and a service worker keeps the page so it still opens on a slow or dead link.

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

On a screen under 360 px tall, such as a watch, the tip chip steps aside and the only thing at the bottom is the deadline notice. It takes 48 px of the 200 px height and its text is 9.6 px in three short lines.

The bar gets warmer as the date in it comes: dark while the date is far, brown in the last 30 days, red in the last week, and deep maroon on the day and after it. On that day the words also move to the past tense: "Android became a locked-down platform on 1 January 2027". A small script reads the date from the words of the bar, and the past wording sits in a `data-past` attribute on the same link, so both wordings change in one place. Without scripts the bar stays dark and keeps the future wording.

## Phone sizes

<img src="https://media.jao.life/jao/phones.png" width="760" alt="The link page on six phone sizes, from the iPhone 4 to the Surface Duo">

iPhone 4 (320 × 480), iPhone SE (375 × 667), iPhone 15 (393 × 852), iPhone 15 Pro Max (430 × 932), Galaxy Z Flip (415 × 1015) and Surface Duo (540 × 720). Every phone is drawn at the same scale, so a 320 px phone looks smaller than a 540 px one.

## Android sizes

<img src="https://media.jao.life/jao/phones-android.png" width="760" alt="The link page on four Android phone sizes">

Galaxy S23 (360 × 780), Pixel 8 (412 × 915), Pixel 8 Pro (448 × 998) and OnePlus 11 (412 × 919). The Pixel 8 and the OnePlus 11 are 4 px apart, so they look the same here.

## Share card

<img src="og.png" width="520" alt="The share card for the page">

This is `og.png`, 1200 × 630. It is the image that other sites show when a link to jao.life is shared.

## How to change it

1. Edit `index.html`.
2. Keep it to these files: no build step, no npm.
3. Look at the page on a narrow screen and a wide one, and in light and dark mode.

The screenshots live in the `media` repo, served at `media.jao.life`. They show the live page inside a frame drawn in Firefox at the size of each screen, once in light mode and once in dark mode. They are pictures of the page in a frame I drew, not photos of real devices.

## Adding a picture

1. Put the file in the `jao/` folder of the `media` repo. Name it like the others: `<device>-<light|dark>.png`.
2. Add it to the grid in `index.html` of the `media` repo.
3. Add it here with the same name: `https://media.jao.life/jao/<name>.png`.
