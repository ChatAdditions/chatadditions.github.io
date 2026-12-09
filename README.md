# ChatAdditions documentation

Bilingual Astro Starlight docs for [ChatAdditions](https://github.com/ChatAdditions/ChatAdditions_AMXX), published to [chatadditions.github.io](https://chatadditions.github.io/).

Use Node.js 24 and run `npm ci`, `npm run build`, then `npm run check`. The English and Russian source lives in `src/content/docs/` and `src/content/docs/ru/`.

## GitHub Pages

In the repository's **Settings → Pages**, select **GitHub Actions** as the source. Push to `master` or run **Deploy ChatAdditions docs** manually. The workflow builds and validates the static site before uploading it. The original Docsify files in `docs/` remain available for rollback to the old branch-based Pages configuration.

## Migration compatibility

The established English root and Russian Docsify links (`/#/ru-ru/` and heading query links) resolve to static localized pages. Raw `/README.md` and `/ru-ru/README.md` are retained in `public/` for existing links. Review installation requirements against your selected plugin release rather than relying on the snapshots.

The old Google Analytics property is `G-4GF55J1PM7`. The new site uses the GA4 tag (one configured page view per document load on the canonical hostname); legacy Docsify passed that GA4 ID to the older `analytics.js` loader. There is no additional counter. Disqus is loaded when requested, using the old shortname `chatadditions`, route identifiers `/` and `/ru-ru/`, and corresponding `/-/` URLs. The redirect pages are intentionally excluded from the sitemap. Provider delivery and indexing must be observed after deployment; a local build verifies only emitted wiring.

## Retired GitHub Wiki

The full wiki text and Git history are preserved in [the archive](./archive/chatadditions-wiki/). The live documentation on GitHub Pages is the only maintained edition. Existing Russian HTML routes under `/ru-ru/` redirect to the canonical `/ru/` pages; the old raw README and original Disqus thread identifiers are unchanged.

Brand and screenshots come from the original project: [original logo](https://user-images.githubusercontent.com/18553678/125533850-6771c07f-021f-4882-b395-7d68d2679513.png), [original in-game GIF](https://user-images.githubusercontent.com/18553678/125630814-d572260e-f64a-419b-8a61-6c30b788c188.gif). The documentation uses stills from the original demo and keeps a local copy of the animation.
