// Everything you will want to change lives in this file: contact details, prices, packages.

const SITE = {
  phone: '+91 00000 00000',      // CHANGE: shown on the site and used for calls
  whatsapp: '910000000000',      // CHANGE: country code + number, digits only
  email: 'hello@example.com',    // CHANGE
  address: 'Office address, City, PIN', // CHANGE
  hours: 'Monday to Saturday, 10 am to 7 pm', // CHANGE
  // CHANGE: once the prices below are your own, replace with: 'Final price depends on travel dates and hotel availability.'
  priceNote: 'Sample prices for preview, per person on twin sharing.',
};

const REGIONS = { ne: 'North East', him: 'Himalayas', sw: 'West and South' };

// months = good months to visit (1 = January)
const PLACES = {
  sikkim:     { name: 'Sikkim', region: 'ne', photo: 'tsomgo', months: [3,4,5,10,11,12], text: 'High lakes, monasteries and the road north to Yumthang Valley.' },
  darjeeling: { name: 'Darjeeling', region: 'ne', photo: 'darjeeling', months: [3,4,5,10,11,12], text: 'Tiger Hill at sunrise, tea gardens and the little hill railway.' },
  meghalaya:  { name: 'Meghalaya', region: 'ne', photo: 'meghalaya', months: [1,2,3,4,5,10,11,12], text: 'Waterfalls, living root bridges and the clear river at Dawki.' },
  assam:      { name: 'Assam', region: 'ne', photo: 'kaziranga', months: [1,2,3,4,11,12], text: 'One-horned rhinos in Kaziranga and evenings by the Brahmaputra.' },
  arunachal:  { name: 'Arunachal Pradesh', region: 'ne', photo: 'tawang', months: [3,4,5,10,11], text: 'Tawang Monastery and the snowbound Sela Pass on the way up.' },
  himachal:   { name: 'Himachal Pradesh', region: 'him', photo: 'manali', months: [1,2,3,4,5,6,10,11,12], text: 'Shimla, Manali and snow play in the Solang Valley.' },
  kashmir:    { name: 'Kashmir', region: 'him', photo: 'kashmir', months: [1,2,4,5,6,7,8,9,10,12], text: 'Shikaras on Dal Lake, Gulmarg meadows and Pahalgam pines.' },
  ladakh:     { name: 'Ladakh', region: 'him', photo: 'ladakh', months: [5,6,7,8,9], text: 'Pangong Lake, Nubra dunes and some of the highest roads in India.' },
  uttarakhand:{ name: 'Uttarakhand', region: 'him', photo: 'kedarnath', months: [5,6,9,10], text: 'The four dhams: Yamunotri, Gangotri, Kedarnath and Badrinath.' },
  rajasthan:  { name: 'Rajasthan', region: 'sw', photo: 'rajasthan', months: [1,2,3,10,11,12], text: 'Jaipur palaces, the Jodhpur fort and the Udaipur lakes.' },
  kerala:     { name: 'Kerala', region: 'sw', photo: 'kerala', months: [1,2,3,9,10,11,12], text: 'Munnar tea hills, Thekkady spice gardens and a night on a houseboat.' },
  goa:        { name: 'Goa', region: 'sw', photo: 'goa', months: [1,2,3,10,11,12], text: 'Beaches, old churches and slow evenings by the sea.' },
};

