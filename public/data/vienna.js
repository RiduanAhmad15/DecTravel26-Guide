const WI = ['Vienna Tourist Board (official)', 'https://www.wien.info/en'];
const XMAS = ['wien.info – Christmas markets 2026', 'https://www.wien.info/de/jetzt-aktuell/weihnachten/weihnachtsmaerkte-342664'];
const AUT = ['Austria.info – Advent markets 2026', 'https://www.austria.info/en/inspiration/christmas-markets'];
const UNESCO = ['UNESCO – Historic Centre of Vienna', 'https://whc.unesco.org/en/list/1033'];
const WL = ['Wiener Linien – fares from 1 Jan 2026', 'https://www.wienerlinien.at/web/wl-en/news/new-fare-structure-from-1-january-2026'];
const AIR = ['wien.info – airport travel from Sept 2026', 'https://www.wien.info/en/travel-info/arrival-departure/airport-to-center/important-information-for-airport-travellers-from-september-2026-1118558'];
const IZW = ['wien.info – Islamic Centre Vienna', 'https://www.wien.info/en/islamic-center-133010'];

export default {
  id: 'vienna', name: 'Vienna', country: 'Austria', flag: '🇦🇹', lat: 48.2082, lng: 16.3738, tz: 'Europe/Vienna',
  tagline: 'Imperial palaces, coffee houses and the grandest Christmas markets',
  guide: {
    snapshot: 'Vienna is the elegant one: imperial palaces, wide boulevards and coffee houses where nobody rushes you. In December the City Hall square becomes a fairy-tale market with an ice trail through the park, and smaller markets fill palace courtyards. It is colder and drier than the other three cities, with the earliest sunset (around 16:00). Transport is excellent, and children ride free during Vienna’s school holidays.',
    timeline: [
      ['c. 15 BC', 'The Roman camp Vindobona guards the Danube frontier.'],
      ['1278', 'The Habsburgs take Vienna; they rule from here for more than 600 years.'],
      ['1683', 'The second Ottoman siege of Vienna ends at the Battle of Kahlenberg.'],
      ['1857', 'Emperor Franz Joseph orders the old walls torn down; the grand Ringstrasse replaces them.'],
      ['1918', 'The empire ends; Vienna becomes capital of the Republic of Austria.'],
      ['2001', 'The historic centre becomes a UNESCO World Heritage Site.'],
      ['Today', 'One of the world’s most liveable cities; around one in seven Viennese is Muslim.']
    ],
    legend: 'After the Ottoman army left Vienna in 1683, the story goes, sacks of strange beans were found in the abandoned camp. A spy named Kolschitzky, who knew Ottoman ways, recognised them as coffee and opened Vienna’s first coffee house. Historians say the real first coffee-house licence went to an Armenian merchant, Johannes Diodato, in 1685, but the legend is loved. Either way, coffee arrived from the Muslim world and became Vienna’s soul: the coffee house is now part of Austria’s intangible cultural heritage.',
    etiquette: [
      'Greet with “Grüß Gott” (formal) or “Servus” (friendly); say “Auf Wiederschauen” when leaving.',
      'In coffee houses you may sit for hours with one drink; wave to the waiter (“Herr Ober”) to order and pay.',
      'Viennese value quiet on trams and in museums: use inside voices.',
      'St. Stephen’s Cathedral is a working church: no visits to the main nave during services.',
      'Tipping: round up or add about 5–10% when paying, saying the total aloud.'
    ],
    phrases: [
      ['Hello (formal / friendly)', 'Grüß Gott / Servus', 'grooss GOT / SAIR-voos'], ['Thank you', 'Danke schön', 'DAHN-kuh shurn'], ['Please', 'Bitte', 'BIT-tuh'],
      ['No pork, please', 'Ohne Schweinefleisch, bitte', 'OH-nuh SHVY-nuh-flysh, BIT-tuh'],
      ['No alcohol, please', 'Ohne Alkohol, bitte', 'OH-nuh AL-ko-hol, BIT-tuh'],
      ['Without rum, please', 'Ohne Rum, bitte', 'OH-nuh ROOM, BIT-tuh'],
      ['Is this suitable for children?', 'Ist das für Kinder geeignet?', 'ist das fyoor KIN-der guh-EYE-gnet'],
      ['Where is the nearest prayer room?', 'Wo ist der nächste Gebetsraum?', 'voh ist dair NEX-tuh guh-BAITS-rowm'],
      ['Where is the nearest toilet?', 'Wo ist die nächste Toilette?', 'voh ist dee NEX-tuh toy-LET-tuh'],
      ['Can we pay by card?', 'Können wir mit Karte zahlen?', 'KUR-nen veer mit KAR-tuh TSAH-len'],
      ['The bill, please', 'Zahlen, bitte', 'TSAH-len, BIT-tuh'], ['A hot chocolate', 'Eine heiße Schokolade', 'EYE-nuh HY-suh sho-ko-LAH-duh']
    ],
    mustSee: [
      ['Schönbrunn Palace & Zoo', 'Habsburg summer palace and the world’s oldest zoo (1752); Christmas market in the courtyard. U4 to Schönbrunn/Hietzing.', '3–4 hours'],
      ['St. Stephen’s Cathedral', 'Gothic heart of the city with a patterned tile roof; lift to the Pummerin bell.', '45 minutes'],
      ['Natural History Museum', 'Dinosaurs, meteorites and the Venus of Willendorf in a palace; fully indoors.', '2 hours'],
      ['Haus der Musik', 'Interactive sound museum where kids can “conduct” the Vienna Philharmonic.', '1.5–2 hours'],
      ['Prater Giant Ferris Wheel', 'The 1897 Riesenrad with heated wooden cabins and city views; winter market below.', '1 hour']
    ],
    hidden: [
      ['Spittelberg lanes', 'Biedermeier streets behind the MuseumsQuartier with a small, crafty Christmas market; cobbles.'],
      ['Karmelitermarkt', 'A local food market in Leopoldstadt with bakeries and Middle Eastern stalls; flat and pram-friendly.'],
      ['Hundertwasserhaus', 'A wavy, colourful apartment block: free to view from outside; tram 1 to Hetzgasse.'],
      ['Indoor backup: Technical Museum', 'Trains, planes and hands-on science for children; U4 to Schönbrunn plus a short walk. Check holiday hours.']
    ],
    events: [
      ['Viennese Christmas Market, Rathausplatz', '13 November – 26 December 2026, daily 10:00–22:00 (24 December 10:00–18:30).', 'Confirmed', XMAS],
      ['Vienna Ice Dream (Eistraum)', '13 November 2026 – 6 January 2027, daily 10:00–22:00, beside the Rathausplatz market.', 'Confirmed', ['wien.info – Christmas markets', 'https://www.wien.info/de/einkaufen-essen-trinken/maerkte/weihnachtsmaerkte-365008']],
      ['Christmas Village, Maria-Theresien-Platz', '20 November – 26 December 2026, between the art and natural history museums.', 'Confirmed', AUT],
      ['Belvedere Palace Christmas market', '20 November – 31 December 2026 in front of the Upper Belvedere.', 'Confirmed', AUT],
      ['Altwiener Christkindlmarkt (Freyung) & Am Hof', 'Freyung 14 November – 23 December 2026 (10:00–21:00); Am Hof 13 November – 23 December 2026.', 'Confirmed', XMAS]
    ],
    foods: [
      ['Halal Wiener Schnitzel', 'Classic Viennese breaded cutlet; ask for chicken or veal at a halal restaurant (many standard places use pork).'],
      ['Kaiserschmarrn', 'Fluffy torn pancake with plum compote; sometimes made with rum-soaked raisins, so ask “ohne Rum”.'],
      ['Sachertorte', 'Chocolate cake with apricot jam and dark glaze, served with unsweetened whipped cream.'],
      ['Maroni & Bratkartoffeln', 'Roasted chestnuts and fried potato slices from street stands: warm hands, pork-free.'],
      ['Kinderpunsch', 'Alcohol-free punch at every market, in a deposit mug.']
    ],
    eat: [
      ['Halal Austrian: Das Göxl', 'Fully halal, no-alcohol Austrian cooking including schnitzel; Wallensteinstraße 48 (20th district).', ['Zabihah – Das Göxl', 'https://www.zabihah.com/restaurants/08dd3d85-2152-4d1f-8694-f94abc1eb8ed/das-gxl-wien-austria']],
      ['Station stop: Türkis Westbahn', 'Halal Turkish restaurant at Westbahnhof (Europaplatz 1), handy on travel days; note that alcohol is served.', ['Zabihah – Türkis Westbahn', 'https://www.zabihah.com/restaurants/cac90381-7767-11ef-95ae-6045bdeb9f57/trkis-westbahn-wien-austria']],
      ['Budget: Favoriten (10th district)', 'Vienna’s halal hub, with mains often €8–18; U1 to Reumannplatz.', ['HalalSpy – Austria guide', 'https://halalspy.com/halal-food-guide/europe/austria/']]
    ],
    cafes: [
      ['Café Central', 'Grand vaulted coffee house in Palais Ferstel (since 1876); queues at peak times.'],
      ['Demel', 'Former imperial confectioner on Kohlmarkt; watch cakes being made through the window.']
    ],
    photo: [
      ['Rathaus market at dusk', 'The neo-Gothic City Hall lit behind the market arch around 16:00.'],
      ['Schönbrunn from the Gloriette hill', 'A 15-minute uphill walk for the whole palace and city; best in morning light.'],
      ['St. Stephen’s roof from Stephansplatz', 'Look up at the zig-zag tile roof; climb the north tower by lift for the closer view.'],
      ['Riesenrad from below', 'The giant wheel framed with the winter market lights in the Prater.'],
      ['Covered option: Natural History Museum dome hall', 'Marble staircase and cupola, dry and dramatic.']
    ],
    winter: 'Vienna is the coldest of the four: about −2 to 4°C, often dry and clear, with icy mornings and occasional snow. Sunrise is about 07:40 and sunset about 16:00. Wear thermal layers, hats and gloves, and grippy soles for frosty pavements. Shops close on Sundays and 25–26 December; many markets end on 23 or 26 December.',
    bestTime: 'See palaces right at opening (Schönbrunn from about 08:30) and save museums for the cold afternoons. Markets are calmest on weekday afternoons from 14:00 to 16:00; the Rathausplatz is busiest on Friday and Saturday evenings.'
  },
  around: {
    basics: 'Wiener Linien runs U-Bahn, trams and buses. From 1 January 2026 a single ride is €3.20, the 24-hour ticket €10.20 (€9.70 as a digital ticket) and the 7-day ticket €28.90. Children under 15 ride free on Sundays, public holidays and during Vienna’s school holidays.',
    apps: 'WienMobil, ÖBB, Wiener Linien',
    access: 'All U-Bahn stations have lifts; most trams are low-floor “Flexity” or ULF models. Old-town cobbles can be bumpy.'
  },
  cards: [
    ['story', 'Coffee came from the siege', 'Legend says that after the Ottoman army left Vienna in 1683, sacks of coffee beans were found in its camp, and a spy called Kolschitzky opened the first coffee house. Historians credit an Armenian merchant, Johannes Diodato, with the first licence in 1685, but both stories agree: coffee came from the Muslim world and became Vienna’s soul.', 'Order a hot chocolate in a coffee house and tell the story while you wait.', 'Coffee houses welcome children; you can sit for hours.', 'Coffee cup with a crescent', 'Citywide coffee houses', ...WI, 'Expected'],
    ['story', 'An emperor knocks down the walls', 'Until 1857 Vienna was ringed by thick defensive walls. Emperor Franz Joseph ordered them torn down and replaced by the Ringstrasse, a boulevard lined with the Opera, Parliament, City Hall and museums. Tram 1 or 2 rides past most of it in about 25 minutes.', 'Ride tram 1 or 2 around the Ring as a warm “sightseeing tour” for the price of a ticket.', 'Low-floor trams; ticket €3.20 or day pass.', 'Ring road with palace icons', 'Ringstrasse', ...UNESCO, 'Expected'],
    ['see', 'Schönbrunn Palace and Zoo', 'The Habsburgs’ summer palace has 1,441 rooms; the Imperial Tour shows about 22 of them. Next door, Tiergarten Schönbrunn, founded in 1752, is the world’s oldest zoo, with warm indoor houses for pandas and the rainforest. Get off at Burgring for the museums and the Hofburg palace.', 'Do the palace at opening, then the zoo’s indoor houses in the coldest hours.', 'Timed palace tickets; U4 to Schönbrunn or Hietzing.', 'Yellow palace façade and a panda', 'Hietzing', 'Schönbrunn Palace', 'https://www.schoenbrunn.at/en/', 'Expected'],
    ['see', 'Dinosaurs at the Natural History Museum', 'Behind its palace façade the Naturhistorisches Museum holds moving dinosaur models, a giant meteorite hall and the 29,500-year-old Venus of Willendorf. It is all indoors on Maria-Theresien-Platz, with the Christmas Village right outside. In Advent the palace courtyard hosts a Christmas market with craft stalls and a children’s corner.', 'Pair it with the Christmas Village on the square afterwards.', 'Lifts available; check holiday hours.', 'Dinosaur and a meteorite', 'Maria-Theresien-Platz', 'Natural History Museum Vienna', 'https://www.nhm-wien.ac.at/en', 'Expected'],
    ['see', 'Conduct an orchestra at Haus der Musik', 'This interactive sound museum lets children compose with dice, play giant floor instruments and “conduct” the Vienna Philharmonic on screen: if they are too slow, the musicians complain! The building mirrors the art museum across the square, and its domed entrance hall is a sight in itself.', 'Book the virtual conductor station first; it is the favourite.', 'Indoor, lift access, near Stephansplatz.', 'Conductor’s baton and notes', 'Seilerstätte 30', 'Haus der Musik', 'https://www.hausdermusik.com/en/', 'Expected'],
    ['see', 'Ride the 1897 Giant Ferris Wheel', 'The Riesenrad in the Prater has turned since 1897. Its red wooden cabins are heated, and a ride gives a slow, calm view over Vienna, which suits grandparents and toddlers alike. Other rooms explore how we hear sound and tell the stories of composers such as Mozart and Strauss.', 'Ride just before sunset (about 15:30) for daylight and early lights.', 'Step-free boarding; U1/U2 to Praterstern.', 'Ferris wheel with red cabins', 'Prater', 'Wiener Riesenrad', 'https://www.wienerriesenrad.com/en/', 'Expected'],
    ['eat', 'Halal Schnitzel, the Viennese way', 'The Wiener Schnitzel is traditionally veal, but many cheaper places use pork. For peace of mind go to a fully halal kitchen: Das Göxl (Wallensteinstraße 48) serves Austrian classics halal with no alcohol. It also stars in the classic film The Third Man.', 'Ask: “Ist das Kalb oder Huhn? Halal?” (veal or chicken? halal?).', 'Mid-price; book for family groups.', 'Golden schnitzel with lemon', 'Wallensteinstraße 48, Brigittenau', 'Zabihah – Das Göxl', 'https://www.zabihah.com/restaurants/08dd3d85-2152-4d1f-8694-f94abc1eb8ed/das-gxl-wien-austria', 'Expected'],
    ['eat', 'Kaiserschmarrn, ask “ohne Rum”', 'Kaiserschmarrn is a fluffy torn pancake dusted with sugar and served with plum compote: a dessert that is really a meal. Some cooks soak the raisins in rum, so ask for “ohne Rum” or “ohne Rosinen” (without raisins). Ask for lemon on the side.', 'Share one between two children; portions are big.', 'About €10–15 in cafés and market huts.', 'Pancake pieces and a plum', 'Cafés and markets', ...WI, 'Expected'],
    ['eat', 'Chestnuts and potato slices', 'Street stands sell hot roasted chestnuts (Maroni) and Bratkartoffeln, fried potato slices, in paper bags. They warm your hands and are pork-free: a cheap snack between sights. It is said to be named after Emperor Franz Joseph, and many market huts cook it fresh in big iron pans.', 'Look for the stands at Stephansplatz and outside U-Bahn stations.', 'About €4–6 a bag.', 'Paper bag with chestnuts', 'Street stands, old town', ...WI, 'Seasonal'],
    ['cafe', 'Café Central under the vaults', 'In the Palais Ferstel since 1876, Café Central is Vienna’s most famous grand café, with marble pillars, a piano and a cake counter. Expect a queue at peak times. The stands appear in late autumn and stay through winter, adding a smoky smell to the old town.', 'Arrive at opening or after 16:00 to skip the line.', 'Ask which cakes contain alcohol.', 'Vaulted ceiling and a cake', 'Herrengasse 14', 'Café Central', 'https://cafecentral.wien/en/', 'Unconfirmed'],
    ['cafe', 'Demel, the imperial confectioner', 'Demel on Kohlmarkt supplied cakes to the Habsburg court. Through a glass window you can watch pastry chefs at work, and the window displays at Christmas are famous. Writers and thinkers once met here, and the cake counter by the entrance makes choosing easy for children, who can simply point.', 'Visit the window even if the café is full.', 'Mid-to-high price.', 'Cake box with a ribbon', 'Kohlmarkt 14', ...WI, 'Unconfirmed'],
    ['hidden', 'Spittelberg’s little lanes', 'Behind the MuseumsQuartier, Spittelberg is a cluster of 18th-century Biedermeier lanes. In Advent its small craft market is cosier than the big squares. Its candied violets and gingerbread make classic gifts, and the shop sells boxed treats if the café is full.', 'Come after the Natural History Museum; it is 5 minutes away.', 'Cobbles; manageable with sturdy prams.', 'Narrow lane with lanterns', 'Spittelberg, 7th district', ...WI, 'Expected'],
    ['hidden', 'Hundertwasserhaus', 'This wavy, colourful apartment block with trees on its balconies was designed by artist Friedensreich Hundertwasser. It is a free photo stop; residents live inside, so view it from the street. Stalls sell handmade gifts, ceramics and warm snacks along the narrow lanes.', 'Visit the Hundertwasser Village shop opposite for warm toilets.', 'Tram 1 to Hetzgasse.', 'Colourful wavy building', 'Kegelgasse 36–38, 3rd district', ...WI, 'Expected'],
    ['december', 'Rathausplatz market and Ice Dream', 'The Viennese Christmas Market fills the City Hall square from 13 November to 26 December 2026 (10:00–22:00; 24 December until 18:30). Next to it, the Vienna Ice Dream skating trails wind through the park until 6 January 2027. Pavements outside are uneven.', 'Skate before 16:00, then watch the City Hall light up.', 'Ice Dream closed 31 December.', 'City Hall towers with a heart tree', 'Rathausplatz', ...XMAS, 'Confirmed'],
    ['december', 'Palace-square markets', 'The Christmas Village between the two museums on Maria-Theresien-Platz runs 20 November – 26 December 2026; the Belvedere market runs 20 November – 31 December 2026, one of the latest to close. Children have their own Christmas world in the park, with a carousel and a small skating area.', 'Use Belvedere for a market between Christmas and New Year.', 'Belvedere: tram D to Schloss Belvedere.', 'Palace and market huts', 'Maria-Theresien-Platz / Belvedere', ...AUT, 'Confirmed'],
    ['photo', 'City Hall glowing at dusk', 'Around 16:00 the neo-Gothic City Hall lights up behind the market’s candle-arch entrance. Stand at the Burgtheater side of the Ring for the whole façade. Both are smaller and calmer than Rathausplatz, with crafts, warm snacks and room for prams between the huts.', 'Use night mode and wait for a tram to pass for light trails.', 'Very crowded on Friday and Saturday evenings.', 'Gothic towers and lights', 'Rathausplatz', ...XMAS, 'Confirmed'],
    ['photo', 'Schönbrunn from the Gloriette', 'Walk 15 minutes uphill behind Schönbrunn to the Gloriette colonnade: the whole palace with the city skyline behind. Frosty mornings make it sparkle. The lit trees in the park make a cheerful foreground for a family portrait, and the reflections on a wet square double the glow.', 'Go at 09:00 before the clouds roll in.', 'Gravel slope; hard work for prams in snow.', 'Colonnade on a hill', 'Schönbrunn Park', 'Schönbrunn Palace', 'https://www.schoenbrunn.at/en/', 'Expected'],
    ['winter', 'The coldest city on your trip', 'Expect about −2 to 4°C, often dry with frosty mornings and some snow. The sun sets around 16:00, the earliest of your four cities. Thermal layers, hats and gloves matter more here than rain gear. A café inside the Gloriette serves warm drinks at the top, though winter hours vary.', 'Use U-Bahn stations as warm-up stops; they all have lifts.', 'Pavements can be icy at 08:00.', 'Thermometer below zero', 'Citywide', ...WI, 'Seasonal'],
    ['winter', 'Sunday and holiday closures', 'Most shops close on Sundays and on 25–26 December; many markets end on 23 or 26 December. Supermarkets at major stations (Hauptbahnhof, Westbahnhof) stay open longer. Fresh snow makes the palaces magical, and the cold, dry air means clear blue skies on many mornings.', 'Shop for snacks and water on 23 December.', 'Museums often open on 26 December but close on 24/25: check.', 'Closed sign with a snowflake', 'Citywide', ...WI, 'Expected'],
    ['voice', 'Grüß Gott and Servus', 'Viennese greet with “Grüß Gott” (grooss GOT) in shops and “Servus” (SAIR-voos) among friends; it also means goodbye. Order with “Ohne Schweinefleisch, bitte” (no pork) and “Ohne Alkohol, bitte” (no alcohol), and in cafés ask for the bill with “Zahlen, bitte”. Plan a picnic for those days.', 'In coffee houses, call the waiter “Herr Ober”: it is old-fashioned and charming.', 'English is widely spoken.', 'Speech bubble with a coffee cup', 'Citywide', ...WI, 'Expected'],
    ['around', 'Airport changes for December 2026', 'Until October 2027 the City Airport Train runs as a premium coach: non-stop to Wien Mitte in about 21 minutes for €14.90, every 12 minutes by day. The S7 no longer runs into the centre; REX 7 reaches Hauptbahnhof in about 20 minutes, and Railjets in about 15.', 'Families on a budget: take the Railjet or REX 7 to Hauptbahnhof, then the U1.', 'Children under 15 ride the CAT free.', 'Coach and plane', 'Vienna Airport → city', ...AIR, 'Confirmed'],
    ['around', 'Kids ride free in the holidays', 'Wiener Linien tickets from 2026: single €3.20, 24 hours €10.20 (€9.70 digital). Children under 15 travel free on Sundays, public holidays and during Vienna’s school holidays, which normally cover Christmas to early January. Check fares and holiday dates in the app.', 'Buy digital day tickets in the WienMobil app.', 'School-holiday dates for 2026–27 are expected, not confirmed here.', 'Tram with a child icon', 'All Wiener Linien lines', ...WL, 'Confirmed'],
    ['prayer', 'Islamic Centre Vienna', 'Austria’s largest mosque, with a 32-metre minaret and a 20-metre dome, sits by the Danube in Floridsdorf. Visitor hours are Monday–Thursday 09:00–15:00 and Sunday 10:00–15:00; Friday visits by arrangement. Entry is free. Take the U6 toward Floridsdorf and walk from there.', 'Plan Zuhur here and combine with the Danube Island walk.', 'Main entrance has 18 steps; a platform stair lift serves wheelchair users.', 'Dome and minaret by a river', 'Am Bruckhaufen 3, 1210 Floridsdorf', ...IZW, 'Confirmed'],
    ['prayer', 'Early Maghrib, early planning', 'In mid-December Vienna’s Maghrib is around 16:00 and Asar around 13:45 (calculated). The gap between Zuhur and Asar is under two hours, so many travelling families pray jamak taqdim at Zuhur time before an afternoon at the markets. Confirm jemaah times locally.', 'The qibla from Vienna is about 137° (south-east): see the Prayer tab.', 'Calculated times; check the Islamic Centre timetable for jemaah.', 'Clock with a crescent at 16:00', 'Central Vienna', ...IZW, 'Expected']
  ]
};
