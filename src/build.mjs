// Builds index.html (English), ja/index.html (Japanese) and zh/index.html (Traditional Chinese) from content.mjs.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import * as c from './content.mjs';

const root = new URL('../', import.meta.url);
// Changes whenever the CSS or JS does, so browsers never pair a new page with an old cached file.
const version = createHash('sha1').update(readFileSync(new URL('styles.css', root))).update(readFileSync(new URL('script.js', root))).digest('hex').slice(0, 8);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const FONT = 'https://fonts.googleapis.com/css2?display=swap&family=';
const LANGS = [
  { code: 'en', dir: '', label: 'English', short: 'EN', share: 'share.png', font: 'Zen+Kaku+Gothic+New:wght@400;500;700;900' },
  { code: 'ja', dir: 'ja/', label: '日本語', short: '日本語', share: 'share-ja.png', font: 'Zen+Kaku+Gothic+New:wght@400;500;700;900' },
  { code: 'zh-Hant', dir: 'zh/', label: '繁體中文', short: '繁中', share: 'share-zh.png', font: 'Noto+Sans+HK:wght@400;500;700;900' },
];

function page(i) {
  const lang = LANGS[i];
  const t = (v) => { if (typeof v === 'string') return esc(v); if (!v?.[i]) throw new Error('missing translation: ' + JSON.stringify(v)); return esc(v[i]); };
  const heading = (v) => t(v).replace(/\|/g, '<wbr>');
  const plain = (v) => t(v).replace(/\|/g, '');
  const cjk = i > 0;
  const up = lang.dir ? '../' : '';
  const ext = (href, text, cls = '') => `<a${cls && ` class="${cls}"`} href="${esc(href)}" target="_blank" rel="noopener">${text}</a>`;
  const month = (iso) => { const [y, m] = iso.split('-'); return cjk ? `${y}年${+m}月` : new Date(Date.UTC(y, m - 1)).toLocaleString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }); };
  const day = (iso) => { const [y, m, d] = iso.split('-'); return cjk ? `${y}年${+m}月${+d}日` : new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }); };
  const here = c.site + lang.dir;
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: 'Andy Hung', jobTitle: 'Head of Alliance', worksFor: { '@type': 'Organization', name: 'Pacific Meta' }, url: c.site, image: c.site + 'andy-hung.jpg', sameAs: Object.values(c.links) };

  return `<!DOCTYPE html>
<html lang="${lang.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t(c.intro.title)}</title>
<meta name="description" content="${plain(c.intro.lead)} ${plain(c.intro.sub)} ${t(c.intro.body)}">
<link rel="canonical" href="${here}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${c.site}${l.dir}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${c.site}">
<meta property="og:type" content="profile">
<meta property="og:title" content="${t(c.intro.title)}">
<meta property="og:description" content="${plain(c.intro.lead)} ${plain(c.intro.sub)}">
<meta property="og:url" content="${here}">
<meta property="og:image" content="${c.site}${lang.share}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${esc(FONT + lang.font)}">
<link rel="stylesheet" href="${up}styles.css?v=${version}">
<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>
<script src="${up}script.js?v=${version}" defer></script>
</head>
<body>
<header class="top">
  <nav aria-label="${t(c.ui.sections)}">
${Object.entries(c.ui.nav).map(([k, v]) => `    <a href="#${k}">${t(v)}</a>`).join('\n')}
  </nav>
  <nav class="langs" aria-label="${t(c.ui.languages)}">
${LANGS.map((l, k) => (k === i ? `    <span aria-current="true" lang="${l.code}">${l.short}</span>` : `    <a href="${(up + l.dir) || './'}" lang="${l.code}" hreflang="${l.code}" aria-label="${l.label}">${l.short}</a>`)).join('\n')}
  </nav>
</header>

<main>
<section class="hero">
  <div class="hero-text">
    <h1>Andy Hung</h1>
    <p class="lead">${heading(c.intro.lead)}</p>
    <p class="sub">${heading(c.intro.sub)}</p>
    <p>${t(c.intro.body)}</p>
    <p class="hero-links">${ext(c.links.linkedin, 'LinkedIn')} ${ext(c.links.x, 'X')} ${ext(c.links.instagram, 'Instagram')}</p>
  </div>
  <img src="${up}andy-hung.jpg" width="1280" height="853" alt="${t(c.ui.portraitAlt)}">
</section>

<section class="why wrap">
  <h2>${t(c.intro.whyTitle)}</h2>
  <p>${t(c.intro.why)}</p>
</section>

<section id="work" class="wrap">
  <h2>${t(c.ui.workTitle)}</h2>
  <p class="intro">${t(c.ui.workIntro)}</p>
  <p class="ends"><span>${t(c.ui.abroad)}</span> <span>${t(c.ui.japan)}</span></p>
  <ol class="links">
${c.work.map((w) => `    <li>
      <p class="from">${heading(w.from)}</p>
      <p class="how"><span>${t(w.how)}</span></p>
      <p class="to">${heading(w.to)}</p>
      <p class="note"><b>${t(w.when)}</b> ${t(w.note)}${w.url ? ' ' + ext(w.url, t(c.ui.source)) : ''}</p>
    </li>`).join('\n')}
  </ol>
  <p class="also">${t(c.also.text).replace(/\{(\d)\}/g, (_, n) => ext(c.also.links[n][1], t(c.also.links[n][0])))}</p>

  <div class="photos">
${[['andy-blockchain-summit', c.ui.summitAlt, c.ui.summitCaption], ['andy-stablecoin-summit', c.ui.stablecoinAlt, c.ui.stablecoinCaption]].map(([file, alt, caption]) => `    <figure>
      <img src="${up}${file}.jpg" width="1280" height="853" loading="lazy" alt="${t(alt)}">
      <figcaption class="quiet">${t(caption)}</figcaption>
    </figure>`).join('\n')}
  </div>

  <h3 class="sub">${t(c.ui.startedTitle)}</h3>
  <div class="started">
${c.started.map((s) => `    <div>
      <h4>${s.url ? ext(s.url, t(s.name)) : t(s.name)}</h4>
      <p class="quiet">${t(s.role)}</p>
      <p>${t(s.text)}</p>
    </div>`).join('\n')}
  </div>
</section>

<section id="speaking" class="speaking">
  <img src="${up}andy-merkle-science.jpg" width="853" height="1280" loading="lazy" alt="${t(c.ui.talkAlt)}">
  <div>
    <h2>${t(c.ui.talksTitle)}</h2>
    <p class="intro">${t(c.ui.talksIntro)}</p>
    <ul class="talks">
${c.talks.map(([d, name, topic, role, place, url]) => `      <li${d.length > 7 ? ` data-until="${d}"` : ''}>
        <time datetime="${d}">${d.length > 7 ? day(d) : month(d)}</time>
        <div>${ext(url, esc(name))}${topic ? `<br>${t(topic)}` : ''}<br><span class="quiet">${t(c.talkRoles[role])}${place ? [', ', '、', '，'][i] + t(place) : ''}</span></div>
      </li>`).join('\n')}
    </ul>
  </div>
</section>

<section id="career" class="wrap">
  <h2>${t(c.ui.careerTitle)}</h2>
  <p class="intro">${t(c.ui.careerIntro)}</p>
  <dl class="career">
${c.career.map(([when, what, note]) => `    <div><dt>${t(when)}</dt><dd><b>${t(what)}</b><br>${t(note)}</dd></div>`).join('\n')}
  </dl>
</section>

<section id="singing" class="singing">
  <figure class="stage">
    <iframe src="https://www.youtube-nocookie.com/embed/${c.chorus.video}?hl=${lang.code === 'zh-Hant' ? 'zh-TW' : lang.code}" title="${t(c.ui.videoTitle)}" loading="lazy" allow="encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <figcaption>${ext('https://www.youtube.com/watch?v=' + c.chorus.video, t(c.ui.videoCaption))}</figcaption>
  </figure>
  <div class="wrap">
    <div>
      <h2>${t(c.ui.chorusTitle)}</h2>
      <p>${t(c.chorus.text)}</p>
      <p class="hero-links">${ext(c.chorus.url[i], t(c.ui.chorusLink))} ${ext(c.chorus.youtube, t(c.ui.youtube))}</p>
      <div class="shows">
        <h3>${t(c.ui.next)}</h3>
        <ul>
${c.chorus.shows.map(([d, n]) => `          <li data-until="${d}"><time datetime="${d}">${day(d)}</time> ${t(n)}</li>`).join('\n')}
        </ul>
      </div>
      <div class="insta" data-insta>
        <blockquote class="instagram-media" data-instgrm-permalink="${c.chorus.instagram}" data-instgrm-version="14">${ext(c.chorus.instagram, t(c.ui.instagram))}</blockquote>
      </div>
    </div>
    <div class="chord" hidden>
      <div class="parts">
${c.chorus.parts.map(([n, r]) => `        <button type="button" class="part${r === 7 ? ' mine' : ''}" data-ratio="${r}" aria-pressed="true" style="--r:${r}">${t(n)}</button>`).join('\n')}
      </div>
      <button type="button" class="play" data-play="${t(c.ui.play)}" data-stop="${t(c.ui.stop)}">${t(c.ui.play)}</button>
      <p class="quiet">${t(c.ui.chordNote)}</p>
    </div>
  </div>
</section>

<section id="contact" class="wrap contact">
  <h2>${heading(c.ui.contactTitle)}</h2>
  <p>${ext(c.links.linkedin, t(c.ui.contactText), 'big')}</p>
</section>
</main>
</body>
</html>
`;
}

LANGS.forEach((l, i) => {
  mkdirSync(new URL(l.dir, root), { recursive: true });
  writeFileSync(new URL(l.dir + 'index.html', root), page(i));
});
