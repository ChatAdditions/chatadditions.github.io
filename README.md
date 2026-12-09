# ChatAdditions documentation

Bilingual Astro Starlight docs for [ChatAdditions](https://github.com/ChatAdditions/ChatAdditions_AMXX), published to [chatadditions.github.io](https://chatadditions.github.io/).

Use Node.js 24 and run `npm ci`, `npm run build`, then `npm run check`. The English and Russian source lives in `src/content/docs/` and `src/content/docs/ru-ru/`.

## GitHub Pages

In the repository's **Settings → Pages**, select **GitHub Actions** as the source. Push to `master` or run **Deploy ChatAdditions docs** manually. The workflow builds and validates the static site before uploading it. The original Docsify files in `docs/` remain available for rollback to the old branch-based Pages configuration.

## Migration compatibility

The established English root and Russian Docsify links (`/#/ru-ru/` and heading query links) resolve to static localized pages. Raw `/README.md` and `/ru-ru/README.md` are retained in `public/` for existing links. Review installation requirements against your selected plugin release rather than relying on the snapshots.

The old Google Analytics property is `G-4GF55J1PM7`. The new site uses the GA4 tag (one configured page view per document load on the canonical hostname); legacy Docsify passed that GA4 ID to the older `analytics.js` loader. There is no additional counter. Disqus is loaded when requested, using the old shortname `chatadditions`, route identifiers `/` and `/ru-ru/`, and corresponding `/-/` URLs. The redirect pages are intentionally excluded from the sitemap. Provider delivery and indexing must be observed after deployment; a local build verifies only emitted wiring.
