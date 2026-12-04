const CT = ['Cologne Tourism (official)', 'https://www.cologne-tourism.com'];
const KD = ['koeln.de – Weihnachtsmärkte 2026', 'https://www.koeln.de/weihnachten/weihnachtsmaerkte-koeln'];
const HEINZ = ['koeln.de – Heinzels Wintermärchen 2026', 'https://www.koeln.de/weihnachten/weihnachtsmaerkte-koeln/weihnachtsmarkt-altstadt/'];
const DOM = ['UNESCO – Cologne Cathedral', 'https://whc.unesco.org/en/list/292'];
const MOSQ = ['koeln.de – Zentralmoschee', 'https://www.koeln.de/tourismus/sehenswertes/koelner-moschee/'];
const VRS = ['VRS – Rhineland tariff 2026', 'https://www.vrs.de/en/tickets/our-selection-of-tickets/the-new-rhineland-fare'];

export default {
  id: 'cologne', name: 'Cologne', country: 'Germany', flag: '🇩🇪', lat: 50.9413, lng: 6.9583, tz: 'Europe/Berlin',
  tagline: 'Twin spires, Rhine lights and the most Christmas markets per square kilometre',
  guide: {
    snapshot: 'Cologne in December is Germany’s Christmas-market capital: the twin-spired cathedral rises over Roncalliplatz, and within a 20-minute walk there are several large markets, an ice rink in the old town and a market on the Rhine harbour. It is friendlier and louder than elegant Vienna, more traditional than Amsterdam, and it has a large Turkish community with excellent halal food on Keupstraße and Weidengasse.',
    timeline: [
      ['AD 50', 'The Romans found Colonia Claudia Ara Agrippinensium; the name “Köln” comes from “colonia”.'],
      ['1164', 'The relics of the Three Kings are brought from Milan; pilgrims make Cologne one of Europe’s great cities.'],
      ['1248', 'Work starts on the Gothic cathedral; it stops in the 1470s with one tower stump and a crane on top for 400 years.'],
      ['1880', 'The cathedral is finally finished; for a few years it is the tallest building in the world.'],
      ['1942–1945', 'Bombing destroys most of the old town; the cathedral survives, damaged.'],
      ['1996', 'The cathedral becomes a UNESCO World Heritage Site.'],
      ['1960s–today', 'Turkish guest workers settle in Mülheim and Ehrenfeld; the DITIB Central Mosque opens in 2018.']
    ],
    legend: 'Long ago, the Heinzelmännchen, tiny house elves, did all of Cologne’s work at night: bakers woke to baked bread and tailors to finished coats. A curious tailor’s wife scattered peas on the stairs to catch them; the elves slipped, tumbled and vanished forever. Since then, the people of Cologne must do their own work. The Altstadt Christmas market, “Heinzels Wintermärchen”, tells this story at every turn, and a fountain near the cathedral shows the scene.',
    etiquette: [
      'Say “Guten Tag” when entering a small shop and “Tschüss” when leaving.',
      'Germans queue in order and expect you to have your payment ready.',
      'The cathedral is a working church: keep voices low, and there is no entry during services.',
      'Christmas-market mugs carry a deposit (Pfand, often €3–5): return them to any stall of the same market.',
      'Tipping: round up or add about 5–10% at table service; say the total you want to pay as you hand over money.'
    ],
    phrases: [
      ['Hello', 'Guten Tag', 'GOO-ten tahk'], ['Thank you', 'Danke', 'DAHN-kuh'], ['Please', 'Bitte', 'BIT-tuh'],
      ['No pork, please', 'Ohne Schweinefleisch, bitte', 'OH-nuh SHVY-nuh-flysh, BIT-tuh'],
      ['No alcohol, please', 'Ohne Alkohol, bitte', 'OH-nuh AL-ko-hol, BIT-tuh'],
      ['Is there gelatine in it?', 'Ist da Gelatine drin?', 'ist dah zhe-la-TEE-nuh drin'],
      ['Is this suitable for children?', 'Ist das für Kinder geeignet?', 'ist das fyoor KIN-der guh-EYE-gnet'],
      ['Where is the nearest prayer room?', 'Wo ist der nächste Gebetsraum?', 'voh ist dair NEX-tuh guh-BAITS-rowm'],
      ['Where is the nearest toilet?', 'Wo ist die nächste Toilette?', 'voh ist dee NEX-tuh toy-LET-tuh'],
      ['Can we pay by card?', 'Können wir mit Karte zahlen?', 'KUR-nen veer mit KAR-tuh TSAH-len'],
      ['A children’s punch, please', 'Einen Kinderpunsch, bitte', 'EYE-nen KIN-der-poonsh, BIT-tuh'],
      ['Cologne’s cheer', 'Alaaf!', 'ah-LAHF (the carnival cheer; locals love hearing it)']
    ],
    mustSee: [
      ['Cologne Cathedral (Kölner Dom)', 'Huge Gothic interior, the golden Shrine of the Three Kings; free entry outside services. Tower climb of 533 steps is not for prams or older walkers.', '45–90 minutes'],
      ['Chocolate Museum (Schokoladenmuseum)', 'Chocolate-making machines and a 3-metre chocolate fountain on the Rhine; very family-friendly and indoors.', '1.5–2 hours'],
      ['Roman-Germanic remains', 'Roman mosaics and city history; parts of the Römisch-Germanisches Museum collection are shown at temporary venues during renovation: check before going.', '1 hour'],
      ['Cologne Zoo & Aquarium', 'Elephant park and an indoor aquarium/terrarium for cold hours; tram 18 to Zoo/Flora.', '3 hours'],
      ['Rhine promenade & Hohenzollern Bridge', 'A flat riverside walk from the Chocolate Museum to the bridge with its love-locks.', '45 minutes']
    ],
    hidden: [
      ['Eigelstein & Weidengasse', 'An old city gate and a street of Turkish bakeries and grills, 10 minutes north of the cathedral; flat pavements.'],
      ['Rheinauhafen harbour', 'Modern “crane houses” on an old harbour with a seasonal market; wide, pram-friendly paths.'],
      ['Groß St. Martin & Fischmarkt', 'A Romanesque church tower over pastel houses by the river; reached through narrow old-town lanes (cobbles).'],
      ['Indoor backup: Odysseum or the Chocolate Museum', 'Odysseum in Kalk is an interactive adventure museum for kids (tram 1/9 to Kalk Post); verify hours before going.']
    ],
    events: [
      ['Christmas Market at Cologne Cathedral', '16 November – 23 December 2026 on Roncalliplatz, under the cathedral.', 'Confirmed', KD],
      ['Heinzels Wintermärchen (Altstadt)', 'Alter Markt 23 November – 23 December 2026; Heumarkt (with ice rink) 23 November 2026 – 4 January 2027. Heumarkt closed 24–25 December.', 'Confirmed', HEINZ],
      ['Hafen-Weihnachtsmarkt (Rheinauhafen)', '13 November 2026 – 3 January 2027 by the Chocolate Museum.', 'Confirmed', KD],
      ['Markt der Engel (Neumarkt)', 'The “angels’ market” with white lights; expected to run from mid-November to 23 December.', 'Expected', KD]
    ],
    foods: [
      ['Reibekuchen', 'Crispy potato pancakes from market stalls, eaten with apple sauce. Ask which oil is used; most use vegetable oil.'],
      ['Kinderpunsch', 'Alcohol-free hot fruit punch for children (and adults!): the market alternative to Glühwein.'],
      ['Gebrannte Mandeln', 'Warm caramelised almonds in a paper cone; the smell of every German market.'],
      ['Halve Hahn', 'A Cologne joke: it means “half a chicken” but is a rye roll with Gouda and mustard. Naturally pork-free.'],
      ['Döner & pide on Keupstraße', 'Cologne’s Turkish quarter in Mülheim serves halal grills, lahmacun and baklava.']
    ],
    eat: [
      ['Budget: Weidengasse grills', 'Turkish grills and bakeries 10 minutes from the cathedral; Öz Harran Doy Doy is known for serving round the clock.', ['koeln.de – Öz Harran Doy Doy', 'https://www.koeln.de/leben/ll/imbisse-und-fast-food-in-koeln/oez-harran-doy-doy/']],
      ['Family feast: Keupstraße, Mülheim', 'Büyük Harran Doy Doy, Mevlana and others on “Little Istanbul” street; tram 4 to Keupstraße.', ['Cologne Tourism – Büyük Harran Doy Doy', 'https://www.cologne-tourism.com/food-drink/gastronomy/bueyuek-harran-doy-doy']],
      ['Market snacks', 'Reibekuchen, almonds, waffles and Kinderpunsch at all big markets.', KD]
    ],
    cafes: [
      ['Café Reichard', 'Grand old café facing the cathedral with cakes and hot chocolate; book a window table in December.'],
      ['Chocolate Museum café', 'Hot chocolate on the Rhine terrace (covered windows) after the museum.']
    ],
    photo: [
      ['Hohenzollern Bridge & cathedral from Deutz', 'Cross to the Rheinboulevard steps in Deutz for the classic skyline at blue hour (about 16:30).'],
      ['Roncalliplatz market under the spires', 'Stand at the south-west corner for stalls, lights and both towers in one frame.'],
      ['KölnTriangle viewing platform', 'A rooftop deck in Deutz with the whole skyline; check winter opening times.'],
      ['Groß St. Martin from the Fischmarkt', 'Pastel houses and a Romanesque tower; best in soft morning light.'],
      ['Covered option: cathedral interior', 'Stained-glass windows glow on grey days; no flash and no tripod.']
    ],
    winter: 'Expect about 1–6°C with grey skies and drizzle; snow is possible but not common. Sunrise is about 08:30, sunset about 16:25. Market crowds peak on Friday and Saturday evenings: keep children close and agree a meeting point (for example the cathedral’s main portal). Cobbles in the Altstadt get slippery. Most markets close on 24–25 December.',
    bestTime: 'Visit the cathedral at opening on a weekday. Do markets on Monday–Thursday from 11:00–15:00 for space, or at dusk (16:30) for the lights before the after-work rush around 18:00. Avoid Saturday evenings with prams.'
  },
  around: {
    basics: 'KVB runs trams (Stadtbahn), U-Bahn sections and buses. From June 2026 Cologne uses the new Rhineland tariff: buy tickets in the KVB app or eezy.nrw (pay by distance). Paper tickets come from machines on platforms and in trams. The Deutschlandticket (€63/month subscription) covers all local transport in Germany.',
    apps: 'KVB, eezy.nrw, DB Navigator',
    access: 'Most central Stadtbahn stops have lifts; some older low stops have steps: check the KVB app for accessibility.'
  },
  cards: [
    ['story', 'The cathedral that took 632 years', 'Work began on Cologne Cathedral in 1248 to house the relics of the Three Kings. Building stopped in the 1470s and, for almost 400 years, a wooden crane stood on the unfinished south tower: the city’s symbol. It was completed in 1880 and is now a UNESCO World Heritage Site.', 'Find the old crane in the paintings sold near the cathedral shop: kids love spotting it.', 'Free entry outside services; tower climb 533 steps (not for prams).', 'Twin spires with a tiny crane', 'Roncalliplatz, Altstadt', ...DOM, 'Confirmed'],
    ['story', 'The elves who did the work', 'Cologne legend says the Heinzelmännchen, tiny house elves, secretly did everyone’s work at night until a nosy tailor’s wife scattered peas on the stairs to see them. They slipped, fled and never came back. The Altstadt market “Heinzels Wintermärchen” is themed on them, with elf houses and stories.', 'Look for the elves on the market rooftops and count them with the children.', 'Market entry is free.', 'Little elf with a lantern', 'Alter Markt & Heumarkt', ...HEINZ, 'Confirmed'],
    ['see', 'Inside Cologne Cathedral', 'Walk the nave to the golden Shrine of the Three Kings behind the high altar, the largest reliquary in the Western world. Grey December light makes the stained glass glow. Entry is free outside services. The building is 157 metres tall, and one window is a modern pixel design by artist Gerhard Richter from 2007.', 'Go at opening on a weekday; avoid service times shown at the door.', 'Step-free main entrance; tower climb not suitable for prams or older walkers.', 'Gothic arch and coloured glass', 'Domkloster, Altstadt', ...DOM, 'Expected'],
    ['see', 'Chocolate Museum on the Rhine', 'A glass ship-shaped museum where you watch chocolate being made from bean to bar, and a 3-metre fountain where staff dip wafers for each visitor. It is indoors, on one route, and buggy-friendly. A small tropical greenhouse with real cocoa trees is warm and humid on a cold day.', 'Book a morning slot online; afternoons in December are crowded.', 'Some fillings in the shop contain alcohol or gelatine: read labels.', 'Chocolate drip and ship outline', 'Rheinauhafen 1a', 'Schokoladenmuseum Köln', 'https://www.schokoladenmuseum.de/en/', 'Expected'],
    ['see', 'Heumarkt ice rink', 'At Heinzels Wintermärchen on Heumarkt there is a large ice landscape with skating paths, curling lanes, a small Ferris wheel and a historic carousel for children. The Heumarkt part runs until 4 January 2027. Little ones who would rather not skate can ride the carousel and the small wheel instead.', 'Skate on a weekday afternoon; rent skates on site.', 'Heumarkt closed 24–25 December.', 'Skates and snowflakes', 'Heumarkt, Altstadt', ...HEINZ, 'Confirmed'],
    ['see', 'Rhine walk to Hohenzollern Bridge', 'A flat 25-minute walk along the Rhine from the Chocolate Museum to the Hohenzollern railway bridge, covered in thousands of love-locks. Cross the bridge on the footpath for the best cathedral view. Hundreds of trains cross the bridge every day, so children will spot plenty of ICEs rumbling past.', 'Do it before 15:30 for daylight, or at 16:30 for the blue hour.', 'Wide paths; pram-friendly; cold wind on the bridge.', 'Arched bridge and padlocks', 'Rheinufer to Hohenzollernbrücke', ...CT, 'Expected'],
    ['eat', 'Kinderpunsch, not Glühwein', 'Every Cologne market sells Kinderpunsch: hot, spiced fruit punch with no alcohol. It comes in a souvenir mug with a deposit (Pfand). Keep the mug or return it for cash back. Children love collecting the mugs, which change design every year and differ from market to market.', 'Ask: “Einen Kinderpunsch, bitte – ohne Alkohol?” to be sure.', 'Mug deposit often €3–5.', 'Steaming mug with a star', 'All Christmas markets', ...KD, 'Seasonal'],
    ['eat', 'Reibekuchen with apple sauce', 'Cologne’s favourite market snack is Reibekuchen: grated potato pancakes fried crisp and served with apple sauce. They are naturally pork-free. Most stalls fry in vegetable oil, but it is fine to ask. A long queue is a good sign: locals know which stalls fry them fresh.', 'Ask: “Mit Pflanzenöl frittiert?” (fried in vegetable oil?).', 'About €5–7 for three.', 'Golden potato pancakes', 'Christmas markets', ...KD, 'Seasonal'],
    ['eat', 'Keupstraße: Little Istanbul', 'In Mülheim, Keupstraße is lined with Turkish grills, bakeries and sweet shops. Büyük Harran Doy Doy and Mevlana serve big halal family plates, fresh bread and künefe. Tram line 4 stops at Keupstraße. Sweet shops sell baklava and Turkish delight to take back to the hotel.', 'Order lahmacun and ayran for kids; share a mixed grill for adults.', 'Budget to mid-price; tram 4 to Keupstraße.', 'Grill skewers and a crescent', 'Keupstraße, Mülheim', 'Cologne Tourism – Büyük Harran Doy Doy', 'https://www.cologne-tourism.com/food-drink/gastronomy/bueyuek-harran-doy-doy', 'Expected'],
    ['cafe', 'Café Reichard by the Dom', 'A grand, old-fashioned café facing the cathedral, with cakes, apple strudel and hot chocolate. In December the window tables have the best view of the spires. Its terrace faces the cathedral’s west front, and inside stays warm and quiet even when the square is packed.', 'Book ahead for weekend afternoons; ask which cakes contain alcohol.', 'Mid-to-high price; check holiday hours.', 'Cake slice and spire', 'Unter Fettenhennen 11, Altstadt', ...CT, 'Unconfirmed'],
    ['cafe', 'Hot chocolate at the Chocolate Museum', 'After the tour, the museum café looks over the Rhine through big windows: a warm, dry pause with good toilets and space for prams. The museum shop sells its own chocolate, and the riverside path outside leads straight to the harbour market.', 'Combine with the Hafen-Weihnachtsmarkt right outside.', 'Café open with museum hours.', 'Cup with a chocolate swirl', 'Rheinauhafen 1a', 'Schokoladenmuseum Köln', 'https://www.schokoladenmuseum.de/en/', 'Expected'],
    ['hidden', 'Weidengasse food street', 'Ten minutes north of the cathedral, past the medieval Eigelstein gate, Weidengasse is a street of Turkish bakeries, grills and grocers: the left-bank twin of Keupstraße. Öz Harran Doy Doy is known for serving round the clock. Prices are low and portions generous.', 'Buy simit and börek here for a cheap market-day breakfast.', 'Flat pavements; 10 minutes’ walk from Hbf.', 'Old city gate and bread rings', 'Eigelstein / Weidengasse', 'koeln.de – Öz Harran Doy Doy', 'https://www.koeln.de/leben/ll/imbisse-und-fast-food-in-koeln/oez-harran-doy-doy/', 'Expected'],
    ['hidden', 'Rheinauhafen harbour market', 'A quieter Christmas market sits on the old harbour beside the Chocolate Museum, under modern “crane houses” that hang over the water. It runs from 13 November 2026 to 3 January 2027, longer than most. It is calmer than the cathedral market.', 'Visit after New Year if you want a market when others have closed.', 'Wide, flat paths; good for prams and wheelchairs.', 'Harbour cranes with fairy lights', 'Rheinauhafen', ...KD, 'Confirmed'],
    ['december', 'Market at the cathedral', 'Cologne’s most famous market fills Roncalliplatz from 16 November to 23 December 2026, with a giant tree and a canopy of lights under the twin spires. It is the busiest market in the city. Rows of wooden stalls sell crafts, toys and warm snacks, and the stage often has live music.', 'Go 11:00–15:00 on a weekday with prams; evenings are shoulder to shoulder.', 'Closed from 24 December.', 'Star canopy above stalls', 'Roncalliplatz', ...KD, 'Confirmed'],
    ['december', 'Heumarkt open into January', 'Heinzels Wintermärchen on Alter Markt runs 23 November – 23 December 2026, but the Heumarkt part with the ice rink stays open until 4 January 2027, so it is your best bet between Christmas and New Year. Skates can be hired on site.', 'Plan your skating day for 27–30 December.', 'Heumarkt closed 24–25 December.', 'Calendar with a skate', 'Heumarkt', ...HEINZ, 'Confirmed'],
    ['photo', 'Skyline from Deutz at blue hour', 'Cross the Hohenzollern Bridge to the Rheinboulevard steps in Deutz. At about 16:30 the cathedral, bridge and old town glow over the dark Rhine: the classic Cologne photo. On clear evenings the lights reflect in the river, and passing trains add moving streaks of light.', 'Rest the phone on the steps for a steady night shot; no flash.', 'Free; wind is strong, so bring gloves.', 'Spires and bridge reflected in water', 'Rheinboulevard, Deutz', ...CT, 'Expected'],
    ['photo', 'Under the spires at Roncalliplatz', 'From the south-west corner of Roncalliplatz you can fit market stalls, the star canopy and both cathedral towers into one vertical frame. When you look up from the stalls, the cathedral’s west front fills the whole sky: a frame children remember.', 'Switch to the 0.5× lens and step back to the museum wall.', 'Very crowded after 17:00.', 'Vertical spire frame', 'Roncalliplatz', ...KD, 'Seasonal'],
    ['winter', 'Grey, damp and early dark', 'Cologne’s December is usually 1–6°C, grey and damp, with occasional frost. The sun sets around 16:25. Old-town cobbles and the cathedral square get slick: wear grippy, waterproof shoes. Shops and museums are well heated, so wear layers you can take off indoors.', 'Plan indoor museums for the afternoon drizzle, markets for dusk.', 'Snow is possible but not reliable.', 'Cloud with drizzle dots', 'Citywide', ...CT, 'Seasonal'],
    ['winter', 'Gelatine and alcohol in sweets', 'Many German sweets (gummy bears, marshmallow, some cakes) contain pork gelatine, and pralines or Christmas cakes may contain rum. Look for “halal”, “vegetarisch” or “ohne Gelatine” labels. Chocolate marshmallow treats (Schokoküsse) and fruit gums are the usual suspects, so check before buying for children.', 'Ask: “Ist da Gelatine drin?” (Is there gelatine in it?).', 'Halal gummy sweets are sold in Turkish shops on Weidengasse.', 'Gummy bear with a question mark', 'Shops and markets', ...CT, 'Expected'],
    ['voice', 'Two words that open doors', 'Start every shop visit with “Guten Tag” (GOO-ten tahk) and end with “Tschüss” (chooss). Order with “Ohne Schweinefleisch, bitte” (no pork, please) and “Ohne Alkohol, bitte” (no alcohol, please). Shout “Alaaf!” and any Cologne local will smile: it is the city’s carnival cheer.', 'Save the phrases as a phone note to show at market stalls.', 'English is widely spoken.', 'Speech bubble with “Alaaf!”', 'Citywide', ...CT, 'Expected'],
    ['around', 'From Frankfurt Airport by ICE', 'Direct ICE trains leave Frankfurt Airport’s long-distance station (Fernbahnhof) for Köln Hbf in about 52–60 minutes, several times an hour. Köln Hbf is right beside the cathedral. Trains have luggage racks at the carriage ends, family areas on many services and a bistro car.', 'Book seats in DB Navigator; children under 6 travel free, and 6–14 free with a parent if named on the ticket.', 'Köln Hbf closes to long-distance trains 8–19 January 2027 (after your trip).', 'High-speed train and spires', 'Frankfurt Airport → Köln Hbf', 'Omio – FRA to Köln Hbf timetable', 'https://www.omio.co.uk/trains/frankfurt-am-main-airport/cologne-hbf-1whdj', 'Confirmed'],
    ['around', 'Trams and the new Rhineland tariff', 'KVB trams and buses use the new Rhineland tariff from June 2026: buy in the KVB or eezy.nrw app (you pay by distance) or at machines. If you already hold a Deutschlandticket (€63/month), it covers all KVB lines. Keep your ticket or app open until you leave the station.', 'Use eezy.nrw for short hops: check in and out in the app.', 'Tram 4 to Keupstraße; trams 3/4 toward Ehrenfeld for the Central Mosque.', 'Tram outline with a phone', 'All KVB lines', ...VRS, 'Confirmed'],
    ['prayer', 'DITIB Central Mosque, Ehrenfeld', 'Germany’s largest mosque, designed by Paul Böhm with a concrete-and-glass dome. It is about 2.5 km from the cathedral, in Ehrenfeld, with trams 3 and 4 nearby. Public guided tours run on Wednesday and Friday–Sunday at 15:15. Remove shoes at the prayer hall.', 'Combine Zuhur or Asar here with lunch on Venloer Straße.', 'About 15 minutes by tram from the Dom; women’s gallery; free entry.', 'Glass-and-concrete dome', 'Venloer Str. 160, Ehrenfeld', ...MOSQ, 'Confirmed'],
    ['prayer', 'Pray before the market dusk', 'In mid-December, Asar in Cologne falls around 14:10 and Maghrib around 16:25 (calculated). There is no prayer room near the cathedral markets, so many families pray Zuhur and Asar at the hotel or the Central Mosque, then enjoy the lights at dusk.', 'Open the Prayer tab: the qibla from Cologne is about 127° (south-east).', 'Times are calculated: check the mosque timetable for jemaah times.', 'Clock with a crescent and lights', 'Central Cologne', ...MOSQ, 'Expected']
  ]
};
