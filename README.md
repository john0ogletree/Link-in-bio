# jao.life

My link page at [jao.life](https://jao.life).

## What this is

Two files: `index.html` and `sw.js`, plus `og.png` for the share card. There is no build step, no framework and no `package.json`.

The page has a search box that filters the cards as you type. The cards sit in five groups: Support, Projects, Social, Video & live, Writing. It follows the light or dark setting of the device, and a service worker keeps the page so it still opens on a slow or dead link.

## On a phone and on a desktop

| Phone, light | Phone, dark | Tablet, 844 px | Desktop, 1280 px |
| --- | --- | --- | --- |
| <img src="screenshots/phone-light.png" width="180" alt="Link page on a phone in light mode"> | <img src="screenshots/phone-dark.png" width="180" alt="Link page on a phone in dark mode"> | <img src="screenshots/tablet.png" width="300" alt="Link page on a tablet"> | <img src="screenshots/desktop.png" width="420" alt="Link page on a desktop"> |

At 480 px wide and below the cards run in one column. Above that they use two columns, three from 1024 px, and four from 1920 px.

## Share card

<img src="og.png" width="520" alt="The share card for the page">

This is `og.png`, 1200 × 630. It is the image that other sites show when a link to jao.life is shared.

## How to change it

1. Edit `index.html`.
2. Keep it to these files: no build step, no npm.
3. Look at the page on a narrow screen and a wide one, and in light and dark mode.

The screenshots in `screenshots/` come from the live page in Firefox. Each one shows the top 1000 px.
