# jao.life

My link page at [jao.life](https://jao.life).

## What this is

Two files: `index.html` and `sw.js`, plus `og.png` for the share card. There is no build step, no framework and no `package.json`.

The page has a search box that filters the cards as you type. The cards sit in five groups: Support, Projects, Social, Video & live, Writing. It follows the light or dark setting of the device, and a service worker keeps the page so it still opens on a slow or dead link.

## From a watch to a TV

| Watch, 200 × 200 | Phone, 390 × 844 | Phone, dark | Tablet, 820 × 1180 |
| --- | --- | --- | --- |
| <img src="screenshots/watch.png" width="110" alt="Link page on a watch"> | <img src="screenshots/phone-light.png" width="150" alt="Link page on a phone in light mode"> | <img src="screenshots/phone-dark.png" width="150" alt="Link page on a phone in dark mode"> | <img src="screenshots/tablet.png" width="230" alt="Link page on a tablet"> |

| Laptop, 1280 × 800 | TV, 1920 × 1080 |
| --- | --- |
| <img src="screenshots/laptop.png" width="420" alt="Link page on a laptop"> | <img src="screenshots/tv.png" width="420" alt="Link page on a TV"> |

At 480 px wide and below the cards run in one column. Above that they use two columns, three from 1024 px, and four from 1920 px.

The text grows with the screen at every width: the name is 15 px on a 200 px watch and 52 px on a 1920 px TV, and the card text goes from 12 px to 24 px. The page has no sideways scroll from 200 px to 2560 px.

On a screen under 360 px tall, such as a watch, the tip chip steps aside and the only thing at the bottom is the deadline notice. It takes 48 px of the 200 px height and its text is 9.6 px in three short lines.

## Share card

<img src="og.png" width="520" alt="The share card for the page">

This is `og.png`, 1200 × 630. It is the image that other sites show when a link to jao.life is shared.

## How to change it

1. Edit `index.html`.
2. Keep it to these files: no build step, no npm.
3. Look at the page on a narrow screen and a wide one, and in light and dark mode.

The screenshots in `screenshots/` show the live page inside a frame drawn in Firefox at the size of each screen. They are pictures of the page in a frame I drew, not photos of real devices. The frame page stays outside this repo, so the site still has no build step.
