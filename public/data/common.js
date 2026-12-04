// Shared content: clusters, destination list, airports, logistics and the jamak/qasar guide.
export const CLUSTERS = [
  { id: 'story', name: 'Story of the Place', icon: '📜' },
  { id: 'see', name: 'See and Do', icon: '🏛️' },
  { id: 'eat', name: 'Eat Like a Local', icon: '🥨' },
  { id: 'cafe', name: 'Cafe and Rest', icon: '☕' },
  { id: 'hidden', name: 'Hidden Corners', icon: '🗝️' },
  { id: 'december', name: 'December Diary', icon: '🎄' },
  { id: 'photo', name: 'Photo Moment', icon: '📸' },
  { id: 'winter', name: 'Winter Sense', icon: '🧣' },
  { id: 'voice', name: 'Local Voice', icon: '🗣️' },
  { id: 'around', name: 'Getting Around', icon: '🚋' },
  { id: 'prayer', name: 'Prayer and Pause', icon: '🕌' }
];

export const CONFIDENCE = {
  Confirmed: 'Officially announced for December 2026',
  Expected: 'Recurring or current information; 2026 details not yet confirmed',
  Seasonal: 'Likely to operate, but subject to weather, crowds or holidays',
  Unconfirmed: 'Reported but not officially verified: check before you go'
};

// Live = researched in this release. The rest are planned for later rounds.
export const DESTINATIONS = [
  { country: 'Netherlands', flag: '🇳🇱', cities: ['amsterdam', 'Utrecht', 'The Hague', 'Rotterdam', 'Eindhoven', 'Maastricht', 'Groningen'] },
  { country: 'Germany', flag: '🇩🇪', cities: ['Frankfurt', 'cologne', 'Munich'] },
  { country: 'Belgium', flag: '🇧🇪', cities: ['brussels', 'Ghent', 'Bruges'] },
  { country: 'Austria', flag: '🇦🇹', cities: ['vienna', 'Hallstatt'] }
];

export const EMERGENCY = [
  { country: '🇳🇱 Netherlands', lines: ['112 – all emergencies', '0900 8844 – police, non-urgent'] },
  { country: '🇩🇪 Germany', lines: ['112 – ambulance and fire', '110 – police'] },
  { country: '🇧🇪 Belgium', lines: ['112 – all emergencies', '101 – police'] },
  { country: '🇦🇹 Austria', lines: ['112 – all emergencies', '133 – police', '144 – ambulance'] }
];

