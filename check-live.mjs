// Checks the live jao.life pages for the shared stylesheet link and the styles
// each one needs at watch, phone and desktop sizes. It also checks that the
// EAS banner on jao.life has its styles. Then checks that jao.life and
// check.jao.life open with no network.
//
// Node 20 or later.
//   npm i playwright && npx playwright install chromium
//   node check-live.mjs
//
// It exits with code 0 when every check passes, and 1 when any check fails.

import { chromium } from 'playwright';

const STYLESHEET = 'https://css.jao.life/global.css';
const PAGES = [
  { name: 'jao.life', url: 'https://jao.life/' },
  { name: 'check.jao.life', url: 'https://check.jao.life/' },
  { name: 'resume.jao.life', url: 'https://resume.jao.life/' },
];
const SIZES = [
  { name: 'watch', width: 200, height: 200 },
  { name: 'phone', width: 390, height: 844 },
  { name: 'desktop', width: 1280, height: 800 },
];
const SCHEMES = ['dark', 'light'];
const BG = {
  'jao.life': { dark: 'rgb(10, 10, 10)', light: 'rgb(251, 251, 250)' },
  'check.jao.life': { dark: 'rgb(10, 10, 10)', light: 'rgb(251, 251, 250)' },
  'resume.jao.life': { dark: 'rgb(16, 16, 18)', light: 'rgb(251, 251, 250)' },
};
const BANNER_COLORS = {
  far: { bg: 'rgb(0, 0, 0)', border: 'rgb(200, 16, 46)' },
  month: { bg: 'rgb(107, 66, 0)', border: 'rgb(240, 161, 42)' },
  week: { bg: 'rgb(143, 21, 8)', border: 'rgb(255, 138, 107)' },
  past: { bg: 'rgb(77, 7, 16)', border: 'rgb(255, 90, 106)' },
};

let failures = 0;

function group(label, tests) {
  const bad = tests.filter((t) => !t.ok).map((t) => t.msg);
  if (bad.length) {
    failures++;
    console.log('FAIL ' + label + ': ' + bad.join('; '));
  } else {
    console.log('ok   ' + label);
  }
}

function eq(actual, want, msg) {
  return { ok: actual === want, msg: msg + ' (got ' + JSON.stringify(actual) + ', want ' + JSON.stringify(want) + ')' };
}

function inRange(actual, lo, hi, msg) {
  const n = parseFloat(actual);
  return { ok: Number.isFinite(n) && n >= lo && n <= hi, msg: msg + ' (got ' + actual + ', want ' + lo + '..' + hi + ')' };
}

async function readStyles(page, name) {
  return page.evaluate((pageName) => {
    const style = (selector, props) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const cs = getComputedStyle(el);
      const out = {};
      for (const p of props) out[p] = cs[p];
      return out;
    };
    const columns = (selector) => {
      const el = document.querySelector(selector);
      if (!el) return 0;
      return getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length;
    };
    const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));
    const out = {
      hrefs: links.map((l) => l.href),
      sheetLoaded: links.length > 0 && links.every((l) => l.sheet !== null),
      bg: getComputedStyle(document.body).backgroundColor,
      font: getComputedStyle(document.body).fontFamily,
      bodyDisplay: getComputedStyle(document.body).display,
      bodySize: getComputedStyle(document.body).fontSize,
    };
    if (pageName === 'jao.life') {
      out.links = { ...style('.links', ['display']), columns: columns('.links') };
      out.name = style('.name', ['fontSize']);
      out.card = style('.link-card', ['display', 'flexDirection', 'borderRadius']);
      out.tip = style('.tip-card', ['display']);
      out.cards = document.querySelectorAll('.link-card').length;
      const bannerEl = document.querySelector('.jao-banner');
      out.bannerUrgency = bannerEl ? bannerEl.getAttribute('data-urgency') : null;
      out.banner = style('.jao-banner', ['display', 'width', 'backgroundColor', 'borderTopWidth', 'borderTopStyle', 'borderTopColor']);
      out.bannerRow = style('.jao-banner-row', ['display', 'alignItems', 'gap', 'maxWidth', 'paddingTop', 'paddingLeft']);
      out.bannerText = style('.jao-banner-text', ['display', 'color', 'fontSize', 'fontWeight', 'lineHeight', 'whiteSpace', 'textDecorationLine', 'textDecorationColor']);
      out.bannerTrack = style('.jao-banner-track', ['display', 'width', 'animationName', 'animationDuration']);
      out.bannerClose = style('.jao-banner-close', ['display', 'width', 'height', 'borderRadius', 'borderTopStyle', 'borderTopWidth', 'color', 'cursor']);
    } else if (pageName === 'check.jao.life') {
      out.main = style('main', ['maxWidth', 'width', 'paddingLeft', 'paddingTop']);
      out.h1 = style('h1', ['fontSize']);
      out.drop = style('.drop', ['display', 'flexDirection', 'alignItems', 'borderStyle', 'minHeight']);
      out.row = style('.row', ['display']);
      out.hasDrop = Boolean(document.querySelector('.drop'));
    } else {
      out.main = style('main', ['paddingTop', 'paddingLeft', 'width']);
      out.h1 = style('h1', ['fontSize']);
      out.summary = style('.summary', ['display']);
      out.contact = style('.contact', ['display', 'flexWrap']);
      out.pairs = { ...style('.pairs', ['display']), columns: columns('.pairs') };
      out.entryHead = style('.entry-head', ['display', 'flexDirection']);
    }
    return out;
  }, name);
}

