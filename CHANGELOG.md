# Changelog

## [2.0.0](https://github.com/TheClooneyCollection/11ty-subspace-builder/compare/v1.41.0...v2.0.0) (2026-11-30)

### ⚠ BREAKING CHANGES

* The default share card is now light Retro sci-fi. To keep the previous v3 design, set ogImage.style: classic in _data/site.yaml.

### Features

* **theme:** introduce the v2 token-driven theme system, reader theme picker, persistent Simple/Fun preferences, legacy ID mapping, configurable crossfades and optional midpoint blur, peek previews and development-only theme share links. Default to Fun with Soft Glass.
* **theme:** support light/dark image pairs with .theme-img-light and .theme-img-dark, shown according to the resolved theme scheme; load the shared stylesheet on every page. See docs/theme-system.md for authoring guidance.
* **og:** add eight selectable card styles, packaged fonts, per-page ogStyle overrides, ogSeries selection and separate Chinese cards.
* **og:** add the development-only /og/ gallery and draft style comparison post; production omits the showcase and its rendering work.
* **og:** invalidate cards when normalized data, template sources, fonts or renderer versions change.
* **content:** add sampleContent to opt out of bundled examples in posts/samples/, notes/samples/ and timeline/samples/, in development and production, while preserving existing public page URLs.
* **projects:** add repo-window covers for projects without images and browser-window presentation for the itslam-web cover.
* **brand:** add the Subspace Builder favicon set.
* **skills:** add subspace-setup guidance for new sites and upstream updates.

### Fixes

* **timeline:** center the feed, heading and tag row consistently in every theme, including non-sci-fi themes.
* **og:** normalize unsupported typographic spacing and hyphens, report missing font glyphs with source pages, and measure English and Chinese title layouts before shrinking or ellipsizing to avoid silent clipping.
* **theme:** bundle theme CSS to prevent flashes; keep picker chrome aligned with the page scheme, preserve readable navigation and introduction order, and keep taps working during transitions. Use 0.7s duration and 8px blur when fade settings are omitted.
* **starter:** restrict sample cleanup to reserved content folders.
* **build:** exclude agent instructions from generated site output.
* **tests:** make rendered content, configuration and snapshot baselines self-contained fixtures; isolate auxiliary fixtures from host content, support sample opt-out, scope snapshots to rendered suites and avoid loading site secrets in Vitest.
* **ci:** pin the Playwright test runner to Ubuntu 24.04.
* **release:** remove release-please and switch to the manual release workflow documented in docs/releasing.md; ordinary pushes no longer create release PRs, tags or GitHub releases.

## [1.41.0](https://github.com/TheClooneyCollection/11ty-subspace-builder/compare/v1.40.1...v1.41.0) (2026-10-04)


### Features

* **i18n:** add opt-in localized content and navigation: `site.i18n` config, second languages under `/<code>/` (posts, notes, listings, tags, series), `_data/locales/<code>.yaml` UI overrides ([bbeafa7](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/bbeafa7c513ad207691122f624ec5324bacb6095))
* **i18n:** add translation notices and missing-link fallback: `translatedBy: ai` notice linking to the original, untranslated `/<code>/` links fall back to the default-language page ([c90ae51](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/c90ae5169489d222d50c7c77e4e7858eec0ae3ee))
* **i18n:** add header language controls and preserve notice line breaks ([6df6c61](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/6df6c610099d1a7c119c2305a0c1b30fd5643e9d))


### Bug Fixes

* **i18n:** handle templates without output paths ([3358dc5](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/3358dc572a4cac54acc235bfc8e5a5c96dcf687e))


### Documentation

* require linear git history ([d456dac](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/d456dacb62616b42a6dbd5a9b100cec4e29116e1))
* add i18n plan, content contract and downstream guide (`docs/feature-i18n.md`) ([805bac8](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/805bac874902fd7a6c91a1fee317e991925d2b53))

## [1.40.1](https://github.com/TheClooneyCollection/11ty-subspace-builder/compare/v1.40.0...v1.40.1) (2026-10-03)


### Bug Fixes