export const AIRPORTS = [
  {
    id: 'fra', name: 'Frankfurt Airport (FRA)', city: 'Frankfurt',
    transfer: [
      'S-Bahn S8 or S9 from the Regionalbahnhof under Terminal 1 to Frankfurt Hauptbahnhof: about 11–12 minutes, roughly every 10–15 minutes.',
      'ICE long-distance trains leave from the separate Fernbahnhof (about 10 minutes’ walk via the Skyline walkway). Direct ICEs reach Köln Hbf in about 52–60 minutes.'
    ],
    tickets: 'Buy at the orange RMV machines or in the RMV app before boarding. RMV does not accept tap-on contactless. 2026 single to the city is reported at €6.90 adult, €4.10 child (6–14).',
    family: 'Muslim prayer rooms in both terminals (see Prayer). Baby-changing in toilets throughout; luggage storage in both terminals.',
    prayer: 'Muslim prayer rooms: Terminal 1 Area B Level 2 (near B22) and Level 3; Terminal 2 Area D Level 3; Terminal 2 Area E Level 2 (public side, open 05:00–23:00, with ablution space). Friday prayers in T1 and T2 per the airport prayer calendar.',
    late: 'S-Bahn runs late into the night with reduced frequency. Have the DB Navigator and RMV apps installed before landing; taxis wait outside both terminals.',
    sources: [['Frankfurt Airport – Muslim prayer rooms', 'https://www.frankfurt-airport.com/en/services/facilities-and-services/muslim-prayer-rooms.html'], ['bahnhof.de – Hbf to airport', 'https://www.bahnhof.de/en/frankfurt-main-hbf/journey-to-frankfurt-airport'], ['RMV Airport-to-City', 'https://www.rmv.de/s/en/airport-to-city']],
    confidence: 'Expected'
  },
  {
    id: 'ams', name: 'Amsterdam Schiphol (AMS)', city: 'Amsterdam',
    transfer: [
      'NS train from the station directly under Schiphol Plaza to Amsterdam Centraal: about 15–20 minutes, several trains an hour; reduced hourly service overnight.',
      'Bus 397 (Amsterdam Airport Express) to Museumplein/Leidseplein: about 30 minutes.'
    ],
    tickets: 'Tap a contactless bank card or phone (OVpay) at the gates or yellow posts and tap out at the end. A single train is roughly €5–6; under-4s free.',
    family: 'Baby Care Lounge on Holland Boulevard (after security); baby-changing in all toilets; play areas on Holland Boulevard; lockers before and after security.',
    prayer: 'Meditation Centre (Stiltecentrum), 2nd floor of Lounge 2 after security, open 24/7, with a qibla marker. No dedicated wudu area: use the nearby toilets.',
    late: 'Trains run all night roughly hourly between Schiphol and Centraal. Check the NS app for night trains before you land.',
    sources: [['Schiphol – Meditation Centre', 'https://www.schiphol.nl/en/at-schiphol/discover/facilities/meditation-centre'], ['I amsterdam – train', 'https://www.iamsterdam.com/en/travel-stay/getting-around/train'], ['Schiphol – facilities', 'https://www.schiphol.nl/en/at-schiphol/discover/facilities/']],
    confidence: 'Confirmed'
  },
  {
    id: 'vie', name: 'Vienna International Airport (VIE)', city: 'Vienna',
    transfer: [
      'Important for December 2026: the City Airport Train (CAT) runs as a premium coach from 24 August 2026 to 31 October 2027 – non-stop to Wien Mitte in about 21 minutes, every 12 minutes (07:00–19:00), then every 15 minutes.',
      'From 7 September 2026 the S7 does not run into the city centre. Use REX 7 to Wien Hauptbahnhof (about 20 minutes) or the ÖBB Railjet/Intercity to Hauptbahnhof (about 15 minutes, twice an hour).'
    ],
    tickets: 'CAT: fixed price €14.90; children under 15 travel free on the CAT. Railjet/REX tickets from ÖBB machines or the ÖBB app (much cheaper than CAT).',
    family: 'Free Wi-Fi throughout; baby-changing rooms in all terminals; Vienna Lounge (Terminal 1) has a family room and kids’ play area for lounge guests.',
    prayer: 'Interfaith prayer room in Terminal 3, Level 2 (landside, before security), open around the clock.',
    late: 'CAT coaches run until about midnight. Late arrivals: taxis or the Vienna Airport Bus; agree the fare or use a ride-hailing app.',
    sources: [['wien.info – airport changes from Sept 2026', 'https://www.wien.info/en/travel-info/arrival-departure/airport-to-center/important-information-for-airport-travellers-from-september-2026-1118558'], ['City Airport Train', 'https://cityairporttrain.com/en/home'], ['Vienna Airport – prayer room', 'https://viennaairport.com/en/passengers/airport/prayer_room_1']],
    confidence: 'Confirmed'
  }
];

export const RIDES = [
  { city: 'Amsterdam', text: 'Uber and Bolt operate. Licensed taxis queue at Centraal and Schiphol; agree on card payment first. Short city rides are often €15–25, but canal-ring traffic is slow, so trams are usually faster.' },
  { city: 'Cologne', text: 'Uber operates through licensed partner firms; FREENOW and local taxi apps are common. Taxi ranks at Hauptbahnhof (Breslauer Platz side) and Dom.' },
  { city: 'Brussels', text: 'Uber and Bolt operate; Heetch is also popular. Taxis from ranks at Central and Midi stations. During Winter Wonders, central streets around the Bourse are pedestrianised: meet drivers at the edge.' },
  { city: 'Vienna', text: 'Uber and Bolt operate alongside taxis (31300 and 40100 are long-standing taxi numbers). Fixed-price airport transfers are common: compare with the CAT coach at €14.90.' }
];
export const RIDES_NOTE = 'Ride-hailing availability changes often; confirm in the app on arrival. Prices are rough patterns, not quotes.';

