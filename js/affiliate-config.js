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
    {id: "supportive-dog-bed", note: "VERIFIED 2026-12-18: Bedsure Orthopedic Dog Bed, Medium Grey, ASIN B089QXMQXK, $37.57 as of Dec 15, 2026 (SanePrice). Tagged link: amazon.com/dp/B089QXMQXK?tag=smartpickorau-20. Generic Unsplash photo (illustrative) until a SiteStripe image arrives."},
    {id: "pet-carrier", note: "VERIFIED 2026-12-18: brand LEHNI, model YN007, ASIN B0DQ8FDJXG, title/dimensions (17 × 11 × 11 in, up to 16 lbs, TSA airline approved) confirmed via third-party sources (Amazon cached listing, doggywish, catgearpicks) + Smart's size-chart photo. Affiliate link WIRED: SiteStripe link supplied by Smart 2026-12-18 with tag=smartpickorau-20 (linkId 737a5f8928105fbe5bf7418cd57b20fc), used verbatim. PRICE UNVERIFIED — third-party sources conflict ($17.99–$49.98); $19.99 cluster from Dec 2026 roundups (petscathouse Dec 12, bestchoiceatlas Dec 12, bestpickcompass Dec 10) vs mirror-shop markups $28.24–$49.98. Do NOT set a price until the live Amazon listing is checked. RATING UNVERIFIED (4.6★ ~1.7K cited only by Aug–Oct 2026 trackers). Variations: Grey (photographed) + Blue (confirmed via bigfrenchies variant table); White/Green listed per Smart's instruction, NOT confirmed in any third-party source — needs live-listing check. Real product photos supplied by Smart (6 images, Grey, in images/pet-carrier/) — IMAGE UPLOAD BLOCKED: github push-files rejects non-UTF-8 files, so the JPEGs are in the local working tree only and must be uploaded via the GitHub web UI; the product page falls back to placeholders until they are live."},
    {id: "grooming-brush", note: "VERIFIED 2026-12-18: Hertzko Self Cleaning Slicker Brush, Purple, ASIN B00ZGPI3OY, $14.99 as of Dec 17, 2026 (Pickoryx). Tagged link: amazon.com/dp/B00ZGPI3OY?tag=smartpickorau-20. Generic Unsplash photo (illustrative) until a SiteStripe image arrives."},
    {id: "interactive-pet-toy", note: "VERIFIED 2026-12-18: Outward Hound Hide-A-Squirrel XL, ASIN B005VS9WO6, $17.59 as of Dec 7, 2026 (PawPicked). Tagged link: amazon.com/dp/B005VS9WO6?tag=smartpickorau-20. Generic Unsplash photo (illustrative) until a SiteStripe image arrives."},
    {id: "cat-scratching-post", note: "VERIFIED 2026-12-18: SmartCat Pioneer Pet Ultimate Scratching Post, Beige, ASIN B000634MH8, $69.99 as of Dec 17, 2026 (PetProofLab). Tagged link: amazon.com/dp/B000634MH8?tag=smartpickorau-20. Generic Unsplash photo (illustrative) until a SiteStripe image arrives."},
    {id: "stainless-pet-bowl", note: "ASIN B01DOP5L4M confirmed (Amazon Basics bowl) but PRICE UNVERIFIED — dated Dec 2026 US prices disagree ($16.81–$27.98, all undated). Stays a demo entry until a dated price is verified."},
    {id: "pet-water-fountain", note: "VERIFIED 2026-12-18: PetSafe Drinkwell Platinum 168 oz Gray, ASIN B000L3XYZ4, $44.99 as of Dec 16, 2026 (SanePrice). Tagged link: amazon.com/dp/B000L3XYZ4?tag=smartpickorau-20. Generic Unsplash photo (illustrative) until a SiteStripe image arrives."},
    {id: "washable-pet-blanket", note: "Price verified $33.24 (Dec 17, 2026, Grey & Gentle) for PetAmi Waterproof Dog Blanket 60x80 — ASIN B07KJSZDN6 single-source (Desertcart mirror only). Confirm the ASIN via SiteStripe before publishing; stays a demo entry."},
    {id: "pet-hair-remover", note: "Price verified $24.99 (Dec 10, 2026, The Decide Lab) for ChomChom Roller Original White — ASIN NOT confirmed (assumed B00S7F6FBE appears in no source). Do not publish until the ASIN is confirmed via SiteStripe or the live listing."},
    {id: "dog-harness", note: "ASIN B01M8JT6FT confirmed (live redirect 2026-12-18 + third-party sources). Price VERIFIED $17.98 as of Dec 17, 2026 (DoggyDen). Supplied amzn.eu short link carries NO tag parameter (untagged); tagged equivalent pending Smart confirmation via Associates Central. Generic Unsplash photo (illustrative) until a SiteStripe image arrives."}
  ]
};
