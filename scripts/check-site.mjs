import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(new URL('../dist/' + file, import.meta.url), 'utf8');
const hostname = 'https://chatadditions.github.io';
const pages = ['/', '/install/', '/configuration/', '/ru/', '/ru/install/', '/ru/configuration/'];
const migrated = {
  'configuration/modules': 'plugins-ChatAdditions.ini',
  'configuration/core': 'ca_log_level',
  'configuration/storage': 'ca_storage_dbname',
  'reference/ca-gag': 'ca_gag_add_reason',
  'tutorials/first-gag': 'GagDemo',
  'concepts/chatadditions-layers': 'CA Mute',
};
for (const locale of ['', '/ru']) {
  for (const [slug, marker] of Object.entries(migrated)) {
    const path = locale + '/' + slug + '/';
    pages.push(path);
    assert(read(path.slice(1) + 'index.html').includes(marker), 'migrated article: ' + path);
    assert(read('llms.txt').includes(hostname + path), 'llms.txt: ' + path);
    assert(read('llms-full.txt').includes('Source: ' + hostname + path), 'llms-full.txt: ' + path);
    assert(read(locale.slice(1) + (locale ? '/' : '') + 'configuration/index.html').includes('href="' + path + '"'), 'configuration link: ' + path);
  }
}
for (const path of pages) {
  const html = read(path.slice(1) + 'index.html');
  assert.match(html, /name="description" content="[^"]+"/);
  assert(html.includes('rel="canonical" href="' + hostname + path + '"'), 'canonical: ' + path);
  assert(html.includes('hreflang="en"') && html.includes('hreflang="ru"'), 'locales: ' + path);
  assert(html.includes('application/ld+json'), 'structured data: ' + path);
  assert(html.includes('legacy-and-analytics.js'), 'analytics: ' + path);
}
assert(read('robots.txt').includes('sitemap-index.xml'));
for (const path of pages) assert(read('sitemap-0.xml').includes('<loc>' + hostname + path + '</loc>'));
assert(read('llms.txt').includes('/ru/configuration/'));
assert(read('README.md').includes('Requirements'));
assert(read('ru-ru/README.md').includes('Требования'));
assert(read('-/ru-ru/index.html').includes('url=/ru/'));
for (const path of ['', 'install/', 'configuration/']) {
  const legacy = read('ru-ru/' + path + 'index.html');
  assert(legacy.includes('noindex') && legacy.includes('url=/ru/' + path), 'legacy Russian path: ' + path);
  assert(!read('sitemap-0.xml').includes('<loc>' + hostname + '/ru-ru/' + path + '</loc>'), 'legacy route in sitemap: ' + path);
}
assert(read('pagefind/pagefind.js').length > 100);
assert(read('index.html').includes('data-disqus-id="/"'));
assert(read('ru/index.html').includes('data-disqus-id="/ru-ru/"'));
for (const locale of ['', 'ru/']) {
  assert(read(locale + 'index.html').includes('src="/media/gag-menu.webp"'));
  assert(read(locale + 'index.html').includes('href="/media/chatadditions-in-game.gif"'));
  assert(read(locale + 'tutorials/first-gag/index.html').includes('src="/media/gag-notifications.webp"'));
  assert(read(locale + 'reference/ca-gag/index.html').includes('src="/media/gag-custom-reason.webp"'));
}
for (const image of ['chatadditions-in-game.gif', 'gag-menu.webp', 'gag-notifications.webp', 'gag-custom-reason.webp']) {
  assert(read('media/' + image).length > 100, 'missing local media: ' + image);
}
const script = read('legacy-and-analytics.js');
for (const [hash, expected] of [['', ''], ['#/', '/'], ['#/ru-ru/', '/ru/'], ['#/?id=installation', '/install/#installation'], ['#/ru-ru/?id=установка', '/ru/install/#' + encodeURIComponent('установка')]]) {
  let target = '', append = 0;
  const window = {};
  runInNewContext(script, {
    URL, URLSearchParams, window, addEventListener() {},
    document: { createElement: () => ({}), head: { append: () => append++ } },
    history: { replaceState: (_state, _title, next) => { target = next; } },
    location: { hash, host: 'chatadditions.github.io', hostname: 'chatadditions.github.io', origin: hostname, pathname: '/', search: '', replace: next => { target = next; } },
  });
  assert.equal(target, expected && hostname + expected);
  const navigates = expected.startsWith('/install/') || expected.startsWith('/ru/');
  assert.equal(append, navigates ? 0 : 1);
  if (!navigates) assert(window.dataLayer.some(command => command[0] === 'config' && command[1] === 'G-4GF55J1PM7'));
}
console.log('Verified eighteen bilingual pages, canonical and language links, sitemap, Pagefind, legacy routes, analytics and Disqus wiring.');