export const LAUNDRY = [
  { city: 'Amsterdam', items: [
    ['Wasserette Nieuwmarkt', 'Monnikenstraat 6–8, Nieuwmarkt (old centre)', 'Self-service and service wash; check hours on wasserettenieuwmarkt.nl', 'https://www.inyourpocket.com/netherlands/amsterdam/venues/wasserette-nieuwmarkt'],
    ['The Clean Brothers', 'Westerstraat 26, Jordaan', 'Self-service seven days a week; drop-off service available', 'https://inyourpocket.com/netherlands/amsterdam/venues/The-Clean-Brothers-Wasserette'],
    ['Laundry & Things', 'Warmoesstraat 30, near Centraal', 'Self-service from about €3 a load; listed 08:00–22:00 (older listing: verify)', 'https://www.inyourpocket.com/Amsterdam/Laundry-and-Things_93014v']
  ] },
  { city: 'Cologne', items: [
    ['Clean & Coffee Waschsalon', 'Herzogstraße 15–19, Altstadt-Nord (near Neumarkt)', 'Self-service laundromat; hours not published in our sources: call +49 221 257 38 20', 'https://www.golocal.de/koeln-altstadt-nord/textilreinigungen/']
  ] },
  { city: 'Brussels', items: [
    ['Wash Club', 'Rue du Marché au Charbon 68, 2 minutes from Grand-Place', 'Self-service, listed 07:00–22:00; contactless payment', 'https://www.openingsuren.vlaanderen/wasserijen/1000-brussel'],
    ['Magic-Wash', 'Place Fontainas 10, near Anneessens', 'Self-service, listed 07:00–22:00', 'https://www.openingsuren.vlaanderen/wasserijen/1000-brussel']
  ] },
  { city: 'Utrecht', items: [['Coming in the next research round', 'Utrecht cards are not yet published', '', '']] }
];

export const CROSS_BORDER = [
  ['Amsterdam ⇄ Brussels', 'Eurostar (former Thalys) high-speed: about 1h50–2h. Book seats early for December weekends.', 'Expected'],
  ['Amsterdam ⇄ Cologne', 'ICE International via Utrecht and Arnhem: about 2h40.', 'Expected'],
  ['Brussels ⇄ Cologne', 'ICE or Eurostar via Liège and Aachen: about 1h50.', 'Expected'],
  ['Frankfurt Airport ⇄ Cologne', 'Direct ICE from the airport long-distance station: about 52–60 minutes, several an hour.', 'Confirmed'],
  ['Cologne / Brussels / Amsterdam ⇄ Vienna', 'Usually a 1h30–1h45 flight. Overnight ÖBB Nightjet sleeper options exist on some routes: check nightjet.com for December dates.', 'Unconfirmed'],
  ['Köln Hbf closure (just after your trip)', 'Köln Hauptbahnhof is closed to long-distance and regional trains from 21:00 on 8 January to 21:00 on 19 January 2027; Köln Messe/Deutz stays open.', 'Confirmed']
];
export const BORDER_TIPS = [
  'All four countries are in Schengen, but Germany, the Netherlands and Belgium have run temporary spot checks at land borders: carry every family member’s passport on trains.',
  'Family tickets: Deutsche Bahn lets children under 6 travel free and 6–14 free with a parent if they are named on the booking; NS and SNCB offer child discounts. Always add children to the booking.',
  'Prams: fold buggies before boarding ICE/Eurostar; large luggage goes in racks at carriage ends: board early.',
  'December delays: storms and ice cause disruptions. Keep a 60–90 minute buffer before flights and check DB Navigator, NS and SNCB apps on the day.'
];

