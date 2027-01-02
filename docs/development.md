# Development and deployment

**English** · [简体中文](development.zh-CN.md)

**One JSON catalog with reviewed translations generates both README directories and a static bilingual website. Scope: open-source reverse engineering, independent reimplementations and compatibility projects; REA usage is optional. No backend is needed.**

## Local development

Use Node.js 22 or later.

```sh
npm ci
npm run readme
npm test
npm run dev
```

Preview at `http://127.0.0.1:4387`. Build output is in `dist/`; it is not committed. `npm test` checks data contracts, generated README parity, HTML/assets and SEO metadata. No linked third-party software is installed or executed.

| Path | Purpose |
| --- | --- |
| `src/projects.json` | Canonical English catalog; shared IDs, URLs, taxonomy and source-review dates |
| `src/locales/en.json`, `src/locales/zh-CN.json` | Complete UI, metadata, accessibility, dynamic-message and taxonomy translations |
| `src/locales/projects.zh-CN.json` | Chinese project display fields, keyed by the same IDs; no separate URLs or classifications |
| `scripts/i18n.mjs` | Locale registry, strict coverage / placeholder checks and translation freshness hashes |
| `scripts/catalog.mjs` | Taxonomy and data validation |
| `src/project-covers.json`, `scripts/covers.mjs` | Required reviewed README/GPT previews keyed by project ID; provenance, local asset, size and full-coverage checks |
| `src/project-seo.json`, `scripts/seo.mjs` | Optional per-locale search title (≤60 chars), description (≤155) and H1 subtitle keyed by project ID; kept out of `projects.json` so translation hashes do not change |
| `public/covers/` | Optimized static WebP previews and third-party attribution in `NOTICE.txt` |
| `scripts/readme.mjs` | Generate/check both README catalog blocks |
| `scripts/build.mjs` | Generate HTML, sitemap, robots and security headers |
| `public/` | First-party CSS, JavaScript, favicon and social image |
| `.github/ISSUE_TEMPLATE/` | Suggestion, correction/removal and website-bug forms |
| `.github/workflows/check.yml` | Read-only checks for PRs; tested `main` artifacts automatically deploy to Pages |
| `scripts/deployment-check.mjs` | Verify the production commit, public bytes, security headers, localized 404s and redirect |

## Catalog fields

| Field | Meaning |
| --- | --- |
| `id` | Unique stable lowercase URL anchor; do not rename existing IDs casually |
| `name`, `url` | Display name and current canonical project/page URL |
| `category` | Purpose: `dev-tools`, `games`, `apps`, `hardware`, `integrations`, or `learning` |
| `kind` | Type: `tool`, `reconstruction`, `interoperability`, `integration`, `analysis`, or `resource` |
| `relationship` | Project provenance label from `scripts/catalog.mjs`; independent reimplementations and compatibility projects need no REA connection. Use a REA-specific label only when supported. |
| `summary`, `target` | Website description and target/platform context |
| `listSummary` | Optional one-sentence README description, at most 160 characters; falls back to `summary`. Preserve the actual scope and maturity. |
| `evidence`, `evidenceScope` | Primary HTTPS source and the exact scope it supports; prefer a full commit-pinned URL |
| `status`, `limitation` | Author-reported maturity and important missing features, dependencies or evidence limits |
| `license`, `licenseUrl` | Scoped license label and primary license notice; `null` is allowed for a reading-only case study/resource, not unlicensed software |
| `licenseNote` | Optional detail about separate asset or third-party terms |
| `secondary`, `secondaryLabel` | Optional supporting source and link label |
| `checked` | Actual source-review date in `YYYY-MM-DD`; never set to a future date |
| `reviewFirst` | Set to `true` for games with a self-contained, source-backed answer suitable for the top of the page. Give the relevant edition, limits and ownership requirements in both languages. |
| `relatedDate`, `relatedTarget` | Optional prior review date and target text for ranking related projects only. On an editorial refresh, copy the previous `checked` and, if changed, `target` once. Keep existing ranking inputs on later reviews. Display and sitemap dates still follow the actual evidence. |
| `sourceUnavailableOn` | Optional date a formerly listed source failed review. Keep the last successful `checked` date. The site keeps a searchable history page and withdraws outbound claims, README entries and recommendations. Recheck the repository, license, cover and translations before clearing this field. |
| `withdrawalReason` | Bilingual explanation when an accessible project no longer meets the inclusion criteria. Set `checked` to the review date. Historical pages keep dated context without project or release links. Do not combine with `sourceUnavailableOn`. |
| `initial`, `tag`, `tone` | Small display mark, specific subtitle and one of `mint`, `peach`, `lavender`, `sand` |

