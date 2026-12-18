/* ===== SmartPickora affiliate configuration (js/affiliate-config.js) =====
   STATUS 2026-12-18: Amazon Associates account APPROVED — confirmed by
   Smart on 2026-12-18. The required statement "As an Amazon Associate I
   earn from qualifying purchases" is shown as ACTIVE on the site.
   Tracking tag CONFIRMED by Smart on 2026-12-18: "smartpickorau-20" for
   BOTH the US and UK marketplaces (recorded in ASSOCIATE_TAGS below).
   The rabbitgoo harness now uses Smart's US SiteStripe link (ASIN
   B08S35YJK7, tag=smartpickorau-20 present, linkId
   1d18e70c403d8166878647a0cfefa14a) as its primary Buy link. The UK
   amzn.eu short link (ASIN B01M8JT6FT) is kept on record below — its tag
   is hidden inside the short link and could NOT be verified from the
   short URL itself (no tag= parameter in the final redirect URL), so
   clicks through it will not currently earn commission; Smart should
   generate a tagged UK link in Associates Central. Do NOT rebuild it
   into a guessed full URL. Any NEW full Amazon URL built for a verified
   product must use tag=smartpickorau-20. */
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
    {id: "pet-carrier", note: "VERIFIED 2026-12-18: brand LEHNI, model YN007, ASIN B0DQ8FDJXG, title/dimensions (17 × 11 × 11 in, up to 16 lbs, TSA airline approved) confirmed via third-party sources (Amazon cached listing, doggywish, catgearpicks) + Smart's size-chart photo. Affiliate link WIRED: SiteStripe link supplied by Smart 2026-12-18 with tag=smartpickorau-20 (linkId 737a5f8928105fbe5bf7418cd57b20fc), used verbatim. PRICE UNVERIFIED — third-party sources conflict ($17.99–$49.98); $19.99 cluster from Dec 2026 roundups (petscathouse Dec 12, bestchoiceatlas Dec 12, bestpickcompass Dec 10) vs mirror-shop markups $28.24–$49.98. Do NOT set a price until the live Amazon listing is checked. RATING UNVERIFIED (4.6★ ~1.7K cited only by Aug–Oct 2026 trackers). Variations: Grey (photographed) + Blue (confirmed via bigfrenchies variant table); White/Green listed per Smart's instruction, NOT confirmed in any third-party source — needs live-listing check. Real product photos supplied by Smart (6 images, Grey, in images/pet-carrier/) — uploaded via GitHub web UI 2026-12-18 (commit ad32915) and verified live 200."},
    {id: "grooming-brush", note: "VERIFIED 2026-12-18: Hertzko Self Cleaning Slicker Brush, Purple, ASIN B00ZGPI3OY, $14.99 as of Dec 17, 2026 (Pickoryx). Tagged link: amazon.com/dp/B00ZGPI3OY?tag=smartpickorau-20. Generic Unsplash photo (illustrative) until a SiteStripe image arrives."},
    {id: "interactive-pet-toy", note: "VERIFIED 2026-12-18: Outward Hound Hide-A-Squirrel XL, ASIN B005VS9WO6, $17.59 as of Dec 7, 2026 (PawPicked). Tagged link: amazon.com/dp/B005VS9WO6?tag=smartpickorau-20. Generic Unsplash photo (illustrative) until a SiteStripe image arrives."},
    {id: "cat-scratching-post", note: "VERIFIED 2026-12-18: SmartCat Pioneer Pet Ultimate Scratching Post, Beige, ASIN B000634MH8, $69.99 as of Dec 17, 2026 (PetProofLab). Tagged link: amazon.com/dp/B000634MH8?tag=smartpickorau-20. Generic Unsplash photo (illustrative) until a SiteStripe image arrives."},
    {id: "stainless-pet-bowl", note: "ASIN B0CRV41Q3Y verified (XIAZ Elevated Dog Bowl Stand, model RDB-01, Medium/Black). Price $19.99 as of Aug 2026 (asinsight, 6 category reports) — 4 months old, re-check on the live listing; mirror shops $49.48–$67.48 are markups, NOT Amazon's price. Rating 4.4/5, ~5.2K reviews (Aug 2026 asinsight). Amazon Basics candidate B01DOP5L4M closed (replaced — different product). 11 Smart-supplied real photos (Dec 18, 2026) — gallery live; Basic tier = 2 stainless bowls, dishwasher-safe; not for small breeds under 8 in shoulder height; new version removed the bone accessory (old/new shipped alternately)."},
    {id: "pet-water-fountain", note: "VERIFIED 2026-12-18: PetSafe Drinkwell Platinum 168 oz Gray, ASIN B000L3XYZ4, $44.99 as of Dec 16, 2026 (SanePrice). Tagged link: amazon.com/dp/B000L3XYZ4?tag=smartpickorau-20. Generic Unsplash photo (illustrative) until a SiteStripe image arrives."},
    {id: "washable-pet-blanket", note: "VERIFIED 2026-12-18: gogobunny Waterproof Pet Blanket 30x70 in, Dark Grey/Light Grey — ASIN B0B432YY5Z, US SiteStripe link supplied by Smart 2026-12-18 (tag=smartpickorau-20, linkId 845d03532c7601f9a7b79f2b1160e8c2), USA-only. Price $7.59 as of Dec 17, 2026 (SanePrice, Prime members' price; $7.98 Dec 10, bestpickcompass). Rating 4.4/5 (Dec 2026; over 19,000 reviews per bestchoiceatlas Dec 8, 2026). Size 30x70 in confirmed (SanePrice + asinsight title); other sizes/colours on the listing — check before buying. 6 real product photos supplied by Smart (images/pet-blanket/) — uploaded via GitHub web UI 2026-12-18 and verified live. PetAmi candidate B07KJSZDN6 ($33.24) removed — not the listed product; its price/size do NOT apply."},
    {id: "pet-hair-remover", note: "VERIFIED 2026-12-18: ChomChom Roller Pet Hair Remover — Original Size, White, ASIN B00BAGTNAQ (confirmed via Smart's SiteStripe link + cloverlight/camelcamelcamel/parseshelf). Price $24.99 as of Dec 9, 2026 (cloverlight; $24.99 also Dec 15, parseshelf; 90-day avg $24.30). Rating 4.5/5, 206,565 reviews (Dec 9, 2026, cloverlight). US SiteStripe link supplied by Smart 2026-12-18 (tag=smartpickorau-20, linkId b6ce51e49f3a312cec9c9ad0f921f631; Buy Box seller A3VV0QMOMH4I0D matches cloverlight), USA-only. 9 Smart-supplied real photos (Dec 2026); upload via GitHub web UI in progress at time of push — site falls back to the generic photo until the JPEGs are live."},
    {id: "dog-harness", note: "UPDATED 2026-12-18 (USA-ONLY per Smart 09:45 PST): US SiteStripe link is the ONLY Buy link (ASIN B08S35YJK7, amazon.com, tag=smartpickorau-20, linkId 1d18e70c403d8166878647a0cfefa14a — supplied by Smart 2026-12-18). Colour corrected to Beige (photographed); Black also listed. PRICE UNVERIFIED for the US listing — price is null in the catalogue. The $17.98 figure was verified for the UK listing only (DoggyDen Dec 17, 2026) and is NOT carried over. US third-party sources conflict and none ties a dated price to ASIN B08S35YJK7 specifically ($15.16 bestchoiceatlas Dec 13; $26.98 dealnews Nov 11; mirror-shop markups $41.75–$51.96; camelcamelcamel page exists but shows no price in search results) — check the live Amazon listing. Rating 4.5/5 (Dec 2026 US review roundups — goldoodle, mypawadvisor; no review count tied to this ASIN). UK record (internal only, NOT on the product page): ASIN B01M8JT6FT (amazon.co.uk/dp/B01M8JT6FT via amzn.eu/d/00GIq9al), price $17.98 as of Dec 17, 2026 (DoggyDen); short link UNTAGGED — no tag= in the final redirect URL. 9 real product photos supplied by Smart (Beige, in images/dog-harness/) — uploaded via GitHub web UI 2026-12-18 (commit 5b948a3) and verified live 200."}
  ]
};