export const CONTACTS = [
  ['I amsterdam (tourism)', 'https://www.iamsterdam.com'], ['GVB Amsterdam (transport)', 'https://www.gvb.nl/en'], ['NS (Dutch trains)', 'https://www.ns.nl/en'],
  ['Cologne Tourism', 'https://www.cologne-tourism.com'], ['KVB Cologne (transport)', 'https://www.kvb.koeln/en'], ['Deutsche Bahn', 'https://www.bahn.com'],
  ['visit.brussels', 'https://www.visit.brussels/en'], ['STIB-MIVB (transport)', 'https://www.stib-mivb.be'], ['SNCB (Belgian trains)', 'https://www.belgiantrain.be/en'],
  ['Vienna Tourist Board', 'https://www.wien.info/en'], ['Wiener Linien (transport)', 'https://www.wienerlinien.at/en'], ['ÖBB (Austrian trains)', 'https://www.oebb.at/en'],
  ['Islamic Centre Vienna', 'https://www.izwien.at'], ['Cologne Central Mosque', 'http://www.zentralmoschee-koeln.de/']
];

export const PRACTICAL_TIPS = [
  ['🚻 Toilets', 'Public toilets often cost €0.50–1: carry coins. Department stores, museums and big stations are the cleanest bets. Ask: “Where is the toilet?” in the Local Voice cards.'],
  ['💊 Pharmacies', 'Look for Apotheek (NL), Apotheke (DE/AT) or Pharmacie/Apotheek (BE). Each city runs a rota of night and Sunday pharmacies: the address is posted on every pharmacy door.'],
  ['💳 Payments', 'Cards and phones work almost everywhere; some market stalls and small Turkish restaurants in Brussels take cash or Bancontact only. German Christmas-market mugs carry a deposit (Pfand): return them for cash back.'],
  ['🕓 Holiday hours', 'Expect closures or short hours on 24–26 December and 31 December–1 January, including many museums and restaurants. Shop for food on the 23rd.']
];

