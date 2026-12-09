import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(new URL('../dist/' + file, import.meta.url), 'utf8');
const hostname = 'https://chatadditions.github.io';
const pages = ['/', '/install/', '/configuration/', '/ru-ru/', '/ru-ru/install/', '/ru-ru/configuration/'];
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
assert(read('llms.txt').includes('/ru-ru/configuration/'));
assert(read('README.md').includes('Requirements'));
assert(read('ru-ru/README.md').includes('Требования'));
assert(read('-/ru-ru/index.html').includes('url=/ru-ru/'));
assert(read('pagefind/pagefind.js').length > 100);
assert(read('index.html').includes('data-disqus-id="/"'));
assert(read('ru-ru/index.html').includes('data-disqus-id="/ru-ru/"'));
const script = read('legacy-and-analytics.js');
for (const [hash, expected] of [['', ''], ['#/', '/'], ['#/ru-ru/', '/ru-ru/'], ['#/?id=installation', '/install/#installation'], ['#/ru-ru/?id=установка', '/ru-ru/install/#' + encodeURIComponent('установка')]]) {
  let target = '', append = 0;
  const window = {};
  runInNewContext(script, {
    URL, URLSearchParams, window, addEventListener() {},
    document: { createElement: () => ({}), head: { append: () => append++ } },
    history: { replaceState: (_state, _title, next) => { target = next; } },
    location: { hash, host: 'chatadditions.github.io', hostname: 'chatadditions.github.io', origin: hostname, pathname: '/', search: '', replace: next => { target = next; } },
  });
  assert.equal(target, expected && hostname + expected);
  const navigates = expected.startsWith('/install/') || expected.startsWith('/ru-ru/');
  assert.equal(append, navigates ? 0 : 1);
  if (!navigates) assert(window.dataLayer.some(command => command[0] === 'config' && command[1] === 'G-4GF55J1PM7'));
}
console.log('Verified six bilingual pages, canonical and language links, sitemap, Pagefind, legacy routes, analytics and Disqus wiring.');
