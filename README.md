# DecTravel26-Guide · FamilyEuropeCard 2026

A Muslim-friendly, multigenerational winter travel companion for a family trip through Germany, the Netherlands, Belgium and Austria in **December 2026**.

**Live:** https://dectravel26-guide.listedin.org

## What's new in v1.0.1 · Collector Cards 🃏

- A new **Cards** tab with 35 collectible place cards in 6 decks: **Cologne**, **Utrecht & around** (De Haar Castle, Gouda), **Den Haag & around** (Scheveningen, Madurodam, Delft, Leiden), **Brussels**, **Amsterdam** (Zaanse Schans) and **Groningen** (Bourtange).
- Each card has an animated winter-night illustration (pure SVG), what the place is, a "Did you know?" fact, why to visit, Wow/Kids/Cosy stats, and a **taste card** with a local dish and a Muslim-friendly note (🟢 usually fine · 🟡 ask first).
- Rarity foils: **Legendary** shiny gold ★★★, **Rare** shiny silver ★★, **Classic** ice blue ★. Gold and silver cards have a holographic sheen that follows your finger or mouse.
- Tap a card to flip it, and tap **Collect** once you have visited. Album progress is stored on the phone only.
- Data: `public/data/collector.js` · art: `public/collector-art.js`.

## What's in v1.0

- **Today:** greeting, current city, **Snow Check** (live weather for Amsterdam, Vienna, Cologne and Brussels), next-prayer strip with countdown, Practical shortcuts and swipeable theme tiles.
- **Explore:** 4 fully researched cities, each with a 10-section **City guide** (Part A) and 24 **cards** (Part B) across 11 clusters.
- **Prayer:** calculated daily times (MWL angles; Syafi’i or Hanafi Asar), qibla bearing, places to pray, airport prayer rooms and a six-step **jamak and qasar** guide with niat in Arabic, transliteration and English.
- **Practical:** emergency numbers, airports (FRA, AMS, VIE), transport, ride-hailing, laundry, cross-border rail and useful contacts.
- **Saved:** star any card to keep it on the phone (stored on the device only).

No accounts, no tracking. Weather comes from [Open-Meteo](https://open-meteo.com) (free, no key).

## Part C — App content handoff

**Destinations.** Live: Amsterdam, Cologne, Brussels, Vienna. Planned: Utrecht, The Hague, Rotterdam, Eindhoven, Maastricht, Groningen, Frankfurt, Munich, Ghent, Bruges, Hallstatt.

**Cluster taxonomy (11).** Story of the Place · See and Do · Eat Like a Local · Cafe and Rest · Hidden Corners · December Diary · Photo Moment · Winter Sense · Local Voice · Getting Around · Prayer and Pause. Minimum per city: 2/4/3/2/2/2/2/2/1/2/2 = 24 cards.

**Card schema** (`public/data/<city>.js`, one array per card):

| # | Field | Rule |
|---|---|---|
| 0 | cluster | one of the 11 cluster ids |
| 1 | title | ≤ 8 words |
| 2 | body | 40–70 words, one concrete detail |
| 3 | tip | one actionable sentence |
| 4 | good | cost, closure, access, dietary or timing note |
| 5 | visual | icon or image direction (white-and-blue winter style) |
| 6 | location | city, neighbourhood or exact place |
| 7–8 | source label + URL | source for factual claims |
| 9 | confidence | Confirmed / Expected / Seasonal / Unconfirmed |

**Snow Check cities.** Amsterdam, Vienna, Cologne, Brussels. Tiles show temperature, feels-like, icon, condition line, observation time and a colour cue (icy, very cold, wet, cold, mild).

**Prayer module.** Daily times per city calculated on-device (Muslim World League: Fajr 18°, Isha 17°; Asar Syafi’i or Hanafi); qibla bearing; two Prayer and Pause cards per city; airport prayer rooms; jamak and qasar sequence (What it is · When travellers use it · Niat for Zuhur and Asar · Niat for Maghrib and Isyak · Before you pray · Ask a scholar).

### Content gaps to verify before launch

- **Not yet researched:** 12 cities, Utrecht laundry, and Austria’s Hallstatt.
- **Unconfirmed cards:** Winkel 43 (Amsterdam), Café Reichard (Cologne), Maison Dandoy (Brussels), Patatak frying oil (sources conflict), Café Central and Demel (Vienna). Opening hours not checked.
- **Expected, not confirmed for 2026:** Markt der Engel dates (Cologne), Winter Wonders ice rink and Grand-Place light show schedule, Vienna school-holiday free travel dates, Schönbrunn Christmas market.
- **Fares:** Frankfurt RMV single (€6.90) and Brussels STIB (€2.40, daily cap) come from secondary 2026 sources: confirm on rmv.de and stib-mivb.be.
- **Mosques:** women’s spaces, wudu facilities and jemaah times should be confirmed with each mosque. Prayer times are calculated and may differ by a few minutes from local timetables.
- **Jamak and qasar:** follows the cited Syafi’i guidance; have a qualified scholar review the wording before sharing widely.

## Deploy

Pushes to `main` deploy to the Cloudflare Worker `dectravel26-guide` through `.github/workflows/deploy.yml`, using the `CLOUDFLARE_API_TOKEN` repository secret. Custom domain: `dectravel26-guide.listedin.org`.

Local preview: `npx wrangler dev` or any static server pointed at `public/`.

---
Content researched December 2026. Always check official sources before travelling. Not a fatwa or official travel advice.
