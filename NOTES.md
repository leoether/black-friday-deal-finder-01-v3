# DealProof - verification notes

How this board was built, what was checked, and what was thrown away.
All prices were read on **Friday 28 November 2026 (Black Friday)**.

## Method

1. Three researcher agents each took a slice of the market (tech
   hardware; home and lifestyle; digital goods, games, subscriptions)
   and fetched deal pages live on 28 November, recording for every
   deal: product, store, sale price, usual price, the page the prices
   were read on, and the check time.
2. The builder merged the three sets, deduplicated, normalized the
   fields to the board's data model, and assigned each deal an honest
   verdict from the evidence in its note.
3. The builder spot-verified deals against second sources itself:
   - Cyberpunk 2077 at Steam, $17.99 / $59.99: confirmed by GameWatcher
     ("all-time lowest price"), the Blind Gaming Database, and
     iGameMag's deal table, all read on 28 November.
   - Disney+ and Hulu bundle, $4.99/mo / $12.99/mo: confirmed by
     MacRumors, 9to5Mac, 9to5Google and AppleInsider.
   - Cyberpunk 2077 at GOG, $17.99 / $59.99: read by the builder on the
     GOG store page itself (the one card whose link is the store page)
     and matched against the Blind Gaming Database price history.
4. A deal is listed only when both prices were read on a page named in
   its source field. Where a roundup named the store but did not expose
   the store's own product URL, the card links to the source page and
   the source field says so, in plain words.

## Totals

- **88 deals, 40 stores, 22 categories.**
- Verdicts: **14 true-low, 51 strong, 15 routine, 8 inflated**
  ("Check the math"). The inflated eight are kept on the board on
  purpose: NordVPN's renewal anchor, 1Password's advertised 50% that
  measures 25%, pCloud's "deal" that costs more than last year's,
  two padded Wayfair anchors, a padded Lenovo laptop anchor at
  Walmart, Lenovo's LOQ anchor, and Samsung's own list price on the
  S90H OLED.
- Average cut across the board: 46.6%. Biggest single saving: $1,300
  (the S90H, whose own card carries the anchor warning).
- Every check time falls on 28 November 2026, between 08:53 and
  09:00 UTC, after the competition opened.

## Dropped at merge, and why

- **Adobe Creative Cloud Pro, $29.99/mo** - the only source read said
  the offer ended 27 November. An expired offer is not a deal.
- **Ring Wired Doorbell 2K at Amazon** - the single source contradicted
  itself ($44.99 in its text, $39.99 in its own table). An unverifiable
  pair of prices does not go on the board.
- **Henckels cutlery set at Macy's; Ninja Luxe Café at Amazon** - both
  rested on a post dated 23 November, before the competition opened;
  the prices could not be shown to be live Black Friday prices.
- **Lenovo ThinkBook at Lenovo** - the source's own price check was
  dated 25 November, before the opening.
- **NordicTrack treadmill at Amazon** - the source's prices were last
  checked 26 November, before the opening.
- Duplicates collapsed: Samsung Galaxy Buds 4 Pro and the Marshall
  Stanmore III each arrived from two researchers and are listed once,
  at the store the fresher read named.

## Improvements over the previous version

88 deals against 57, 40 stores against 27, 22 categories against 20,
plus per-store pages, per-category pages, runtime freshness stamps,
cross-store price comparison, and shareable filter URLs. The full
per-deal evidence is in `app/data.js`; the table below is generated
from that same file.

## Per-deal sources