Purpose, output type, project relationship and maturity are independent. REA usage is not an inclusion requirement; early/alpha projects may be listed with accurate limitations. Empty purpose groups are hidden. Search covers visible card text and evidence details; purpose and type filters combine. Entries remain readable without JavaScript.

Run `npm run readme` after data or translation changes. `npm test` fails if either README is stale. Only the catalog blocks between marker comments are generated; surrounding prose can be edited normally.

## README card previews

Cards use the first suitable README header or screenshot after review, not badges, small logos or arbitrary gallery images. **Covers are required for every catalog project**: `scripts/covers.mjs` fails check/build when any project is missing a cover (letter-initial card fallbacks must not ship). Prefer ingesting a suitable upstream screenshot; otherwise add an original GPT/Codex Images cover via `scripts/ingest-gpt-covers.mjs`. Failed image requests still preserve card layout and text. Both languages share the same image and translated alternative text/source labels. Images load lazily from this site's origin, never from an upstream image host. Builds do not fetch or crawl.

| `src/project-covers.json` field | Meaning |
| --- | --- |
| Project ID key | Existing stable catalog ID; no separate project record |
| `src` | `/covers/ID-CONTENTHASH.webp`; first 12 SHA-256 digits of the local file |
| `width`, `height` | Actual image dimensions; at most 960 × 720; static WebP, at most 250 KB |
| `readme`, `source` | Commit-pinned README attribution and original HTTPS image URL, without temporary signed parameters |
| `checked` | Date the image and its context were reviewed |

For a new cover, review the original README and applicable image rights, resize without distorting/cropping meaningful content, strip metadata, save a still frame for animations, and add the map record plus source attribution in `public/covers/NOTICE.txt`. Previews retain third-party rights; they are not relicensed under this directory's MIT license or proof of working software. Run `npm test`, `npm run test:analytics` and browser checks. The validator rejects unknown IDs, unsafe paths, mismatched dimensions/hashes and orphan assets. README catalogs and project translation hashes do not change when only the cover map changes.

## Internationalization

English keeps `/` and `/method/`; Simplified Chinese uses `/zh/` and `/zh/method/`. Each has a localized 404 page, social image, self-canonical URL, reciprocal `hreflang` and locale-specific structured data. The sitemap lists four indexable pages; 404 pages remain `noindex`. No server, runtime translation service or language negotiation is needed. Plain links switch the corresponding page even without JavaScript; with JavaScript they also preserve query strings and anchors. Filters reset on navigation. Language navigation uses no cookies, saved language preference or automatic redirects. Optional analytics consent is separate; see [Analytics](ANALYTICS.md).

Every UI key and project display field is required in both languages; there is no silent English fallback. Brands, technical identifiers, commands and SPDX identifiers retain their original spelling. Translations never change project IDs, URLs, taxonomy or review dates. Changing an English source record invalidates its translation hash: review the Chinese wording first, then calculate `sourceHash(project)` exported by `scripts/i18n.mjs` and set that entry's `sourceHash`. This detects stale translations but does not certify their factual accuracy. Example for one reviewed entry:

```sh
node --input-type=module -e "import {loadProjects} from './scripts/catalog.mjs'; import {sourceHash} from './scripts/i18n.mjs'; console.log(sourceHash((await loadProjects()).find(p => p.id === 'photocraft')))"
```

To add a language, register its paths and metadata in `scripts/i18n.mjs`, provide complete UI/project translations plus its README, and extend validation/browser coverage. Regenerate social images with `node scripts/social-image.mjs` after changing their messages; these are local HTML screenshots, not model-generated images. Production verified on 2026-10-12: Cloudflare Pages serves the nearest `404.html` for unknown paths, including nested Chinese paths under `/zh/`, with a real 404 status and the matching language. Recheck this after deployment rather than adding a wildcard 200 rewrite.

## Policy-sensitive entries

