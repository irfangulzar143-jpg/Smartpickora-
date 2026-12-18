/* ===== SmartPickora affiliate configuration (js/affiliate-config.js) =====
   STATUS 2026-12-18: Amazon Associates account APPROVED — confirmed by
   Smart on 2026-12-18. The required statement "As an Amazon Associate I
   earn from qualifying purchases" is shown as ACTIVE on the site.
   Tracking tag CONFIRMED by Smart on 2026-12-18: "smartpickorau-20" for
   BOTH the US and UK marketplaces (recorded in ASSOCIATE_TAGS below).
   The existing rabbitgoo harness link in js/products.js (an amzn.eu short
   link) is left exactly as supplied; its tag is hidden inside the short
   link and could NOT be verified from the short URL itself — do NOT
   rebuild it into a guessed full URL. Any NEW full Amazon URL built for
   a verified product must use tag=smartpickorau-20. */
const SP_AFFILIATE_CONFIG = {
  /* Associate tags by marketplace. Confirmed by Smart 2026-12-18. */
  ASSOCIATE_TAGS: {
    us: "smartpickorau-20",
    uk: "smartpickorau-20"
  },
  /* Products to verify before they may be presented as recommendations.
     Each entry needs: real ASIN, current verified price, seller check,
     and a tagged Associates link for the right marketplace. */
  PRODUCTS_TO_VERIFY: [
    {id: "supportive-dog-bed", note: "Demo placeholder — needs a real model, ASIN and verified price."},
    {id: "pet-carrier", note: "Demo placeholder — needs a real model, ASIN and verified price."},
    {id: "grooming-brush", note: "Demo placeholder — needs a real model, ASIN and verified price."},
    {id: "interactive-pet-toy", note: "Demo placeholder — needs a real model, ASIN and verified price."},
    {id: "cat-scratching-post", note: "Demo placeholder — needs a real model, ASIN and verified price."},
    {id: "stainless-pet-bowl", note: "Demo placeholder — needs a real model, ASIN and verified price."},
    {id: "pet-water-fountain", note: "Demo placeholder — needs a real model, ASIN and verified price."},
    {id: "washable-pet-blanket", note: "Demo placeholder — needs a real model, ASIN and verified price."},
    {id: "pet-hair-remover", note: "Demo placeholder — needs a real model, ASIN and verified price."},
    {id: "dog-harness", note: "ASIN B01M8JT6FT confirmed (live redirect 2026-12-18 + third-party sources). Supplied amzn.eu short link carries NO tag parameter (untagged); tagged equivalent pending Smart confirmation via Associates Central. Price still null, rating unverified."}
  ]
};