function styleTests(name, size, scheme, s) {
  const tests = [
    eq(s.hrefs.length, 1, 'one stylesheet link'),
    eq(s.hrefs[0], STYLESHEET, 'shared stylesheet href'),
    { ok: s.sheetLoaded, msg: 'shared stylesheet loaded' },
    eq(s.bg, BG[name][scheme], 'body background'),
  ];
  if (name === 'jao.life') {
    tests.push(eq(s.bodyDisplay, 'flex', 'body layout'), { ok: s.cards > 0, msg: 'link cards present' });
    tests.push(eq(s.card.display, 'flex', 'link card layout'));
    tests.push({ ok: Boolean(s.banner && s.bannerRow && s.bannerText && s.bannerTrack && s.bannerClose), msg: 'banner present' });
    const colors = BANNER_COLORS[s.bannerUrgency];
    tests.push({ ok: Boolean(colors), msg: 'banner urgency known' });
    if (s.banner && colors) {
      tests.push(eq(s.banner.backgroundColor, colors.bg, 'banner background'));
      tests.push(eq(s.banner.borderTopColor, colors.border, 'banner top border color'));
      tests.push({ ok: parseFloat(s.banner.borderTopWidth) > 0 && s.banner.borderTopStyle === 'solid', msg: 'banner top border shown' });
      tests.push({ ok: parseFloat(s.banner.width) > 0, msg: 'banner has width' });
      tests.push(eq(s.bannerRow.display, 'flex', 'banner row layout'));
      tests.push({ ok: parseFloat(s.bannerRow.paddingTop) > 0 && parseFloat(s.bannerRow.paddingLeft) > 0, msg: 'banner row padding' });
      tests.push(eq(s.bannerText.color, 'rgb(255, 255, 255)', 'banner text color'));
      tests.push(eq(s.bannerText.textDecorationLine, 'underline', 'banner text underline'));
      tests.push(eq(s.bannerText.textDecorationColor, 'rgb(200, 16, 46)', 'banner underline color'));
      tests.push(eq(s.bannerTrack.display, 'flex', 'banner track layout'));
      tests.push(eq(s.bannerTrack.animationName, 'jao-roll', 'banner roll animation'));
      tests.push(eq(s.bannerClose.borderRadius, '999px', 'banner close shape'));
      tests.push({ ok: parseFloat(s.bannerClose.width) > 0 && parseFloat(s.bannerClose.height) > 0, msg: 'banner close size' });
    }
    if (size === 'watch') {
      tests.push(eq(s.links.display, 'grid', 'links grid'));
      tests.push(eq(s.links.columns, 1, 'watch link columns'));
      tests.push(eq(s.name.fontSize, '15px', 'watch name size'));
      tests.push(eq(s.card.flexDirection, 'column', 'watch card direction'));
      tests.push(eq(s.card.borderRadius, '10px', 'watch card radius'));
      tests.push(eq(s.tip.display, 'none', 'watch hides tip'));
    } else if (size === 'phone') {
      tests.push(eq(s.links.columns, 1, 'phone link columns'));
      tests.push(inRange(s.name.fontSize, 15.1, 20, 'phone name size'));
      tests.push(eq(s.card.flexDirection, 'column', 'phone card direction'));
      tests.push(eq(s.card.borderRadius, '8px', 'phone card radius'));
      tests.push(eq(s.tip.display, 'flex', 'phone shows tip'));
    } else {
      tests.push(eq(s.links.columns, 3, 'desktop link columns'));
      tests.push(inRange(s.name.fontSize, 30, 45, 'desktop name size'));
      tests.push(eq(s.card.flexDirection, 'row', 'desktop card direction'));
      tests.push(inRange(s.card.borderRadius, 14, 18, 'desktop card radius'));
      tests.push(eq(s.tip.display, 'flex', 'desktop shows tip'));
    }
  } else if (name === 'check.jao.life') {
    tests.push({ ok: Boolean(s.main) && Boolean(s.h1) && Boolean(s.drop) && Boolean(s.row), msg: 'page content present' });
    tests.push(eq(s.main.maxWidth, '760px', 'main max width'));
    tests.push(eq(s.drop.display, 'flex', 'drop area layout'));
    tests.push(eq(s.drop.flexDirection, 'column', 'drop area direction'));
    tests.push(eq(s.drop.alignItems, 'center', 'drop area alignment'));
    tests.push(eq(s.drop.borderStyle, 'dashed', 'drop area border'));
    tests.push(eq(s.drop.minHeight, '170px', 'drop area height'));
    tests.push(eq(s.row.display, 'flex', 'link row layout'));
    if (size === 'watch') {
      tests.push(eq(s.main.paddingLeft, '16px', 'watch main padding'));
      tests.push(eq(s.bodySize, '15px', 'watch body size'));
      tests.push(inRange(s.h1.fontSize, 26, 29, 'watch heading size'));
    } else if (size === 'phone') {
      tests.push(eq(s.main.paddingLeft, '16px', 'phone main padding'));
      tests.push(inRange(s.bodySize, 15, 17, 'phone body size'));
      tests.push(inRange(s.h1.fontSize, 26, 29, 'phone heading size'));
    } else {
      tests.push(eq(s.main.paddingLeft, '48px', 'desktop main padding'));
      tests.push(eq(s.main.width, '760px', 'desktop main width'));
      tests.push(eq(s.bodySize, '17px', 'desktop body size'));
      tests.push(inRange(s.h1.fontSize, 36, 40, 'desktop heading size'));
    }
  } else {
    tests.push({ ok: Boolean(s.main) && Boolean(s.h1) && Boolean(s.summary) && Boolean(s.contact) && Boolean(s.pairs) && Boolean(s.entryHead), msg: 'page content present' });
    tests.push(eq(s.contact.display, 'flex', 'contact row layout'));
    tests.push(eq(s.contact.flexWrap, 'wrap', 'contact row wraps'));
    if (size === 'watch') {
      tests.push(eq(s.summary.display, 'none', 'watch hides summary'));
      tests.push(eq(s.main.paddingTop, '10px', 'watch main padding'));
      tests.push(eq(s.pairs.columns, 1, 'watch pairs columns'));
      tests.push(eq(s.entryHead.flexDirection, 'column', 'watch entry header direction'));
      tests.push(eq(s.bodySize, '12px', 'watch body size'));
      tests.push(inRange(s.h1.fontSize, 19, 22, 'watch heading size'));
    } else if (size === 'phone') {
      tests.push(eq(s.summary.display, 'block', 'phone shows summary'));
      tests.push(inRange(s.main.paddingTop, 11, 20, 'phone main padding'));
      tests.push(eq(s.pairs.columns, 2, 'phone pairs columns'));
      tests.push(eq(s.entryHead.flexDirection, 'row', 'phone entry header direction'));
      tests.push(eq(s.bodySize, '12px', 'phone body size'));
      tests.push(inRange(s.h1.fontSize, 24, 27, 'phone heading size'));
    } else {
      tests.push(eq(s.summary.display, 'block', 'desktop shows summary'));
      tests.push(inRange(s.main.paddingTop, 45, 60, 'desktop main padding'));
      tests.push(eq(s.pairs.columns, 2, 'desktop pairs columns'));
      tests.push(eq(s.entryHead.flexDirection, 'row', 'desktop entry header direction'));
      tests.push(inRange(s.bodySize, 15, 17, 'desktop body size'));
      tests.push(inRange(s.h1.fontSize, 30, 36, 'desktop heading size'));
    }
  }
  if (name === 'resume.jao.life') {
    tests.push({ ok: s.font.includes('Helvetica Neue'), msg: 'resume font family' });
  } else {
    tests.push({ ok: s.font.includes('Inter'), msg: 'page font family' });
  }
  return tests;
}

