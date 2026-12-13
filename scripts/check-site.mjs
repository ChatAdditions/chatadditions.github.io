import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(new URL('../dist/' + file, import.meta.url), 'utf8');
const hostname = 'https://chatadditions.github.io';
const pages = ['/', '/install/', '/configuration/', '/ru/', '/ru/install/', '/ru/configuration/'];
const migrated = {
  'guides/configure-rank-restrictions': ['ca_rankrestrictions_type_kills', 'guides'],
  'guides/enable-ungag-requests': ['ca_requestungag_delay', 'guides'],
  'reference/votegag': ['CHECK_VOTE_TIME', 'reference'],
  'guides/allow-a-chat-command-during-gag': ['ca_gag_add_chat_whitelist_cmd', 'guides'],
  'tutorials/first-gag-menu-template': ['Mic check', 'tutorials'],
  'guides/separate-gag-moderator-access': ['ca_gag_remove_only_own_gag', 'guides'],
  'reference/gag-duration-syntax': ['1h30i', 'reference'],
  'reference/personal-mute-menu': ['ca_mute_use_delay', 'reference'],
  'guides/configure-update-notifications': ['ca_update_notify', 'guides'],
  'concepts/voice-blocks-and-gags': ['CA_PlayerHasBlockedPlayer', 'concepts'],
  'configuration/modules': ['plugins-ChatAdditions.ini', 'guides'],
  'configuration/core': ['ca_log_level', 'guides'],
  'configuration/storage': ['ca_storage_dbname', 'guides'],
  'guides': ['diagnose-gag-storage', ''],
  'guides/configure-deathmute': ['ca_deathmute_dead_hear_alive', 'guides'],
  'guides/tune-antiflood': ['ca_equal_messages', 'guides'],
  'guides/diagnose-gag-storage': ['amxx plugins', 'guides'],
  'tutorials': ['verify-gag-persistence', ''],
  'tutorials/first-gag': ['GagDemo', 'tutorials'],
  'tutorials/verify-gag-persistence': ['SQLite', 'tutorials'],
  'tutorials/compare-mute-and-gag': ['CA Mute', 'tutorials'],
  'reference': ['storage-api', ''],
  'reference/ca-gag': ['ca_gag_add_reason', 'reference'],
  'reference/deathmute': ['ca_deathmute_immunity_flags', 'reference'],
  'reference/gag-storage': ['pgb_comms', 'reference'],
  'reference/core-api': ['CA_SUPERCEDE', 'reference'],
  'reference/ca-gag-api': ['ca_has_user_gag', 'reference'],
  'reference/storage-api': ['CA_Storage_Loaded', 'reference'],
  'concepts': ['gag-storage', ''],
  'concepts/chatadditions-layers': ['CA Mute', 'concepts'],
  'concepts/gag-storage': ['client_putinserver', 'concepts'],
  'concepts/chat-policy': ['CA Mute', 'concepts'],
};
for (const locale of ['', '/ru']) {
  for (const [slug, [marker, nav]] of Object.entries(migrated)) {
    const path = locale + '/' + slug + '/';
    pages.push(path);
    assert(read(path.slice(1) + 'index.html').includes(marker), 'article: ' + path + ' expected ' + marker);
    assert(read('llms.txt').includes(hostname + path), 'llms.txt: ' + path);
    assert(read('llms-full.txt').includes('Source: ' + hostname + path + '\n'), 'llms-full.txt: ' + path);
    const navPath = locale + '/' + (nav ? nav + '/' : '');
    assert(read(navPath.slice(1) + 'index.html').includes('href="' + path + '"'), 'section link: ' + path);
  }
}
const previewURLs = new Set();
const previewDigests = new Set();
for (const path of pages) {
  const html = read(path.slice(1) + 'index.html');
  assert.match(html, /name="description" content="[^"]+"/);
  assert(html.includes('rel="canonical" href="' + hostname + path + '"'), 'canonical: ' + path);
  assert(html.includes('hreflang="en"') && html.includes('hreflang="ru"'), 'locales: ' + path);
  assert(html.includes('application/ld+json'), 'structured data: ' + path);
  assert(html.includes('legacy-and-analytics.js'), 'analytics: ' + path);
  const meta = (attr, key) => [...html.matchAll(/<meta (?:[^>]*? )?(property|name)="([^"]+)" content="([^"]*)"[^>]*>/g)]
    .filter(([, kind, name]) => kind === attr && name === key)
    .map(([, , , value]) => value);
  const [img] = meta('property', 'og:image');
  const preview = new URL(img);
  assert(preview.origin === hostname && preview.pathname.startsWith('/og/') && preview.pathname.endsWith('.png'), 'local OG preview: ' + path);
  assert.deepEqual(meta('property', 'og:image'), [img], 'one OG preview: ' + path);
  assert.deepEqual(meta('name', 'twitter:image'), [img], 'matching Twitter preview: ' + path);
  assert.deepEqual(meta('name', 'twitter:card'), ['summary_large_image'], 'Twitter card type: ' + path);
  assert.deepEqual(meta('property', 'og:image:type'), ['image/png'], 'image MIME: ' + path);
  assert.deepEqual(meta('property', 'og:image:width'), ['1200']);
  assert.deepEqual(meta('property', 'og:image:height'), ['630']);
  assert.deepEqual(meta('property', 'og:locale'), [path.startsWith('/ru/') ? 'ru' : 'en']);
  assert(meta('property', 'og:image:alt')[0]?.includes('ChatAdditions'));
  assert.deepEqual(meta('name', 'twitter:image:alt'), meta('property', 'og:image:alt'));
  const png = readFileSync(new URL('../dist' + decodeURIComponent(preview.pathname), import.meta.url));
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'PNG signature: ' + path);
  assert.equal(png.readUInt32BE(16), 1200, 'PNG width: ' + path);
  assert.equal(png.readUInt32BE(20), 630, 'PNG height: ' + path);
  previewURLs.add(img);
  previewDigests.add(createHash('sha256').update(png).digest('hex'));

}
assert.equal(previewURLs.size, pages.length, 'unique social preview URLs');
assert.equal(previewDigests.size, pages.length, 'unique social artwork');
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
  const home = read(locale + 'index.html');
  assert(home.includes('class="chat-section-grid"'), 'homepage section grid: ' + locale);
  assert(!home.includes('<mobile-starlight-toc'), 'no duplicate TOC on homepage: ' + locale);
  for (const section of ['tutorials', 'guides', 'reference', 'concepts']) {
    assert(home.includes('href="/' + locale + section + '/"'), 'homepage section link: ' + locale + section);
  }
  assert(read(locale + 'reference/gag-storage/index.html').includes('<mobile-starlight-toc'), 'article TOC retained: ' + locale);
  assert(home.includes('src="/media/gag-menu.webp"'));
  assert(read(locale + 'index.html').includes('href="/media/chatadditions-in-game.gif"'));
  assert(read(locale + 'tutorials/first-gag/index.html').includes('src="/media/gag-notifications.webp"'));
  assert(read(locale + 'reference/ca-gag/index.html').includes('src="/media/gag-custom-reason.webp"'));
  for (const slug of ['core-api', 'ca-gag-api', 'storage-api']) {
    const api = read(locale + 'reference/' + slug + '/index.html');
    assert(api.includes('data-language="cpp"') && !api.includes('data-language="pawn"'), 'API code grammar: ' + locale + slug);
  }
}
for (const image of ['chatadditions-in-game.gif', 'gag-menu.webp', 'gag-notifications.webp', 'gag-custom-reason.webp']) {
  assert(read('media/' + image).length > 100, 'missing local media: ' + image);
}
const script = read('legacy-and-analytics.js');
for (const [hash, expected] of [['', ''], ['#/', '/'], ['#/ru-ru/', '/ru/'], ['#/?id=installation', '/install/#installation'], ['#/ru-ru/?id=установка', '/ru/install/#' + encodeURIComponent('установка')]]) {
  let target = '', append = 0;
  const window = {};
  runInNewContext(script, {
    URL, URLSearchParams, window, navigator: {}, addEventListener() {},
    document: { readyState: 'loading', createElement: () => ({}), head: { append: () => append++ } },
    history: { replaceState: (_state, _title, next) => { target = next; } },
    location: { hash, host: 'chatadditions.github.io', hostname: 'chatadditions.github.io', origin: hostname, pathname: '/', search: '', replace: next => { target = next; } },
  });
  assert.equal(target, expected && hostname + expected);
  const navigates = expected.startsWith('/install/') || expected.startsWith('/ru/');
  assert.equal(append, navigates ? 0 : 2);
  if (!navigates) {
    assert(window.dataLayer.some(command => command[0] === 'config' && command[1] === 'G-4GF55J1PM7'));
    assert(window.ym.a.some(command => command[0] === 115055913 && command[1] === 'init' && command[2].url === hostname + '/' && command[2].webvisor === false));
  }
}
for (const path of ['index.html', 'ru/install/index.html']) {
  assert(read(path).includes('data-session-replay'), 'replay preference: ' + path);
}
assert.match(read('index.html'), /class="chat-discussion ym-hide-content/);

function replayScenario({ consent, navigator = {}, search = '' } = {}) {
  const events = {};
  const actions = [];
  const scripts = [];
  const input = { classList: { add: name => actions.push(name) } };
  const button = {
    disabled: true, checked: false,
    addEventListener(name, callback) { events[name] = callback; },
  };
  const window = {};
  runInNewContext(script, {
    URL, URLSearchParams, window, navigator,
    addEventListener(name, callback) { events[name] = callback; },
    document: {
      readyState: 'loading',
      querySelector: () => button,
      body: { querySelectorAll: selector => selector.startsWith('input,') ? [input] : [] },
      createElement: () => ({}),
      head: { append: script => { scripts.push(script.src); actions.push(script.src); } },
    },
    location: {
      hash: '', hostname: 'chatadditions.github.io', origin: hostname, pathname: '/ru/install/', search,
      reload() { actions.push('reload'); },
    },
    MutationObserver: class { observe() { actions.push('observe'); } },
    localStorage: {
      getItem: () => consent,
      setItem(key, value) { actions.push(key + '=' + value); },
      removeItem(key) { actions.push('removed ' + key); },
    },
  });
  events.DOMContentLoaded();
  return { button, events, scripts, actions, tracking: window.ym?.a?.[0]?.[2] };
}
const noConsent = replayScenario();
assert.equal(noConsent.tracking.webvisor, false);
noConsent.button.checked = true;
noConsent.events.change();
assert.deepEqual(noConsent.actions.slice(-2), ['chatadditions-session-replay=yes', 'reload']);
const optedIn = replayScenario({ consent: 'yes' });
assert.equal(optedIn.button.checked, true);
assert.equal(optedIn.tracking.webvisor, true);
assert.equal(optedIn.tracking.url, hostname + '/ru/install/');
assert.deepEqual(optedIn.actions.slice(-3), ['ym-disable-keys', 'observe', 'https://mc.yandex.ru/metrika/tag.js?id=115055913']);
optedIn.button.checked = false;
optedIn.events.change();
assert.deepEqual(optedIn.actions.slice(-2), ['removed chatadditions-session-replay', 'reload']);
const queryPage = replayScenario({ consent: 'yes', search: '?private=example' });
assert.equal(queryPage.tracking.webvisor, false);
assert.equal(queryPage.tracking.url, hostname + '/ru/install/');
for (const navigator of [{ globalPrivacyControl: true }, { doNotTrack: '1' }]) {
  const optedOut = replayScenario({ consent: 'yes', navigator });
  assert.equal(optedOut.tracking, undefined);
  assert.equal(optedOut.button.disabled, true);
  assert.equal(optedOut.scripts.length, 1, 'existing GA retained');
}
console.log('Verified ' + pages.length + ' canonical pages, four bilingual Diátaxis sections, locale links, sitemap, Pagefind, legacy routes, distinct social PNGs, analytics, media and Disqus wiring.');