**Wording rules apply to every entry; the listed pages carry no ads (`policySensitiveIds` in `scripts/catalog.mjs`).** Console-game ports and decompilations that need a user-supplied copy, plus security or platform-adjacent studies, attract the closest ad-network and rights-holder review. Production AdSense Auto ads (`ca-pub-4802329815278145`) load only on guide pages and active project detail pages outside this list (never on the homepage, category pages, method/policy pages, 404s, archived entries, or local/preview origins).

- State "requires your own legally obtained copy" where the project needs game data. Negative statements such as "no keys or firmware redistributed" are fine; never present keys, dumps or firmware as something to obtain.
- `evidence`, `secondary` and other links point only to the project, its releases or documentation, never to ROM/ISO, key, firmware or dump-tool sites.
- `validateProjects` (`scripts/catalog.mjs`) rejects piracy, crack and keygen wording plus known ROM-site hosts in both languages, SEO overrides and detail blurbs.
- Skip projects that unlock paid content or remove DRM (for example, Pinyon Shift enables a formerly paid add-on by default, and DriveClub Recomp offers a launcher switch that unlocks the add-on cars and tours).
- Skip projects whose releases ship an executable recompiled or compiled from game code, even if users must still supply their own copy for the game assets (for example, the Skate1Recompiled v0.2.0 release ships a prebuilt skate1.exe). Projects that build or generate the game binary on the user's machine from their own copy can be listed.
- Current list: `opensmash-ultimate`, `kartpad`, `dusklight`, `totk-recomp`, `savage-wind-recomp`, `las-recomp`, `sm64ds-decomp`, `khdays-decomp`, `khdays-port`, `battleship`, `oracles-decomp`, `goldeneye-pc-port`, `sotn-decomp`, `sotc-decomp`, `downhill-revived`, `lain-psx-decompiled`, `zelda-wwhd-recomp`, `b2recomp`, `metroid-prime-port`, `conker-recompiled`, `mariokart64-recomp`, `nsmb`, `sly1`, `gow-psp-recomp`, `cogbox`, `redalert2-recomp`, `ff7-decomp`, `bfm-decomp`, `god-hand-decomp`, `vandal-hearts-pc-port`, `ac-decomp`, `marathon-recomp`, `af`, `rood-reverse`, `brawl`, `fable-2-recomp`, `xcx-recomp`, `xc2-recomp`, `alienrerecomp`, `srw64-recomp`, `recompia`, `fefw-recomp`, `mkw-recomp`, `gt3-revisited`, `smm2recomp`, `banjorecomp`, `dk64-recompiled`, `redriver2`, `sdlpal`, `minish-cap-3ds`, `ac6recomp`, `downpourrecomp`, `gb-recompiled`, `dino-recomp`, `goemon64recomp`, `simpsons-game-recomp`, `aegis`, `rook`. TotK Recomp also documents Atmosphère cheat files for single-player use.

## Browser checks

```sh
npx playwright install chromium webkit
npm run dev
# In another terminal:
npm run test:browser
# Against the deployed site:
TEST_URL=https://awesomerea.com TEST_OUTPUT=test-results/production npm run test:browser
```

The suite checks both languages in Chromium/WebKit, 320–1440px layouts, each purpose/type combination, Chinese search, reset, entry-anchor recovery, reciprocal language navigation, Issue links, clipboard paths, cover loading/provenance, failed-image layout fallback, no-JavaScript rendering, localized 404s and automated accessibility. It seeds declined analytics consent so these regressions never send Google traffic. Run `npm run test:analytics` for the separate mock-only consent, withdrawal, privacy-signal, storage and preview-isolation tests. This is not physical-device or full accessibility certification. Reports and screenshots remain local under ignored `test-results/`.

## Deployment

**Everyone, human or Agent, follows Issue → worktree → PR → owner's release approval → automation hub merge → automatic main deployment.** Start with an Issue, develop in an isolated worktree on `agent/issue-<number>`, and open a PR targeting `main` with `Fixes #<number>` in its body.

| Route | Development and delivery |
| --- | --- |
| Default | Label the Issue `agent` → the automation hub prepares a plan → Xun approves the plan card → development and self-tests → PR and restricted read-only review |
| Local interactive | Xun and a local Agent also start with an Issue/worktree → open a PR and add `deliver-attended` → the hub reviews, runs Check and sends the release card |
| Shared release gate | Current work passes native review and the designated Check → Xun clicks “同意上线” (approve release) on the card bound to that work → the automation hub merges → main deploys automatically |