function withoutBanner(styles) {
  const { banner, bannerUrgency, bannerRow, bannerText, bannerTrack, bannerClose, ...pageStyles } = styles;
  return pageStyles;
}

async function checkOffline(browser, pageInfo) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: 'dark' });
  const page = await context.newPage();
  const label = pageInfo.name + ' offline';
  try {
    await page.goto(pageInfo.url, { waitUntil: 'load', timeout: 45000 });
    const hasWorker = await page.evaluate(async () => {
      if (!('serviceWorker' in navigator)) return false;
      await navigator.serviceWorker.ready;
      return true;
    });
    if (!hasWorker) throw new Error('no service worker');
    await page.reload({ waitUntil: 'load', timeout: 45000 });
    await page.waitForTimeout(200);
    const online = await readStyles(page, pageInfo.name);

    await context.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 20000 });
    await page.waitForTimeout(300);
    const offline = await readStyles(page, pageInfo.name);
    const onlineStyle = JSON.stringify(withoutBanner(online));
    const offlineStyle = JSON.stringify(withoutBanner(offline));
    const loaded = pageInfo.name === 'jao.life' ? offline.cards > 0 : offline.hasDrop;
    const tests = [
      eq(offline.hrefs[0], STYLESHEET, 'offline stylesheet link'),
      { ok: loaded, msg: 'page content loaded offline' },
      { ok: offline.sheetLoaded, msg: 'offline stylesheet loaded' },
      { ok: onlineStyle === offlineStyle, msg: 'offline styles match online styles' },
    ];
    group(label, tests);
  } catch (err) {
    group(label, [{ ok: false, msg: err.message }]);
  } finally {
    await context.close();
  }
}

