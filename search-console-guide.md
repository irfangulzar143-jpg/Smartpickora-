# Google Search Console — Submission Guide for SmartPickora

**Site:** https://irfangulzar143-jpg.github.io/Smartpickora-/
**Sitemap:** https://irfangulzar143-jpg.github.io/Smartpickora-/sitemap.xml (22 URLs, all with `<lastmod>2026-12-18</lastmod>`)
**Prepared:** 2026-12-18 · **Status:** ready to submit — nothing here is submitted yet; Smart (or someone with the Google account) must complete the steps below. No step here is automatic.

> Honest note: submitting a sitemap helps Google discover pages. It does **not** guarantee indexing, ranking, or any timeline. Indexing usually takes days to weeks for a new/changed site.

## 1. Create the property (URL-prefix — the correct type for this site)

1. Go to https://search.google.com/search-console and sign in with the Google account that should own the property.
2. Click **Add property**.
3. Choose **URL prefix** (not Domain). A Domain property needs DNS verification, which is not possible on a `github.io` subdomain Smart does not control at the DNS level.
4. Enter exactly: `https://irfangulzar143-jpg.github.io/Smartpickora-/` (trailing slash included) and click **Continue**.

## 2. Verify ownership (HTML file method — recommended)

1. On the verification screen, choose the **HTML file** method.
2. Download the file Google offers (named like `google1234567890abcdef.html`).
3. Add that file to the repository root (same folder as `index.html`) and push to `main` — GitHub Pages will deploy it within a minute or two.
4. Open `https://irfangulzar143-jpg.github.io/Smartpickora-/google1234567890abcdef.html` in a browser to confirm it loads, then click **Verify** in Search Console.
5. Alternative if the file method is awkward: use the **HTML tag** method instead — paste the `<meta name="google-site-verification" content="…">` tag into the `<head>` of `index.html`, push, then click Verify. (Either method works; do not use both.)
6. Keep the verification file/tag in place afterwards — removing it drops the verification.

## 3. Submit the sitemap

1. In the left menu, open **Sitemaps** (under Indexing).
2. In "Add a new sitemap", enter: `sitemap.xml`
3. Click **Submit**. Search Console will show the full URL `https://irfangulzar143-jpg.github.io/Smartpickora-/sitemap.xml`.
4. Status should change to **Success** with "Discovered URLs: 22". If it shows an error, re-check that the sitemap URL loads in a browser and is valid XML.

## 4. Ask Google to index the key pages (URL Inspection)

For each of these, paste the URL into the **URL Inspection** box at the top, wait for the result, then click **Request indexing**:
- `https://irfangulzar143-jpg.github.io/Smartpickora-/` (homepage)
- `https://irfangulzar143-jpg.github.io/Smartpickora-/dog-accessories.html`
- `https://irfangulzar143-jpg.github.io/Smartpickora-/cat-accessories.html`
- `https://irfangulzar143-jpg.github.io/Smartpickora-/best-sellers.html`
- `https://irfangulzar143-jpg.github.io/Smartpickora-/dog-harness-buying-guide.html`
- `https://irfangulzar143-jpg.github.io/Smartpickora-/cat-water-fountain-guide.html`

Notes:
- "Request indexing" is a request, not an order — Google decides whether and when to index.
- There is a daily quota on indexing requests (around 10/day); the six pages above fit within it. Do the rest over following days if wanted.
- Pages that render their main content with JavaScript (products, buying guides, comparisons, about, contact, legal pages) may take longer to appear, because Google indexes them after a second rendering pass.

## 5. What to check afterwards

- **Pages (under Indexing):** shows indexed vs not-indexed pages and reasons. "Discovered — currently not indexed" or "Crawled — currently not indexed" on a new site is normal at first; re-check weekly.
- **Performance (Search results):** clicks/impressions/queries — expect zeros for the first days/weeks; this is the report that proves real search visibility once it appears.
- **Core Web Vitals / Mobile Usability:** field data appears only after enough real visits; lab scores from PageSpeed Insights are the stand-in until then.
- **Links:** shows which sites link to SmartPickora — expect nothing until outreach earns links.

## 6. Pages deliberately kept out of the sitemap

- `404.html` — correctly `noindex`; do not submit it.
- `check.html` — internal file-check utility; being set to `noindex` (see technical SEO audit).
- `product.html` — JS demo template, not a real page; being set to `noindex` (see technical SEO audit).

## 7. Things Search Console cannot do here

- It cannot verify Amazon Associates status, affiliate clicks, or earnings — that is Amazon Associates Central.
- It cannot speed up indexing beyond a request, and it cannot make pages rank.
- Access is tied to the Google account used in step 1. Muse cannot submit on Smart's behalf without that account; if Smart wants Muse to check Search Console later, access must be shared from the Search Console settings (Settings → Users and permissions).