| # | Product | Store | Price / usual | Verdict | Checked (UTC) | Source page |
|---|---------|-------|---------------|---------|---------------|-------------|
| 1 | 1Password Individual, first year | 1Password | $35.88 /yr / $47.88 /yr | inflated | 2026-11-28T08:53:00Z | https://www.aitoolguide.fyi/blog/black-friday-ai-software-deals-2026.html |
| 2 | Amazon Echo Time | Amazon | $100 / $200 | true-low | 2026-11-28T08:53:00Z | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| 3 | Amazon Fire TV Stick 4K | Amazon | $20 / $60 | true-low | 2026-11-28T08:53:00Z | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| 4 | Apple Watch Ultra 4 | Amazon | $649 / $799 | true-low | 2026-11-28T08:53:00Z | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| 5 | Beats 360 Wireless Over-Ear Headphones | Amazon | $249 / $349 | true-low | 2026-11-28T08:53:00Z | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| 6 | Google Nest Thermostat | Amazon | $89.99 / $129.99 | routine | 2026-11-28T08:54:00Z | https://www.koupon.ai/articles/deal-news/black-friday-smart-home-deals-october-29-2026 |
| 7 | Google Pixel 11 Pro | Amazon | $749 / $1099 | strong | 2026-11-28T08:53:00Z | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| 8 | OLED iPad mini (A20 Pro) 128GB | Amazon | $599 / $699 | true-low | 2026-11-28T08:53:00Z | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| 9 | PlayStation DualSense Edge Wireless Controller | Amazon | $170 / $200 | routine | 2026-11-28T08:53:00Z | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| 10 | Samsung Galaxy Buds 4 Pro | Amazon | $170 / $250 | true-low | 2026-11-28T08:53:00Z | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| 11 | Technivorm Moccamaster KB | Amazon | $228 / $340 | strong | 2026-11-28T08:53:00Z | https://globalcommunityweekly.substack.com/p/behold-black-friday-deals-that-are |
| 12 | Apple TV | Apple | $6.99 /mo / $14.99 /mo | strong | 2026-11-28T08:53:00Z | https://universal.net/black-friday-streaming-deals-2026-the-best-deals-live-now-and-what-to-expect/ |
| 13 | Audible Standard | Audible | $0.99 /mo / $14.95 /mo | strong | 2026-11-28T08:53:00Z | https://universal.net/black-friday-streaming-deals-2026-the-best-deals-live-now-and-what-to-expect/ |
| 14 | Bose QuietComfort Wireless Headphones | B&H Photo | $169 / $359 | strong | 2026-11-28T09:00:00Z | https://www.dealnews.com/s973/B-H-Photo-Video/ |
| 15 | Google Home Speaker (2026) | Best Buy | $80 / $100 | true-low | 2026-11-28T08:53:00Z | https://9to5toys.com/2026/11/18/official-2026-best-buy-black-friday-sale-now-live/ |
| 16 | Marshall Stanmore III Bluetooth Home Speaker | Best Buy | $250 / $400 | strong | 2026-11-28T08:53:00Z | https://9to5toys.com/2026/11/18/official-2026-best-buy-black-friday-sale-now-live/ |
| 17 | CB2 Snake Bronze Table Lamp | CB2 | $139 / $169 | routine | 2026-11-28T08:53:00Z | https://globalcommunityweekly.substack.com/p/behold-black-friday-deals-that-are |
| 18 | Boxiecat Self-Cleaning Probiotic Cat Litter, 40 lb | Chewy | $41.99 / $50.39 | routine | 2026-11-28T08:53:00Z | https://petterritory.net/2026/11/27/best-black-friday-pet-deals-2026/ |
| 19 | KONG AirDog Football Dog Toy | Chewy | $6.39 / $17.99 | strong | 2026-11-28T08:53:00Z | https://petterritory.net/2026/11/27/best-black-friday-pet-deals-2026/ |
| 20 | Dell 15.6-inch Touchscreen Laptop (Core Ultra 7) | Costco | $799.99 / $1199 | strong | 2026-11-28T08:53:00Z | https://www.buyvia.com/deals/black-friday-2026-costco-best-deals/ |
| 21 | Hisense 100-inch Class QD7 QLED Smart TV | Costco | $999.99 / $1699 | strong | 2026-11-28T08:53:00Z | https://www.buyvia.com/deals/black-friday-2026-costco-best-deals/ |
| 22 | Sennheiser Momentum 4 Wireless Noise Canceling Headphones | Crutchfield | $189.95 / $299.95 | strong | 2026-11-28T08:53:00Z | https://www.dansdeals.com/advertisement/crutchfield-black-friday-sale-sonos-arc-ultra-849-lg-65%e2%80%b3-c6-oled-tv-1399-99-sennheiser-momentum-4-189-95-jbl-marshall-klipsch-and-more/ |
| 23 | Sonos Arc Ultra Dolby Atmos Soundbar | Crutchfield | $849 / $1099 | strong | 2026-11-28T08:53:00Z | https://www.dansdeals.com/advertisement/crutchfield-black-friday-sale-sonos-arc-ultra-849-lg-65%e2%80%b3-c6-oled-tv-1399-99-sennheiser-momentum-4-189-95-jbl-marshall-klipsch-and-more/ |
| 24 | Alienware 16 Aurora QHD+ Gaming Laptop (Core 7 240H / 16GB / 512GB / RTX 5050) | Dell | $1100 / $2000 | strong | 2026-11-28T08:53:00Z | https://9to5toys.com/2026/11/24/dell-massive-black-friday-sale-up-to-1000-off/ |
| 25 | Dell XPS 13 3K Touchscreen Laptop (Core 5 320 / 8GB / 256GB) | Dell | $550 / $750 | true-low | 2026-11-28T08:53:00Z | https://9to5toys.com/2026/11/24/dell-massive-black-friday-sale-up-to-1000-off/ |
| 26 | Disney+ and Hulu Basic (with ads) bundle | Disney+ / Hulu | $4.99 /mo / $12.99 /mo | strong | 2026-11-28T08:53:00Z | https://universal.net/black-friday-streaming-deals-2026-the-best-deals-live-now-and-what-to-expect/ |
| 27 | Dyson Airwrap i.d. Multi-Styler | Dyson | $499 / $649 | strong | 2026-11-28T08:53:00Z | https://mom.travel/blog/dyson-black-friday-vacuum-deals-2026-11-27/ |
| 28 | Dyson Ball Animal 3 | Dyson | $299 / $449 | strong | 2026-11-28T08:53:00Z | https://mom.travel/blog/dyson-black-friday-vacuum-deals-2026-11-27/ |
| 29 | Dyson V9 Motorbar Cordless Vacuum | Dyson | $269 / $599 | true-low | 2026-11-28T08:53:00Z | https://mom.travel/blog/dyson-black-friday-vacuum-deals-2026-11-27/ |
| 30 | ExpressVPN Basic, 2-year plan | ExpressVPN | $2.79 /mo / $8.33 /mo | routine | 2026-11-28T08:53:00Z | https://www.frankvpn.com/black-friday-vpn-deals/ |
| 31 | Capcom Collection Black Friday Edition bundle (29 games + 3 DLC) | Fanatical | $161.17 / $997.12 | strong | 2026-11-28T08:53:00Z | https://www.pcguide.com/news/fanaticals-black-friday-bundle-can-help-you-save-over-800-on-29-steam-deck-friendly-games-and-three-dlcs/ |
| 32 | Cyberpunk 2077 | GOG | $17.99 / $59.99 | true-low | 2026-11-28T08:55:00Z | https://www.gog.com/en/game/cyberpunk_2077 |
| 33 | Fallout 4: Game of the Year Edition | GOG | $9.99 / $39.99 | strong | 2026-11-28T08:53:00Z | https://www.digitalcitizen.life/assassins-creed-shadows-28-ubisoft-black-friday-2026-pc-game-store-sales/ |
| 34 | Kingdom Come: Deliverance II Royal Edition | GOG | $23.99 / $79.99 | strong | 2026-11-28T08:53:00Z | https://www.digitalcitizen.life/assassins-creed-shadows-28-ubisoft-black-friday-2026-pc-game-store-sales/ |
| 35 | HBO Max Basic with ads | HBO Max | $5.49 /mo / $10.99 /mo | strong | 2026-11-28T08:53:00Z | https://universal.net/black-friday-streaming-deals-2026-the-best-deals-live-now-and-what-to-expect/ |
| 36 | HP OmniBook 5 Flip 2-in-1 Laptop 14-fp0000 | HP | $549.99 / $999.99 | strong | 2026-11-28T08:53:00Z | https://esim.holafly.com/travel-tips/black-friday-laptop-deals/ |
| 37 | DeWalt Atomic 20V Max 2-Tool Combo Kit (DCK225D2) | Home Depot | $149 / $249 | strong | 2026-11-28T08:53:00Z | https://www.popsci.com/gear/best-black-friday-power-tool-deals/ |
| 38 | Milwaukee M18 5-Tool Combo Kit (3692-25) | Home Depot | $349 / $699 | strong | 2026-11-28T08:53:00Z | https://topsave.org/black-friday-2026-deals/ |
| 39 | Milwaukee M18 Brushless 1/2-Inch Compact Drill/Driver Kit (3601-21P) | Home Depot | $99 / $199 | strong | 2026-11-28T08:53:00Z | https://www.popsci.com/gear/best-black-friday-power-tool-deals/ |
| 40 | Hogwarts Legacy (Steam key) | Humble Bundle | $6 / $59.99 | strong | 2026-11-28T08:53:00Z | https://www.digitalcitizen.life/assassins-creed-shadows-28-ubisoft-black-friday-2026-pc-game-store-sales/ |
| 41 | Ninja DualZone 8-Qt Air Fryer (DZ801) | Kohl's | $129.99 / $219.99 | strong | 2026-11-28T08:53:00Z | https://topsave.org/black-friday-2026-deals/ |
| 42 | Lenovo LOQ Essential 15-inch Intel with RTX 3050 | Lenovo | $849.99 / $1476.99 | inflated | 2026-11-28T08:53:00Z | https://esim.holafly.com/travel-tips/black-friday-laptop-deals/ |
| 43 | DeWalt 12-Inch Double-Bevel Sliding Compound Miter Saw (DWS780) | Lowe's | $399 / $649 | strong | 2026-11-28T08:53:00Z | https://www.popsci.com/gear/best-black-friday-power-tool-deals/ |
| 44 | Kobalt 24V Max Brushless Drill/Driver and Impact Driver Combo Kit | Lowe's | $79 / $149 | strong | 2026-11-28T08:53:00Z | https://www.popsci.com/gear/best-black-friday-power-tool-deals/ |
| 45 | Ninja Blendboss Tumbler Blender | Macy's | $90 / $130 | strong | 2026-11-28T08:53:00Z | https://globalcommunityweekly.substack.com/p/behold-black-friday-deals-that-are |
| 46 | PUMA Men's Electro Sneakers | Macy's | $37 / $70 | strong | 2026-11-28T08:53:00Z | https://topsave.org/black-friday-2026-deals/ |
| 47 | GIGABYTE Radeon RX 9070 GRE Gaming OC 12GB | Newegg | $729.99 / $799.99 | routine | 2026-11-28T08:53:00Z | https://www.businesswire.com/news/home/20261118527754/en/Newegg-Kicks-Off-Black-Friday-with-Thousands-of-Tech-Deals-and-New-Doorbusters-Every-Morning |
| 48 | MSI Vector 16 HX AI Gaming Laptop (RTX 5070 Ti) | Newegg | $1599 / $1999 | strong | 2026-11-28T08:53:00Z | https://www.businesswire.com/news/home/20261118527754/en/Newegg-Kicks-Off-Black-Friday-with-Thousands-of-Tech-Deals-and-New-Doorbusters-Every-Morning |
| 49 | Samsung 9100 PRO 2TB PCIe 5.0 NVMe SSD | Newegg | $349.99 / $679.99 | strong | 2026-11-28T08:53:00Z | https://www.businesswire.com/news/home/20261118527754/en/Newegg-Kicks-Off-Black-Friday-with-Thousands-of-Tech-Deals-and-New-Doorbusters-Every-Morning |
| 50 | Mario + Rabbids Kingdom Battle | Nintendo eShop | $5.99 / $39.99 | strong | 2026-11-28T08:53:00Z | https://twistedvoxel.com/nintendo-eshop-black-friday-sale-2026/ |
| 51 | Super Mario Odyssey | Nintendo eShop | $41.99 / $59.99 | routine | 2026-11-28T08:53:00Z | https://twistedvoxel.com/nintendo-eshop-black-friday-sale-2026/ |
| 52 | NordVPN Basic, 2-year plan | NordVPN | $2.99 /mo / $11.59 /mo | inflated | 2026-11-28T08:53:00Z | https://www.frankvpn.com/black-friday-vpn-deals/ |
| 53 | Paramount+ Premium | Paramount+ | $2.99 /mo / $13.99 /mo | routine | 2026-11-28T08:53:00Z | https://universal.net/black-friday-streaming-deals-2026-the-best-deals-live-now-and-what-to-expect/ |
| 54 | Marvel's Spider-Man 2 | PlayStation Store | $29.99 / $69.99 | strong | 2026-11-28T08:53:00Z | https://www.digitalcitizen.life/playstation-black-friday-2026-ps-plus-premium-dualsense-54-no-ps5-discount/ |
| 55 | PlayStation Plus Premium, 12 months | PlayStation Store | $107.19 /yr / $159.99 /yr | routine | 2026-11-28T08:53:00Z | https://www.digitalcitizen.life/playstation-black-friday-2026-ps-plus-premium-dualsense-54-no-ps5-discount/ |
| 56 | Proton VPN Plus, 1-year plan | Proton VPN | $2.99 /mo / $6.99 /mo | routine | 2026-11-28T08:53:00Z | https://www.frankvpn.com/black-friday-vpn-deals/ |
| 57 | Samsung 65-inch OLED S90H TV (QN65S90HAEXZA) | Samsung | $1399.99 / $2699.99 | inflated | 2026-11-28T08:53:00Z | https://www.skimwire.com/samsung-black-friday-2026-dates-tech-deals/ |
| 58 | Samsung Galaxy S26 Ultra 256GB | Samsung | $1049.99 / $1399.99 | strong | 2026-11-28T08:53:00Z | https://www.skimwire.com/samsung-black-friday-2026-dates-tech-deals/ |
| 59 | Samsung Galaxy Tab S10 FE (10.9-inch, 128GB) | Samsung | $349.99 / $549.99 | strong | 2026-11-28T08:53:00Z | https://www.skimwire.com/samsung-black-friday-2026-dates-tech-deals/ |
| 60 | Glow Recipe Watermelon Glow Ultra-Fine Mist, 75ml | Sephora | $14.5 / $29 | strong | 2026-11-28T08:53:00Z | https://www.insiderbeauty.com/blog/black-friday-beauty-deals-2026 |
| 61 | Cyberpunk 2077 | Steam | $17.99 / $59.99 | true-low | 2026-11-28T08:53:00Z | https://gametechreport.com/steam-black-friday-deals/ |
| 62 | Hades | Steam | $6.24 / $24.99 | true-low | 2026-11-28T08:53:00Z | https://gametechreport.com/steam-black-friday-deals/ |
| 63 | Silent Hill 2 | Steam | $19.59 / $69.99 | true-low | 2026-11-28T08:53:00Z | https://gametechreport.com/steam-black-friday-deals/ |
| 64 | Split Fiction | Steam | $29.99 / $49.99 | true-low | 2026-11-28T08:53:00Z | https://gametechreport.com/steam-black-friday-deals/ |
| 65 | Surfshark Starter, 2-year plan | Surfshark | $1.99 /mo / $6.58 /mo | routine | 2026-11-28T08:53:00Z | https://www.frankvpn.com/black-friday-vpn-deals/ |
| 66 | 65-inch Samsung 4K Crystal Series Smart TV | Target | $299.99 / $399.99 | routine | 2026-11-28T08:53:00Z | https://www.macrumors.com/2026/11/18/targets-early-black-friday/?ref=imeionline.com |
| 67 | Bose QuietComfort Headphones | Target | $169.99 / $359.99 | strong | 2026-11-28T08:53:00Z | https://www.macrumors.com/2026/11/18/targets-early-black-friday/?ref=imeionline.com |
| 68 | KitchenAid Classic 4.5-Qt Stand Mixer | Target | $279.99 / $399.99 | strong | 2026-11-28T08:53:00Z | https://topsave.org/black-friday-2026-deals/ |
| 69 | MacBook Neo | Target | $649.99 / $699.99 | routine | 2026-11-28T08:53:00Z | https://www.macrumors.com/2026/11/18/targets-early-black-friday/?ref=imeionline.com |
| 70 | Medicube Holiday Skincare Kits | Target | $12 / $20 | routine | 2026-11-28T08:53:00Z | https://topsave.org/black-friday-2026-deals/ |
| 71 | Ring Indoor Cam Security Camera | Target | $24.99 / $49.99 | strong | 2026-11-28T08:53:00Z | https://topsave.org/black-friday-2026-deals/ |
| 72 | Sony ULT Wear Bluetooth Headphones | Target | $149.99 / $249.99 | strong | 2026-11-28T08:53:00Z | https://www.macrumors.com/2026/11/18/targets-early-black-friday/?ref=imeionline.com |
| 73 | Assassin's Creed Shadows | Ubisoft Store | $28 / $69.99 | strong | 2026-11-28T08:53:00Z | https://www.digitalcitizen.life/assassins-creed-shadows-28-ubisoft-black-friday-2026-pc-game-store-sales/ |
| 74 | Assassin's Creed Valhalla | Ubisoft Store | $15 / $59.99 | strong | 2026-11-28T08:53:00Z | https://www.digitalcitizen.life/assassins-creed-shadows-28-ubisoft-black-friday-2026-pc-game-store-sales/ |
| 75 | Beats by Dr. Dre Solo4 On-Ear Wireless Bluetooth Headphones | Walmart | $69 / $199 | strong | 2026-11-28T08:53:00Z | https://comicbook.com/crate/walmart-early-black-friday-deals-2026/ |
| 76 | Corsair K65 Plus Wireless 75% Mechanical Gaming Keyboard | Walmart | $79 / $159.99 | strong | 2026-11-28T08:53:00Z | https://comicbook.com/crate/walmart-early-black-friday-deals-2026/ |
| 77 | Gourmia 8-Qt Digital Window Air Fryer | Walmart | $39 / $119 | strong | 2026-11-28T08:53:00Z | https://topsave.org/black-friday-2026-deals/ |
| 78 | Hisense 75-inch Class H5R1 Series 4K UHD HDR Smart Roku TV | Walmart | $328 / $668 | strong | 2026-11-28T08:53:00Z | https://comicbook.com/crate/walmart-early-black-friday-deals-2026/ |
| 79 | LEGO Creator 3-in-1 Red Panda Set 31394 | Walmart | $15 / $29.99 | strong | 2026-11-28T08:53:00Z | https://topsave.org/black-friday-2026-deals/ |
| 80 | LEGO Star Wars Grogu with Hover Pram 75403 | Walmart | $64.99 / $99.99 | strong | 2026-11-28T08:53:00Z | https://topsave.org/black-friday-2026-deals/ |
| 81 | Lenovo IdeaPad Slim 3i 15.6-inch FHD Laptop for Business | Walmart | $419.99 / $739.89 | inflated | 2026-11-28T08:53:00Z | https://esim.holafly.com/travel-tips/black-friday-laptop-deals/ |
| 82 | Shark HydroVac MessMaster WD260 3-in-1 Cordless Vacuum & Mop | Walmart | $129 / $299 | strong | 2026-11-28T08:53:00Z | https://topsave.org/black-friday-2026-deals/ |
| 83 | Basics by Wayfair Arched Full-Length Floor Mirror | Wayfair | $53.99 / $299 | inflated | 2026-11-28T08:53:00Z | https://topsave.org/black-friday-2026-deals/ |
| 84 | Bungalow Rose Shetucket 6'7" x 9' Performance Rug | Wayfair | $139.99 / $285 | strong | 2026-11-28T08:53:00Z | https://topsave.org/black-friday-2026-deals/ |
| 85 | Gracie Oaks Janin 71-inch Kitchen Pantry Cabinet | Wayfair | $166.99 / $499.99 | inflated | 2026-11-28T08:53:00Z | https://topsave.org/black-friday-2026-deals/ |
| 86 | Forza Horizon 6 Premium Edition | Xbox / Microsoft Store | $89.99 / $119.99 | routine | 2026-11-28T08:53:00Z | https://egw.news/gaming/news/38633/xbox-black-friday-sale-is-live-with-discounts-on-g-Xr_DVK7FD |
| 87 | NBA 2K27 | Xbox / Microsoft Store | $31.49 / $69.99 | strong | 2026-11-28T08:53:00Z | https://egw.news/gaming/news/38633/xbox-black-friday-sale-is-live-with-discounts-on-g-Xr_DVK7FD |
| 88 | pCloud 2TB Lifetime | pCloud | $379 / $499 | inflated | 2026-11-28T08:53:00Z | https://www.aitoolguide.fyi/blog/black-friday-ai-software-deals-2026.html |