const browser = await chromium.launch();
try {
  for (const pageInfo of PAGES) {
    for (const size of SIZES) {
      for (const scheme of SCHEMES) {
        const context = await browser.newContext({
          viewport: { width: size.width, height: size.height },
          colorScheme: scheme,
          serviceWorkers: 'block',
        });
        const page = await context.newPage();
        const label = pageInfo.name + ' ' + size.name + ' ' + scheme;
        try {
          await page.goto(pageInfo.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
          await page.waitForFunction(() => {
            const link = document.querySelector('link[rel="stylesheet"]');
            return Boolean(link && link.sheet);
          }, null, { timeout: 30000 });
          if (pageInfo.name === 'jao.life') {
            await page.waitForSelector('.jao-banner', { timeout: 30000 });
          }
          await page.evaluate(() => document.fonts.ready);
          const styles = await readStyles(page, pageInfo.name);
          group(label, styleTests(pageInfo.name, size.name, scheme, styles));
        } catch (err) {
          group(label, [{ ok: false, msg: err.message }]);
        } finally {
          await context.close();
        }
      }
    }
  }
  for (const pageInfo of PAGES.filter((p) => p.name !== 'resume.jao.life')) {
    await checkOffline(browser, pageInfo);
  }
} finally {
  await browser.close();
}

if (failures) {
  console.log(failures + ' check(s) failed.');
  process.exitCode = 1;
} else {
  console.log('All checks passed.');
}