* stop rendering CHANGELOG.md as a site page ([a8bf6d1](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/a8bf6d1cdabaa0061e0e5c3965e97c7c8395ebcd))

## [1.40.0](https://github.com/TheClooneyCollection/11ty-subspace-builder/compare/v1.39.0...v1.40.0) (2026-10-02)


### Features

* configurable default sort for series pages ([fe2114e](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/fe2114e0a51e6d484356d53ec41a1167c391e322))
* configurable home target via site.home.target ([01072af](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/01072af70da8e516532da50cd418a873e3d032e2))
* support gist URLs in {% github %} shortcode ([ed7540a](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/ed7540afa4a07f3115fd0d509e18819f2283fcda))


### Bug Fixes

* avoid template-path blog pagination links ([8da8752](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/8da8752696cc9816ce41604973aafdf6014f7987))
* clear series data during starter reset ([8178685](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/8178685db831f14b733d04e49cd3848f83eb2a3a))
* harden empty series and home pagination ([fe71092](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/fe71092778e4d328a2541ac7c4bab5da2a6aa372))
* order same-day series entries by front matter time ([9e7d7cb](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/9e7d7cba2531a1519a824731ad1cd8441524d234))
* section styles, internal links, and nav order for home target ([4c09a3e](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/4c09a3ebe5815901a53d6d33f243e0137d6a0161))
* support contain mode for project card images ([eb0df3b](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/eb0df3b89e4e283dbef06f9afcf1d45e08c690ab))

## [1.39.0](https://github.com/TheClooneyCollection/11ty-subspace-builder/compare/v1.38.0...v1.39.0) (2026-06-09)


### Features

* add starter reset wizard ([2624240](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/26242404ac70a5e2761ef4bbaac401ce778ed81c))
* support hidden flag on nav items and themes ([de75012](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/de75012ebef2d4ee3d70a872bfb34ea5bc2d2711))

## [1.38.0](https://github.com/TheClooneyCollection/11ty-subspace-builder/compare/v1.37.0...v1.38.0) (2026-05-25)


### Features

* add cloudflare pages deployment checker ([f076028](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/f076028b01731c1b27eed2376fc3db1b0f3a3f05))
* animate cloudflare pages dashboard between api polls ([5bb0505](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/5bb05052e070119b90f8762ea7f6a73e2d3e0811))
* redraw cloudflare dashboard in place at 100ms ([6e09b86](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/6e09b86a6ab1bd3df78260a51a95bc855416f953))

## [1.37.0](https://github.com/TheClooneyCollection/11ty-subspace-builder/compare/v1.36.1...v1.37.0) (2026-05-25)


### Features

* **series:** generalize series across content types ([f6b24c6](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/f6b24c6825f38caeaf49246741f2a99b309c96b6))


### Bug Fixes

* keep ordering fixtures as drafts ([9e35ff5](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/9e35ff56521f16c74c6cd212df88678e1576e36d))

## [1.36.1](https://github.com/TheClooneyCollection/11ty-subspace-builder/compare/v1.36.0...v1.36.1) (2026-05-24)


### Bug Fixes

* **release:** limit release-please to the canonical repo ([c82f48d](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/c82f48d53cab6b21796a549973252726d0bc437b))

## [1.36.0](https://github.com/TheClooneyCollection/11ty-subspace-builder/compare/v1.35.0...v1.36.0) (2026-05-24)


### Features

* add release-please automation ([d00befd](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/d00befd5335f7b7c2dc94a923b5478e8cf8f1499))
* **build:** persist eleventy image cache across builds ([acd35e9](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/acd35e9dd79e9ad2074933de57681256bf46627b))
* order posts and notes by time ([d0f5709](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/d0f57098cc10830096f981a3237c2e7040be5d96))


### Bug Fixes

* make project card titles clickable ([d91324f](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/d91324ff14dd8c97c44ca1b9fabe77faca38eb4b))
* **release:** align release-please tags with repo tags ([ebf4c67](https://github.com/TheClooneyCollection/11ty-subspace-builder/commit/ebf4c670137997544a9506331ce78599181d397a))
