# GitHub Pages — deployment and referral attribution

## Publish the static catalogue

1. Open [repository Pages settings](https://github.com/Ezostylia/ezostylia-connect/settings/pages).
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main**, folder **/(root)** and **Save**.
4. When GitHub reports a successful deployment, verify the assigned URL and open several catalogue tools.

Expected project URL: https://ezostylia.github.io/ezostylia-connect/

The root has an entry point, a `.nojekyll` marker, a self-contained JavaScript interface, 109 real HTML cards visible before JavaScript executes (or when JavaScript is unavailable), social metadata and a sitemap. The site does not use a third-party analytics script or collect visitors' personal details. It is an informational catalogue and does not process payments, logins or AI conversations.

The static `toolkits.html` page groups 36 existing tool links into nine themed collections. Copyable HTML and plain-text lists use clean original links and visible ownership credits. It is discoverable in the sitemap and readable without JavaScript.

The separate static `card-previews.html` gallery serves only same-origin, marked JPG previews; no original art archives or full-resolution files are included. Its separate sharing terms are in `CARD-PREVIEWS.md`.

Sitemap after deployment: https://ezostylia.github.io/ezostylia-connect/sitemap.xml

## Measure actual referrals on the official website

Clicks on **Open tool** (including the static HTML cards) and **Try live** use these attribution parameters:

- `utm_source=github`
- `utm_medium=referral`
- `utm_campaign=ezostylia_connect`
- `utm_content=<public tool identifier>`

Copied HTML and shared URLs remain clean and do not contain campaign parameters. HTML link cards include visible Powered by Ezostylia.com, production and ownership credits and a link to the original tool as described in the [limited link-card permission](LICENSE.md). Parameters identify source and tool only; no personal information is added. No analytics requests are made by this catalogue. Attribution is recorded only according to the official destination's analytics setup and visitor consent.

On the destination's Google Analytics 4 property, use Traffic acquisition and filter by session campaign **ezostylia_connect** or session source/medium **github / referral**. Monitor sessions, engaged sessions, users, landing pages and key events when available; do not treat GitHub views, link clicks or Google impressions as equivalent to destination sessions. Do not infer missing data as zero. GA4 access is needed to verify actual figures.

## Validation

Run `node test.cjs` and `node test-toolkits.cjs`. Verify browser rendering (desktop/mobile), Pages deployment status, live URLs and analytics attribution separately before announcing results.