// Jamak and qasar card sequence. Arabic texts and conditions follow the cited Malaysian (Syafi'i) guidance.
export const JAMAK = [
  { label: 'What it is', body: '<b>Jamak</b> means combining two prayers in one prayer’s time: Zuhur with Asar, or Maghrib with Isyak. <b>Qasar</b> means shortening a four-rakaat prayer (Zuhur, Asar, Isyak) to two. Maghrib is never shortened (always three), and Subuh is never combined or shortened.' },
  { label: 'When travellers use it', body: 'Under the Syafi’i guidance cited here, the journey must be at least two marhalah (about 81 km one way), counted after leaving your home area, and you must not intend to stay more than three full days at a destination (not counting arrival and departure days). <b>Jamak taqdim</b> prays both in the first prayer’s time (pray in order, back to back, with the niat for jamak made before the salam of the first). <b>Jamak takhir</b> prays both in the second prayer’s time (make the niat while the first prayer’s time still has room for at least one rakaat).' },
  { label: 'Niat for Zuhur and Asar', niat: [
    ['Zuhur – jamak taqdim, qasar', 'أُصَلِّي فَرْضَ الظُّهْرِ قَصْرًا رَكْعَتَيْنِ جَمْعَ تَقْدِيمٍ لِلَّهِ تَعَالَى', 'Usallī fardaz-zuhri qasran rak‘ataini jam‘a taqdīmin lillāhi ta‘ālā', 'I intend to pray the obligatory Zuhur, shortened to two rakaat, combined early, for Allah the Most High.'],
    ['Asar – jamak taqdim, qasar', 'أُصَلِّي فَرْضَ العَصْرِ قَصْرًا رَكْعَتَيْنِ جَمْعَ تَقْدِيمٍ لِلَّهِ تَعَالَى', 'Usallī fardal-‘asri qasran rak‘ataini jam‘a taqdīmin lillāhi ta‘ālā', 'I intend to pray the obligatory Asar, shortened to two rakaat, combined early, for Allah the Most High.'],
    ['Zuhur – jamak takhir, qasar', 'أُصَلِّي فَرْضَ الظُّهْرِ قَصْرًا رَكْعَتَيْنِ جَمْعَ تَأْخِيرٍ لِلَّهِ تَعَالَى', 'Usallī fardaz-zuhri qasran rak‘ataini jam‘a ta’khīrin lillāhi ta‘ālā', 'I intend to pray the obligatory Zuhur, shortened to two rakaat, combined late, for Allah the Most High.'],
    ['Asar – jamak takhir, qasar', 'أُصَلِّي فَرْضَ العَصْرِ قَصْرًا رَكْعَتَيْنِ جَمْعَ تَأْخِيرٍ لِلَّهِ تَعَالَى', 'Usallī fardal-‘asri qasran rak‘ataini jam‘a ta’khīrin lillāhi ta‘ālā', 'I intend to pray the obligatory Asar, shortened to two rakaat, combined late, for Allah the Most High.']
  ] },
  { label: 'Niat for Maghrib and Isyak', niat: [
    ['Maghrib – jamak taqdim (three rakaat)', 'أُصَلِّي فَرْضَ المَغْرِبِ ثَلَاثَ رَكَعَاتٍ جَمْعَ تَقْدِيمٍ لِلَّهِ تَعَالَى', 'Usallī fardal-maghribi thalātha raka‘ātin jam‘a taqdīmin lillāhi ta‘ālā', 'I intend to pray the obligatory Maghrib, three rakaat, combined early, for Allah the Most High.'],
    ['Isyak – jamak taqdim, qasar', 'أُصَلِّي فَرْضَ العِشَاءِ قَصْرًا رَكْعَتَيْنِ جَمْعَ تَقْدِيمٍ لِلَّهِ تَعَالَى', 'Usallī fardal-‘ishā’i qasran rak‘ataini jam‘a taqdīmin lillāhi ta‘ālā', 'I intend to pray the obligatory Isyak, shortened to two rakaat, combined early, for Allah the Most High.'],
    ['Maghrib – jamak takhir (three rakaat)', 'أُصَلِّي فَرْضَ المغْرِبِ ثَلَاثَ رَكَعَاتٍ جَمْعَ تَأْخِيرٍ لِلَّهِ تَعَالَى', 'Usallī fardal-maghribi thalātha raka‘ātin jam‘a ta’khīrin lillāhi ta‘ālā', 'I intend to pray the obligatory Maghrib, three rakaat, combined late, for Allah the Most High.'],
    ['Isyak – jamak takhir, qasar', 'أُصَلِّي فَرْضَ العِشَاءِ قَصْرًا رَكْعَتَيْنِ جَمْعَ تَأْخِيرٍ لِلَّهِ تَعَالَى', 'Usallī fardal-‘ishā’i qasran rak‘ataini jam‘a ta’khīrin lillāhi ta‘ālā', 'I intend to pray the obligatory Isyak, shortened to two rakaat, combined late, for Allah the Most High.']
  ] },
  { label: 'Before you pray', body: 'In December Zuhur and Asar are close together (often under two hours apart) and Maghrib comes around 16:00–16:40: plan museum visits so you are near a clean space at Asar–Maghrib. Check the qibla on the Prayer tab, carry a compact prayer mat and a small towel for wudu, and wear easy-off shoes and socks you are comfortable wiping or removing. Many families pray jamak taqdim at Zuhur time before an afternoon market.' },
  { label: 'Ask a scholar', body: 'Rulings differ between schools of thought. For example, the Hanafi school does not allow combining prayers for travel (except at Arafah and Muzdalifah) and uses a different stay limit for qasar. This card is a travel aid, not a fatwa: please confirm with a qualified scholar or your local mosque before your trip.' }
];
export const JAMAK_SOURCES = [['AkuIslam – Jama‘ and Qasr (niyyah, distance, days)', 'https://akuislam.com/en/prayer/jama-qasr-prayer/'], ['Solat.my – Jamak & Qasar', 'https://solat.my/panduan/jamak-qasar'], ['FivePrayer – Traveler’s prayer guide', 'https://www.fiveprayer.app/blog/jamak-qasar-traveler-prayer']];
