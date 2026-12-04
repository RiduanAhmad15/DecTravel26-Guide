const VB = ['visit.brussels (official)', 'https://www.visit.brussels/en'];
const WW = ['Winter Wonders – official', 'https://www.plaisirsdhiver.be/en'];
const WWP = ['Winter Wonders – practical info', 'https://www.plaisirsdhiver.be/en/practical'];
const GP = ['UNESCO – La Grand-Place, Brussels', 'https://whc.unesco.org/en/list/857'];
const STIB = ['visit.brussels – STIB public transport', 'https://www.visit.brussels/en/visitors/plan-your-trip/practical-info/get-around/public-transport'];
const HALAL = ['HalalSpy – Brussels guide (Mar 2026)', 'https://halalspy.com/halal-food-guide/europe/brussels/'];
const FRIES = ['Stripes Europe – Belgian fries', 'https://europe.stripes.com/sse_pcs_guides/pcs_benelux/belgian-fries.html'];

export default {
  id: 'brussels', name: 'Brussels', country: 'Belgium', flag: '🇧🇪', lat: 50.8467, lng: 4.3525, tz: 'Europe/Brussels',
  tagline: 'A golden square, waffles and a winter fair through the old town',
  guide: {
    snapshot: 'Brussels is small, bilingual and full of surprises. In December the Winter Wonders fair threads 238 chalets, an ice rink and light shows through the old centre, and the gilded Grand-Place glows every evening. It is the easiest city of the four for halal food near the sights, has the best waffles and chocolate, and is a short train hop from Amsterdam and Cologne. Expect wet cobbles and early dusk.',
    timeline: [
      ['979', 'A small fort on the Senne river marks the traditional founding of Brussels.'],
      ['15th century', 'The Gothic Town Hall rises on the Grand-Place under the Dukes of Burgundy.'],
      ['1695', 'French bombardment destroys most of the Grand-Place; the guilds rebuild it in only a few years, more splendid than before.'],
      ['1830', 'Belgian Revolution; Brussels becomes capital of the new Kingdom of Belgium.'],
      ['1958', 'The Atomium is built for the World’s Fair.'],
      ['1998', 'The Grand-Place becomes a UNESCO World Heritage Site.'],
      ['Today', 'Home of EU institutions and a large Moroccan and Turkish Muslim community.']
    ],
    legend: 'Brussels’ smallest citizen, the Manneken Pis, has many legends: one says a little boy saved the city by putting out a burning fuse during a siege. Today the bronze boy owns more than 1,000 costumes, from kimonos to batik, gifted by countries and groups, and is dressed several times a month. His wardrobe museum, GardeRobe MannekenPis, is around the corner.',
    etiquette: [
      'Greet in French (“Bonjour”) or Dutch (“Goeiedag”); English is fine if you start politely.',
      'Locals often greet friends with one cheek kiss; a handshake is normal for strangers.',
      'Service is included in restaurant bills; rounding up is a kind extra, not required.',
      'Churches like Saint Michael and Saint Gudula are working churches: quiet voices, no food.',
      'Many small eateries in Saint-Josse and Schaerbeek accept cash or Bancontact only: carry some euros.'
    ],
    phrases: [
      ['Hello (FR / NL)', 'Bonjour / Goeiedag', 'bon-ZHOOR / KHOO-yuh-dakh'], ['Thank you', 'Merci / Dank u', 'mair-SEE / dahnk ew'], ['Please', 'S’il vous plaît', 'seel voo PLAY'],
      ['No pork, please', 'Sans porc, s’il vous plaît', 'sahn POR, seel voo PLAY'],
      ['No alcohol, please', 'Sans alcool, s’il vous plaît', 'sahn zal-KOHL, seel voo PLAY'],
      ['Are the fries cooked in vegetable oil?', 'Les frites sont cuites à l’huile végétale ?', 'lay FREET sohn KWEET ah LWEEL vay-zhay-TAHL'],
      ['Is this suitable for children?', 'C’est adapté aux enfants ?', 'say ta-dap-TAY oh zahn-FAHN'],
      ['Where is the nearest prayer room?', 'Où est la salle de prière la plus proche ?', 'oo ay la SAL duh pree-AIR la ploo PROSH'],
      ['Where is the nearest toilet?', 'Où sont les toilettes les plus proches ?', 'oo sohn lay twa-LET lay ploo PROSH'],
      ['Can we pay by card?', 'On peut payer par carte ?', 'ohn puh pay-YAY par KART'],
      ['Is it halal?', 'C’est halal ?', 'say ah-LAHL'], ['Sorry / excuse me', 'Pardon', 'par-DOHN']
    ],
    mustSee: [
      ['Grand-Place & Town Hall', 'The gilded square (UNESCO) is flat and stroller-friendly; a nightly light show runs during Winter Wonders.', '30–45 minutes'],
      ['Atomium & Mini-Europe area', 'Climb inside giant steel atoms by lift and escalators; great views. Metro 6 to Heysel.', '1.5 hours'],
      ['Belgian Comic Strip Center', 'A 1906 Art Nouveau building full of comics history; indoor, ages 6+.', '1.5 hours'],
      ['Parc du Cinquantenaire', 'Triumphal arch, Autoworld car museum and the Royal Museum of Art and History; the Great Mosque is in the same park.', '2–3 hours'],
      ['Royal Museum of Natural Sciences', 'Europe’s biggest dinosaur hall with the Iguanodons of Bernissart; fully indoors.', '2 hours']
    ],
    hidden: [
      ['Galeries Royales Saint-Hubert', 'A covered glass arcade from 1847 with chocolate shops: perfect on rainy days. Step-free.'],
      ['Sablon', 'Antique shops and chocolatiers around a Gothic church; 10 minutes uphill from Grand-Place.'],
      ['Chaussée de Haecht, Schaerbeek', 'A long street of Turkish bakeries and pide houses; tram 92 or bus 59.'],
      ['Indoor backup: Royal Museum of Natural Sciences', 'Dinosaurs and a living-science hall; bus 34/38 or 20 minutes’ walk from Trône metro.']
    ],
    events: [
      ['Winter Wonders 2026', '27 November 2026 – 3 January 2027 across the city centre: 238 chalets, ice rink, Ferris wheel and illuminated streets. Free entry.', 'Confirmed', WW],
      ['Grand-Place light & sound show', 'Evening projections on the Town Hall during Winter Wonders; 2026 schedule published from November.', 'Expected', WWP],
      ['Ice rink at Place De Brouckère', 'In 2025 the rink ran 12:00–22:00 for the whole fair; expected again for 2026.', 'Expected', ['Winter Wonders – kids', 'https://www.plaisirsdhiver.be/en/kids']],
      ['Saint Nicholas (6 December)', 'Belgian children receive gifts from Saint Nicolas on 6 December; speculoos biscuits everywhere.', 'Expected', VB]
    ],
    foods: [
      ['Brussels & Liège waffles', 'Brussels waffles are light and rectangular; Liège waffles are dense with pearl sugar. Both are pork- and alcohol-free.'],
      ['Belgian fries (frites)', 'Traditionally fried twice in beef fat, which is usually not halal. Ask for vegetable oil (“huile végétale”).'],
      ['Speculoos', 'Spiced caramel biscuits, also as a spread; a Saint Nicholas treat.'],
      ['Chocolate pralines', 'Belgium’s pride, but some pralines contain liqueur: ask for “sans alcool”.'],
      ['Pide & lahmacun', 'Turkish flatbreads on Chaussée de Haecht: halal, cheap and child-friendly.']
    ],
    eat: [
      ['Budget near Grand-Place: Lafeh', 'Halal-certified shawarma on Rue de la Fourche 2, one block from Grand-Place.', HALAL],
      ['Family Turkish: Aziziye, Saint-Josse', 'Rue de Haecht/Haachtsesteenweg 71; open daily, average budget about €15.', ['Saint-Josse – Aziziye', 'https://www.sjtn.brussels/en/node/22202']],
      ['Pide street: Chaussée de Haecht', 'Has Pide Kebap at no. 115 and many more; locals come here for pide and künefe.', ['visit.brussels – Chaussée de Haecht', 'https://www.visit.brussels/en/visitors/what-to-do/brussels-real-secrets/chaussee-d-haecht']]
    ],
    cafes: [
      ['Maison Dandoy', 'Historic biscuit maker (since 1829) near Grand-Place: speculoos and waffles in a cosy tea room.'],
      ['Galeries Royales Saint-Hubert cafés', 'Hot chocolate under a glass roof, dry and step-free.']
    ],
    photo: [
      ['Grand-Place light show', 'Stand by the Maison du Roi (opposite the Town Hall) for the full façade.'],
      ['Mont des Arts at dusk', 'Garden steps with the Town Hall spire on the skyline; best at about 16:15.'],
      ['Atomium in winter light', 'Shoot from the park path to the south; works in grey weather.'],
      ['Manneken Pis in costume', 'Check the costume calendar online and go early before tour groups.'],
      ['Covered option: Galeries Royales Saint-Hubert', 'Long glass-roof perspective; lovely with Christmas decorations.']
    ],
    winter: 'December is about 2–7°C, damp and windy, with occasional sleet. Sunrise is about 08:40 and sunset about 16:40. Cobblestones around Grand-Place are slippery when wet. During Winter Wonders the centre is very crowded on weekend evenings: watch bags and agree a meeting point. Many museums close on 25 December and 1 January.',
    bestTime: 'See Grand-Place first thing (08:30–09:30) when it is nearly empty, and again for the evening lights. Museums are quietest on weekday mornings; most are closed on Mondays. Winter Wonders is calmest Monday–Thursday before 17:00.'
  },
  around: {
    basics: 'STIB runs metro, trams and buses. Tap any contactless bank card or phone on the grey validators in every vehicle and metro gate: about €2.40 a ride in 2026, with free transfers within 60 minutes and a daily cap after four rides. Each traveller taps their own card.',
    apps: 'STIB-MIVB, SNCB, Moovit',
    access: 'Metro lines 1, 2, 5 and 6 have lifts at most stations; older trams have steps. The old centre is mostly pedestrian.'
  },
  cards: [
    ['story', 'The square that rose from the ashes', 'In August 1695 a French army bombarded Brussels and destroyed most of the Grand-Place. Instead of giving up, the city’s guilds rebuilt their houses in just a few years, each one more gilded and proud than before. The result is one of the most beautiful squares in Europe and a UNESCO World Heritage Site.', 'Ask children to find the guild symbols on the façades: a boat, a wheelbarrow, a swan.', 'Free; flat and step-free.', 'Golden gables and a spire', 'Grand-Place', ...GP, 'Confirmed'],
    ['story', 'A tiny statue with 1,000 outfits', 'The Manneken Pis is only 55 cm tall, but legends say he saved the city, and gifts from around the world have given him more than 1,000 costumes. The GardeRobe MannekenPis museum around the corner displays many of them. Families enjoy the story behind each outfit.', 'Look online for his costume calendar; he is often dressed for festivals.', 'Statue is free; small museum fee.', 'Little bronze boy with a wardrobe', 'Rue de l’Étuve, near Grand-Place', ...VB, 'Expected'],
    ['see', 'Atomium: inside a giant molecule', 'Built for the 1958 World’s Fair, the Atomium is an iron crystal magnified 165 billion times. A lift and escalators carry you through the spheres to a panoramic view. Children love the tubes. Inside, exhibitions tell the story of the 1958 World’s Fair, and the top sphere has a panoramic restaurant.', 'Go at opening on a clear morning for the best view.', 'Lift to the top; some escalators are steep. Metro 6 to Heysel.', 'Nine silver spheres', 'Heysel, Laeken', 'Atomium', 'https://www.atomium.be/', 'Expected'],
    ['see', 'Dinosaur hall at Natural Sciences', 'The Royal Belgian Institute of Natural Sciences has Europe’s largest dinosaur gallery, with real Iguanodon skeletons found in a Belgian coal mine. It is all indoors with lifts, ideal for a wet day. Lockers, toilets and a café make it an easy half-day base when the weather turns.', 'Do the dinosaur hall first, then the hands-on biodiversity floors.', 'Closed on Mondays; check holiday hours.', 'Dinosaur skeleton outline', 'Rue Vautier 29, Ixelles', 'Natural Sciences Museum', 'https://www.naturalsciences.be/en/museum', 'Expected'],
    ['see', 'Comics in an Art Nouveau palace', 'The Belgian Comic Strip Center sits in a 1906 Art Nouveau department store by Victor Horta. Belgium gave the world many famous comic heroes; the museum tells how comics are drawn, with original pages. Best for ages 6+. A shop and a café sit by the entrance hall, which is worth seeing for its glass roof alone.', 'Pair it with a waffle on Rue Neuve afterwards.', 'Indoor, lift available.', 'Speech bubble and Art Nouveau curl', 'Rue des Sables 20', 'Comics Art Museum', 'https://www.comicscenter.net/en', 'Expected'],
    ['see', 'Parc du Cinquantenaire', 'A great park built for Belgium’s 50th birthday, with a triumphal arch, Autoworld’s vintage cars and the Royal Museum of Art and History. The Great Mosque of Brussels is in the same park, so it is an easy half-day with a prayer stop.', 'Visit Autoworld with kids, then pray at the mosque before Asar.', 'Metro 1/5 to Mérode or Schuman.', 'Triumphal arch', 'Parc du Cinquantenaire, EU quarter', ...VB, 'Expected'],
    ['eat', 'Ask before you eat the fries', 'Traditional Belgian fries are double-fried in beef fat, which is usually not halal. Some friteries now use vegetable oil; Patatak near the Bourse has advertised vegetable-oil fries, but reports conflict, so always ask. If the stall cannot confirm the oil, choose a waffle or a halal shawarma plate instead.', 'Ask: “Les frites sont cuites à l’huile végétale ?”', 'Sources disagree on Patatak’s current oil: check at the counter.', 'Paper cone of fries, question mark', 'Friteries citywide', ...FRIES, 'Unconfirmed'],
    ['eat', 'Halal shawarma by Grand-Place', 'Lafeh at Rue de la Fourche 2, one block from Grand-Place, serves halal-certified chicken and beef shawarma with pickles and house sauces: a quick, budget meal between sights. The surrounding lanes, packed with restaurants, have touts at the doors: politely keep walking if you are not interested.', 'Order plates rather than wraps for small children.', 'Budget; busy at lunchtime.', 'Shawarma wrap icon', 'Rue de la Fourche 2', ...HALAL, 'Expected'],
    ['eat', 'Waffles two ways', 'Brussels waffles are light, rectangular and crisp, topped with powdered sugar or fruit. Liège waffles are dense and chewy, with caramelised pearl sugar inside. Both are pork-free and alcohol-free. Street stalls near Grand-Place pile on chocolate and cream; plain sugar waffles are cheapest and least messy.', 'Buy one of each and share: kids usually pick Liège.', 'About €3–8 depending on toppings.', 'Two waffle shapes', 'Old centre', ...VB, 'Expected'],
    ['cafe', 'Speculoos at Maison Dandoy', 'Founded in 1829, Maison Dandoy bakes speculoos spiced biscuits and waffles. Its tea room near Grand-Place is a warm spot for hot chocolate and a waffle. In December the windows fill with large speculoos figures, and boxed biscuits make light, sturdy souvenirs for family at home.', 'Buy a speculoos figure as a Saint Nicholas souvenir.', 'Busy at weekends; check hours.', 'Spiced biscuit figure', 'Rue au Beurre / near Grand-Place', 'Maison Dandoy', 'https://www.maisondandoy.com/en/', 'Unconfirmed'],
    ['cafe', 'Under glass in the Galeries', 'The Galeries Royales Saint-Hubert (1847) is a long covered arcade with cafés and chocolatiers. It stays dry and step-free, so you can rest with a hot chocolate whatever the weather. Look up at the glass vault and the carved shopfronts as you stroll through.', 'Ask for pralines “sans alcool” when buying gifts.', 'Free to walk; café prices mid-range.', 'Glass roof arches', 'Galeries Royales Saint-Hubert', ...VB, 'Expected'],
    ['hidden', 'Mont des Arts gardens', 'Between the Royal Quarter and the lower town, a formal garden with steps looks out over the city to the Town Hall spire. It is a free, quiet viewpoint just 10 minutes from Grand-Place. Bring a hot drink and wait for the lights.', 'Come at about 16:15 when the city lights start.', 'Steps; there is a ramp on one side for prams.', 'Garden steps and a distant spire', 'Mont des Arts', ...VB, 'Expected'],
    ['hidden', 'Chaussée de Haecht pide trail', 'In Schaerbeek and Saint-Josse, Chaussée de Haecht is lined with Turkish bakeries, grills and sweet shops. Locals come for pide and künefe. Has Pide Kebap (no. 115) is family-friendly. Bakeries sell fresh simit, börek and baklava by weight from early morning.', 'Bring cash or Bancontact; not all shops take foreign cards.', 'Tram 92 or bus 59; 20 minutes from the centre.', 'Pide boat-shaped bread', 'Chaussée de Haecht, Schaerbeek', 'visit.brussels – Chaussée de Haecht', 'https://www.visit.brussels/en/visitors/what-to-do/brussels-real-secrets/chaussee-d-haecht', 'Expected'],
    ['december', 'Winter Wonders 2026', 'From 27 November 2026 to 3 January 2027, Brussels’ old town becomes a winter trail: 238 chalets, an ice rink, a Ferris wheel and lit streets from the Bourse to Sainte-Catherine. Entry is free. Brussels-Central station is right beside it.', 'Do the trail Monday–Thursday before 17:00 with prams.', 'Programme details published from November 2026.', 'Chalet roofs with lights', 'Grand-Place to Sainte-Catherine', ...WWP, 'Confirmed'],
    ['december', 'Grand-Place light show', 'During Winter Wonders, light-and-sound shows play on the Town Hall façade in the evening, around the tall Christmas tree and nativity scene. It is free and short, so even small children enjoy it. Each show is short and repeats through the evening.', 'Stand near the Maison du Roi for a clear view.', 'Schedule expected in the Winter Wonders programme.', 'Façade with projected colours', 'Grand-Place', ...WW, 'Expected'],
    ['photo', 'The Town Hall spire at blue hour', 'At about 16:40 the sky turns deep blue behind the 96-metre Town Hall spire while the gold façades light up. Stand at the corner by the Maison du Roi to fit the whole spire in. For a shot without crowds, come back early the next morning, when the square is nearly empty and the gold catches the first light.', 'Use night mode and lean on a pillar; avoid flash.', 'Very crowded after 17:30 in December.', 'Spire on blue sky', 'Grand-Place', ...GP, 'Expected'],
    ['photo', 'City view from Mont des Arts', 'The garden steps frame the old town with the Town Hall spire in the middle: one of Brussels’ best free views, beautiful at sunset. It is lovely by day too, with clipped hedges, fountains and benches where grandparents can rest while children run the paths.', 'Put the family on the top step and shoot down the garden axis.', 'Free; 10 minutes from Grand-Place.', 'Garden axis and spire', 'Mont des Arts', ...VB, 'Expected'],
    ['winter', 'Wet cobbles, early dusk', 'Brussels in December is usually 2–7°C and damp, with wind and occasional sleet. The sun sets around 16:40. Cobbles near Grand-Place are slippery and uneven for prams: the Galeries and Rue Neuve are smoother routes. Pack gloves for the wind.', 'Pack a rain cover for the pram and plan museums for afternoons.', 'Many museums are closed on Mondays.', 'Umbrella over cobbles', 'Old centre', ...VB, 'Seasonal'],
    ['winter', 'Crowd-smart at Winter Wonders', 'Weekend evenings bring huge crowds to the market trail. Keep children close, agree a meeting point (for example the Bourse steps), and carry bags in front. Toilets at the fair are limited, so use museum and café toilets earlier. Prams are slow going here.', 'Write your phone number on a wristband for young children.', 'Pickpocketing is a known risk in crowds.', 'Family holding hands icon', 'Winter Wonders trail', ...WW, 'Seasonal'],
    ['voice', 'Bonjour first, always', 'Brussels is mostly French-speaking, with Dutch also official. Start with “Bonjour” (bon-ZHOOR), then “Sans porc, s’il vous plaît” (no pork, please) or “Sans alcool” (no alcohol). At a friterie, ask “Huile végétale ?” to check the frying oil. A smile goes a long way.', 'If someone answers in Dutch, “Dank u” (dahnk ew) is a warm thank-you.', 'English is widely understood in the centre.', 'Speech bubble FR/NL', 'Citywide', ...VB, 'Expected'],
    ['around', 'Tap your bank card on STIB', 'Every STIB bus, tram and metro gate has a contactless validator for bank cards and phones. In 2026 a ride costs about €2.40, transfers within 60 minutes are free, and fares are capped for the day after four rides. Each person taps their own card.', 'Children under 6 ride free with an adult; check fares on stib-mivb.be.', 'Metro runs about 06:00–midnight.', 'Card on a validator', 'All STIB lines', ...STIB, 'Expected'],
    ['around', 'Trains from Amsterdam and Cologne', 'Eurostar (the former Thalys) links Amsterdam to Brussels-Midi in about 1h50–2h. ICE and Eurostar trains run from Cologne in about 1h50. Brussels-Central station is a 5-minute walk from Grand-Place. Arrive 20 minutes before departure: international platforms get busy in December.', 'Book December weekend trains early; prices rise fast.', 'From Midi, take metro or a short train hop to Central.', 'Two cities joined by a rail line', 'Brussels-Midi / Central', 'SNCB International', 'https://www.belgiantrain.be/en', 'Expected'],
    ['prayer', 'Great Mosque in Cinquantenaire Park', 'The Great Mosque of Brussels, home of the Islamic and Cultural Centre of Belgium, stands in Parc du Cinquantenaire, built from a 19th-century pavilion. It is now managed by the Muslim Executive of Belgium. It is 5 minutes from Autoworld and the art museum.', 'Pray Zuhur/Asar here, then walk to the museums under the arch.', 'Metro 1/5 to Mérode or Schuman; women’s section available.', 'Dome and slim minaret in a park', 'Parc du Cinquantenaire', 'Wikipedia – Great Mosque of Brussels', 'https://en.wikipedia.org/wiki/Great_Mosque_of_Brussels', 'Expected'],
    ['prayer', 'Plan prayers around Winter Wonders', 'In mid-December, Asar in Brussels is around 14:20 and Maghrib around 16:40 (calculated). The Winter Wonders lights are best after Maghrib, so many families pray Asar at the hotel or the Great Mosque, then walk the trail. Carry a compact prayer mat.', 'The qibla from Brussels is about 123° (south-east): see the Prayer tab.', 'Times are calculated; mosque jemaah times may differ.', 'Clock, crescent and market lights', 'Central Brussels', ...WW, 'Expected']
  ]
};