// route: [stay, nights]; days: one [title, detail] per day; price: [Deluxe 3-star, Super Deluxe, Luxury]
const PACKAGES = [
  { id: 'darjeeling-gangtok', name: 'Darjeeling and Gangtok', places: ['darjeeling','sikkim'], photo: 'darjeeling', from: 'Bagdogra / NJP', price: [16500,19500,26500],
    route: [['Darjeeling',2],['Gangtok',3]],
    highlights: ['Sunrise over Kangchenjunga from Tiger Hill','Tsomgo Lake at about 12,300 ft','Batasia Loop and Ghoom Monastery'],
    days: [['Bagdogra or NJP to Darjeeling','Pickup and drive up through the tea gardens. Evening free on Mall Road.'],['Darjeeling sightseeing','Early start for Tiger Hill, then Ghoom Monastery, Batasia Loop, the zoo and a tea garden.'],['Darjeeling to Gangtok','Drive along the Teesta river. Evening at MG Marg.'],['Tsomgo Lake and Baba Mandir','Day trip on the Nathula road, subject to permit and weather.'],['Gangtok sightseeing','Rumtek Monastery, Tashi View Point, Banjhakri Falls and Ganesh Tok.'],['Gangtok to Bagdogra or NJP','Drive down in time for your flight or train.']] },
  { id: 'north-sikkim', name: 'Gangtok and North Sikkim', places: ['sikkim'], photo: 'tsomgo', from: 'Bagdogra / NJP', price: [19500,23500,31500],
    route: [['Gangtok',2],['Lachung',2],['Gangtok',1]],
    highlights: ['Yumthang, the valley of flowers','Two nights in the mountain village of Lachung','Tsomgo Lake day trip'],
    days: [['Bagdogra or NJP to Gangtok','Pickup and drive to Gangtok. Evening at MG Marg.'],['Tsomgo Lake and Baba Mandir','Day trip on the Nathula road, subject to permit and weather.'],['Gangtok to Lachung','Full-day mountain drive with stops at Seven Sisters Falls and Chungthang.'],['Yumthang Valley','Morning in the valley and its hot spring. Zero Point is optional, paid locally.'],['Lachung to Gangtok','Return drive with an easy evening.'],['Gangtok to Bagdogra or NJP','Drive down in time for your flight or train.']] },
  { id: 'meghalaya', name: 'Meghalaya Waterfalls and Root Bridges', places: ['meghalaya'], photo: 'meghalaya', from: 'Guwahati', price: [18500,22500,29500],
    route: [['Shillong',2],['Cherrapunji',2],['Guwahati',1]],
    highlights: ['Boat ride on the clear Umngot river at Dawki','Nohkalikai and Seven Sisters falls','A living root bridge walk'],
    days: [['Guwahati to Shillong','Pickup and drive with a stop at Umiam Lake.'],['Dawki and Mawlynnong','Boating at Dawki, then the village of Mawlynnong and the Riwai root bridge.'],['Shillong to Cherrapunji','Elephant Falls and Mawkdok valley on the way.'],['Cherrapunji sightseeing','Nohkalikai Falls, Mawsmai Cave and Seven Sisters Falls. The double-decker root bridge trek is an option for fit walkers.'],['Cherrapunji to Guwahati','Return drive, evening by the Brahmaputra.'],['Departure','Transfer to Guwahati airport or station.']] },
  { id: 'kaziranga-shillong', name: 'Kaziranga and Shillong', places: ['assam','meghalaya'], photo: 'kaziranga', from: 'Guwahati', price: [17500,21500,28500],
    route: [['Kaziranga',2],['Shillong',2]],
    highlights: ['Jeep safari among one-horned rhinos','Umiam Lake and Elephant Falls','A short, easy first trip to the North East'],
    days: [['Guwahati to Kaziranga','Pickup and drive to the park. Evening at leisure.'],['Kaziranga jeep safari','Safari in the park, then the orchid park. The park usually stays shut through the monsoon.'],['Kaziranga to Shillong','Drive to the hills with a stop at Umiam Lake.'],['Cherrapunji day trip','Nohkalikai Falls, Mawsmai Cave and Elephant Falls.'],['Shillong to Guwahati','Drive to the airport or station.']] },
  { id: 'tawang', name: 'Tawang and Sela Pass', places: ['arunachal','assam'], photo: 'tawang', from: 'Guwahati', price: [27500,32500,41500],
    route: [['Bhalukpong',1],['Dirang',1],['Tawang',2],['Bomdila',1],['Guwahati',1]],
    highlights: ['Tawang Monastery, the largest in India','Sela Pass and its lake at about 13,700 ft','War memorial and Madhuri Lake'],
    days: [['Guwahati to Bhalukpong','Pickup and drive to the Arunachal border.'],['Bhalukpong to Dirang','Climb through the forest by way of Bomdila.'],['Dirang to Tawang','Cross Sela Pass, with a stop at Jaswant Garh.'],['Tawang sightseeing','The monastery, the war memorial and Madhuri Lake, subject to permit and weather.'],['Tawang to Bomdila','Return over the Sela route.'],['Bomdila to Guwahati','Long drive back to the plains.'],['Departure','Transfer to Guwahati airport or station.']] },
  { id: 'shimla-manali', name: 'Shimla and Manali', places: ['himachal'], photo: 'manali', from: 'Chandigarh', price: [13500,16500,23500],
    route: [['Shimla',2],['Manali',3]],
    highlights: ['Solang Valley and Atal Tunnel','Kufri and the Shimla Ridge','Hadimba Temple in the cedar forest'],
    days: [['Chandigarh to Shimla','Pickup and drive into the hills. Evening on the Ridge.'],['Kufri and Shimla','Morning at Kufri, afternoon at Jakhu Temple and Mall Road.'],['Shimla to Manali','Full-day drive through the Kullu Valley.'],['Solang Valley','Solang, Atal Tunnel and Sissu when the road is open.'],['Manali sightseeing','Hadimba Temple, Vashisht springs and Old Manali.'],['Manali to Chandigarh','Return drive for your flight or train.']] },
  { id: 'kashmir', name: 'Kashmir Valley', places: ['kashmir'], photo: 'kashmir', from: 'Srinagar', price: [19500,24500,34500],
    route: [['Srinagar',1],['Gulmarg',1],['Pahalgam',2],['Srinagar houseboat',1]],
    highlights: ['A night on a Dal Lake houseboat','Gulmarg Gondola (ticket extra)','Betaab and Aru valleys near Pahalgam'],
    days: [['Arrive in Srinagar','Airport pickup, then Nishat and Shalimar gardens.'],['Srinagar to Gulmarg','Short drive to the meadow. Gondola ride if you have booked it.'],['Gulmarg to Pahalgam','Drive past saffron fields and Avantipura.'],['Pahalgam valleys','Aru, Betaab and Chandanwari by local cab.'],['Pahalgam to Srinagar','Evening shikara ride and a night on the houseboat.'],['Departure','Transfer to Srinagar airport.']] },
  { id: 'ladakh', name: 'Leh, Nubra and Pangong', places: ['ladakh'], photo: 'ladakh', from: 'Leh', price: [23500,28500,38500],
    route: [['Leh',3],['Nubra',1],['Pangong',1],['Leh',1]],
    highlights: ['Pangong Lake at sunrise','Khardung La and the Hunder dunes','A full rest day to get used to the height'],
    days: [['Arrive in Leh','Airport pickup and complete rest. Leh stands at about 11,500 ft.'],['Easy day in Leh','Shanti Stupa and Leh market in the evening.'],['Sham Valley','Magnetic Hill, the Indus and Zanskar confluence and Alchi.'],['Leh to Nubra','Over Khardung La to Diskit Monastery and the Hunder dunes.'],['Nubra to Pangong','Drive by the Shyok river to a camp by the lake.'],['Pangong to Leh','Return over Chang La with a stop at Thiksey.'],['Departure','Transfer to Leh airport.']] },
  { id: 'char-dham', name: 'Char Dham Yatra', places: ['uttarakhand'], photo: 'kedarnath', from: 'Haridwar', price: [28500,34500,46500],
    route: [['Barkot',2],['Uttarkashi',2],['Guptkashi',1],['Kedarnath',1],['Guptkashi',1],['Badrinath',1],['Rudraprayag',1]],
    highlights: ['All four dhams in one trip','A night at Kedarnath for morning darshan','Mana village near Badrinath'],
    days: [['Haridwar to Barkot','Morning pickup and drive by way of Mussoorie.'],['Yamunotri darshan','Drive to Janki Chatti and trek about 6 km each way. Pony and palki are paid locally.'],['Barkot to Uttarkashi','Drive and visit the Vishwanath temple.'],['Gangotri darshan','Day trip to Gangotri through Harsil.'],['Uttarkashi to Guptkashi','Full-day drive along the rivers.'],['Trek to Kedarnath','Shared jeep to Gaurikund, then a trek of about 16 km. Helicopter tickets are separate.'],['Kedarnath to Guptkashi','Morning darshan and trek down.'],['Guptkashi to Badrinath','Drive through Joshimath, evening aarti at the temple.'],['Badrinath to Rudraprayag','Mana village, then drive down the Alaknanda.'],['Rudraprayag to Haridwar','Stop at Devprayag and Rishikesh, then drop.']] },
  { id: 'rajasthan', name: 'Jaipur, Jodhpur and Udaipur', places: ['rajasthan'], photo: 'rajasthan', from: 'Jaipur', price: [15500,19500,29500],
    route: [['Jaipur',2],['Jodhpur',1],['Udaipur',2]],
    highlights: ['Amber Fort and Hawa Mahal','Mehrangarh Fort above the blue city','Boat ride on Lake Pichola'],
    days: [['Arrive in Jaipur','Pickup, then an evening in the old city bazaars.'],['Jaipur sightseeing','Amber Fort, City Palace, Jantar Mantar and Hawa Mahal.'],['Jaipur to Jodhpur','Drive by way of Pushkar.'],['Jodhpur to Udaipur','Mehrangarh Fort in the morning, Ranakpur temple on the way.'],['Udaipur sightseeing','City Palace, Saheliyon ki Bari and a boat on Lake Pichola.'],['Departure','Transfer to Udaipur airport or station.']] },
  { id: 'kerala', name: 'Kerala Hills and Backwaters', places: ['kerala'], photo: 'kerala', from: 'Kochi', price: [16500,20500,28500],
    route: [['Munnar',2],['Thekkady',1],['Alleppey houseboat',1],['Kochi',1]],
    highlights: ['A private-room night on a houseboat','Tea hills around Munnar','Spice garden walk at Thekkady'],
    days: [['Kochi to Munnar','Pickup and drive past Cheeyappara waterfall.'],['Munnar sightseeing','Eravikulam park, the tea museum and Mattupetty dam.'],['Munnar to Thekkady','Spice garden walk. Periyar boat ride is optional.'],['Thekkady to Alleppey','Board the houseboat at noon and cruise the backwaters.'],['Alleppey to Kochi','Fort Kochi, the Chinese fishing nets and Marine Drive.'],['Departure','Transfer to Kochi airport or station.']] },
  { id: 'goa', name: 'Goa Beach Break', places: ['goa'], photo: 'goa', from: 'Goa', price: [9500,12500,19500],
    route: [['Goa',3]],
    highlights: ['North and South Goa sightseeing days','Old Goa churches','A free evening to do nothing at all'],
    days: [['Arrive in Goa','Pickup from the airport or station and check in.'],['North Goa','Fort Aguada, Calangute, Baga and Anjuna.'],['South Goa','Old Goa churches, Mangeshi temple, Miramar and Dona Paula.'],['Departure','Transfer to the airport or station.']] },
];

const TIERS = ['Deluxe (3-star)', 'Super Deluxe (3-star plus)', 'Luxury (4-star)'];
const INCLUDED = ['Hotel stay on twin sharing', 'Daily breakfast and dinner', 'Private cab for transfers and sightseeing', 'Driver allowance, fuel, toll and parking'];
const EXCLUDED = ['Flights and trains', 'Entry tickets, safaris, permits and activity charges', 'Lunch and personal expenses', 'Anything not listed as included'];