Plan approval authorizes only development and restricted read-only review, not a release. Saying “release” in chat only requests this flow; it does not replace approval on the current work's card. Do not push main, merge main locally, force push, merge PRs yourself or run deployment commands locally. Local main is only for pulling and creating worktrees. Agents hand off only through Issues, PRs and comments; never modify another contributor's worktree or branch.

After the hub merges, the `main` update triggers GitHub Actions to validate/build the commit, run mock-only analytics and local browser checks, transfer the tested `dist/` artifact to the release job, then automatically publish to the existing Cloudflare Pages project `awesomerea`. Pull requests run checks only, without publishing credentials. Production releases are serialized so an older run cannot overwrite a newer one. Browser checks use the digest-pinned official Playwright image; update its version alongside the Playwright lockfile to keep browser binaries and fonts reproducible.

Wait for the [Check and deploy website workflow](https://github.com/kaixinbaba/awesome-rea/actions/workflows/check.yml) to succeed. The final step verifies the Cloudflare production commit matches the workflow SHA, all public files match the tested artifact, and security headers, bilingual 404s and the old-host 301 remain correct. Local tests, Preview or a successful push do not mean GitHub CI passed, let alone release acceptance. Rollbacks follow the same flow: create an Issue/worktree/PR for the revert, obtain Xun's approval on the current rollback card, then let the hub merge and trigger automatic deployment. Do not revert main locally or upload artifacts from your machine.

Repository configuration: Actions secret `CLOUDFLARE_API_TOKEN` (dedicated account-scoped Pages Edit credential) and variable `CLOUDFLARE_ACCOUNT_ID`. Never store credential values in Git, documentation, local reports or chat. The initial dedicated token expires on 2027-10-13; renew in Cloudflare and replace the Actions secret before expiry. Validation jobs never receive the token.

The Pages project retains Direct Upload mode because Cloudflare cannot convert that existing project to native Git integration. GitHub Actions supplies the Git-triggered release; no new Pages project or domain migration is needed. Wrangler 4.135.0 is an internal CI step; **never run `wrangler deploy` or `wrangler pages deploy` locally**. CI publishes only `dist/`, never the repository, private notes, environment files or test artifacts. Do not add a `--force` flag.

The production domain and default site origin are `https://awesomerea.com`. Its apex CNAME points to `awesomerea.pages.dev`; Cloudflare Pages owns the custom-domain binding and HTTPS certificate. Set `SITE_URL=https://your-domain.example` before building to override canonical, Open Graph and sitemap origins. A build setting alone does not bind a domain. Verify deployed files, response headers, real page behavior and any hostname redirects after publishing.

The old `awesomerea.pages.dev` hostname redirects permanently (301) to `https://awesomerea.com`, preserving paths and query strings while excluding preview subdomains. This is an account-level Cloudflare Bulk Redirect: list `awesome_rea_primary_domain`, rule `Awesome REA primary domain`. It is configured in Cloudflare, not the deployment files; preserve it when moving accounts. Do not replace it with a catch-all Pages `_redirects` rule, which would also affect the custom domain. Exact typo redirects for `/zh/projects/brawl/）via` and `/zh/projects/ac-decomp/）via` (including both `%EF%BC%89via` and `%ef%bc%89via` encodings; Cloudflare Pages matches percent-hex case-sensitively) live in `public/_redirects` as 308s to the clean Chinese project pages; keep them exact.

Cloudflare Real User Measurements (RUM) is explicitly disabled for `awesomerea.com` to prevent its default analytics-beacon injection. Recheck this setting when attaching a new domain; the browser suite rejects unexpected third-party requests.

Search queries and language preferences are not stored or transmitted. Optional GA4 loads only after explicit consent on `https://awesomerea.com`; declined/default visits, privacy signals, local and preview origins send no analytics. Consent is stored for up to 180 days, and footer settings allow withdrawal. CSP permits only the required Google tag and collection origins in addition to existing first-party assets. GSC domain verification and sitemap submission are separate from browser analytics. See [Analytics](ANALYTICS.md) for resource IDs, privacy rules and actual verification status. Cloudflare still processes delivery/security request metadata; Google, GitHub Issues and external links are governed by their destination services.
