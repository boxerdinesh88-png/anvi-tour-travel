// Free-licence photos from Wikimedia Commons. Keep the credits: the licences require them (shown on credits.html).
// shortcut: images load from Wikimedia servers, copy them into img/ and change src before heavy traffic.
const PHOTOS = {
 "tsomgo": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Tsongmo_Lake_or_Changu_Lake_-_East_Sikkim.jpg/1280px-Tsongmo_Lake_or_Changu_Lake_-_East_Sikkim.jpg",
  "alt": "Tsomgo Lake, Sikkim",
  "by": "Indrajit Das",
  "lic": "CC BY 3.0",
  "licUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Tsongmo_Lake_or_Changu_Lake_-_East_Sikkim.jpg",
  "ar": 1.5
 },
 "darjeeling": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/DarjeelingTrainFruitshop_%282%29.jpg/1280px-DarjeelingTrainFruitshop_%282%29.jpg",
  "alt": "Toy train at Darjeeling",
  "by": "Arne Hückelheim",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:DarjeelingTrainFruitshop_(2).jpg",
  "ar": 1.53
 },
 "meghalaya": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/NohKaLikai_Falls_V2_Wiki.jpg/1280px-NohKaLikai_Falls_V2_Wiki.jpg",
  "alt": "Nohkalikai Falls, Cherrapunji",
  "by": "Vikramjit Kakati",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:NohKaLikai_Falls_V2_Wiki.jpg",
  "ar": 1.3
 },
 "tawang": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/The_buddist_monastry.jpg/1280px-The_buddist_monastry.jpg",
  "alt": "Tawang Monastery, Arunachal Pradesh",
  "by": "Kthatapalli",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:The_buddist_monastry.jpg",
  "ar": 1.5
 },
 "kaziranga": {
  "pos": "18% 50%",
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Beauty_of_Kaziranga_National_Park.jpg/1280px-Beauty_of_Kaziranga_National_Park.jpg",
  "alt": "Rhino in Kaziranga, Assam",
  "by": "Diganta Talukdar",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Beauty_of_Kaziranga_National_Park.jpg",
  "ar": 1.5
 },
 "kashmir": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Dal_Lake_Hazratbal_Srinagar.jpg/1280px-Dal_Lake_Hazratbal_Srinagar.jpg",
  "alt": "Boats on Dal Lake, Srinagar",
  "by": "Suhail Skindar Sofi",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Dal_Lake_Hazratbal_Srinagar.jpg",
  "ar": 1.5
 },
 "kedarnath": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Kedarnath_Temple_in_Rainy_season.jpg/1280px-Kedarnath_Temple_in_Rainy_season.jpg",
  "alt": "Kedarnath Temple, Uttarakhand",
  "by": "Shivam Kumar 766",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Kedarnath_Temple_in_Rainy_season.jpg",
  "ar": 1.29
 },
 "rajasthan": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/1280px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
  "alt": "Hawa Mahal, Jaipur",
  "by": "Chainwit.",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg",
  "ar": 1.33
 },
 "kerala": {
  "pos": "32% 50%",
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Alappuzha_Boat_Beauty_W.jpg/1280px-Alappuzha_Boat_Beauty_W.jpg",
  "alt": "Houseboat near Alleppey, Kerala",
  "by": "Augustus Binu",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Alappuzha_Boat_Beauty_W.jpg",
  "ar": 1.51
 },
 "goa": {
  "pos": "80% 50%",
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/BeachFun.jpg/1280px-BeachFun.jpg",
  "alt": "A beach in Goa",
  "by": "Sam 8393",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:BeachFun.jpg",
  "ar": 1.78
 },
 "ladakh": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Road_Padum_Zanskar_Range_Jun24_A7CR_00818.jpg/1280px-Road_Padum_Zanskar_Range_Jun24_A7CR_00818.jpg",
  "alt": "Mountains of Ladakh",
  "by": "Timothy A. Gonsalves",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Road_Padum_Zanskar_Range_Jun24_A7CR_00818.jpg",
  "ar": 1.5
 },
 "manali": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Manali_City.jpg/1280px-Manali_City.jpg",
  "alt": "Manali under snow, Himachal Pradesh",
  "by": "Neerajsinghazm",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Manali_City.jpg",
  "ar": 1.54
 },
 "dawki": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Umngot_river%2C_Dawki.jpg/1280px-Umngot_river%2C_Dawki.jpg",
  "alt": "Boat at Dawki, Meghalaya",
  "by": "Vikramjit Kakati",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Umngot_river,_Dawki.jpg",
  "ar": 1.5
 },
 "rootbridge": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Living_root_bridges%2C_Nongriat_village%2C_Meghalaya2.jpg/1280px-Living_root_bridges%2C_Nongriat_village%2C_Meghalaya2.jpg",
  "alt": "Living root bridge, Meghalaya",
  "by": "Arshiya Urveeja Bose",
  "lic": "CC BY 2.0",
  "licUrl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Living_root_bridges,_Nongriat_village,_Meghalaya2.jpg",
  "ar": 1.5
 },
 "sela": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Tawang_Gate.jpg/1280px-Tawang_Gate.jpg",
  "alt": "Sela Pass, Arunachal Pradesh",
  "by": "Dhrubazaanphotography",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Tawang_Gate.jpg",
  "ar": 1.51
 },
 "rumtek": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Rumtek_Monastery_alias_Dharma_Chakra_Centre_near_Gangtok%2C_East_Sikkim_09.jpg/1280px-Rumtek_Monastery_alias_Dharma_Chakra_Centre_near_Gangtok%2C_East_Sikkim_09.jpg",
  "alt": "Rumtek Monastery, Sikkim",
  "by": "Anjan Kumar Kundu",
  "lic": "CC BY 4.0",
  "licUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Rumtek_Monastery_alias_Dharma_Chakra_Centre_near_Gangtok,_East_Sikkim_09.jpg",
  "ar": 1.5
 },
 "shimla": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg/1280px-Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg",
  "alt": "Shimla, Himachal Pradesh",
  "by": "Navneet Sharma",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Landscape_of_Shimla_,_Himachal_Pradesh.jpg",
  "ar": 1.5
 },
 "hidimba": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Hidimba_Devi_Temple_-_North-east_View_-_Manali_2014-05-11_2648-2649.TIF/lossy-page1-1280px-Hidimba_Devi_Temple_-_North-east_View_-_Manali_2014-05-11_2648-2649.TIF.jpg",
  "alt": "Hadimba Temple, Manali",
  "by": "Biswarup Ganguly",
  "lic": "CC BY 3.0",
  "licUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Hidimba_Devi_Temple_-_North-east_View_-_Manali_2014-05-11_2648-2649.TIF",
  "ar": 1.17
 },
 "gulmarg": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Ancient_Temple%2C_Gulmarg.jpg/1280px-Ancient_Temple%2C_Gulmarg.jpg",
  "alt": "Gulmarg, Kashmir",
  "by": "Anurag Kumar",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Ancient_Temple,_Gulmarg.jpg",
  "ar": 1.5
 },
 "badrinath": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Badrinath_Temple_%2C_Uttarakhand.jpg/1280px-Badrinath_Temple_%2C_Uttarakhand.jpg",
  "alt": "Badrinath Temple, Uttarakhand",
  "by": "Anubha khare",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Badrinath_Temple_,_Uttarakhand.jpg",
  "ar": 1.33
 },
 "nubra": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/5_Nubra_valley.jpg/1280px-5_Nubra_valley.jpg",
  "alt": "Nubra Valley, Ladakh",
  "by": "Addy6697",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:5_Nubra_valley.jpg",
  "ar": 1.5
 },
 "pichola": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Udaipur_Lake_Palace.jpg/1280px-Udaipur_Lake_Palace.jpg",
  "alt": "Lake Palace, Udaipur",
  "by": "Flicka",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Udaipur_Lake_Palace.jpg",
  "ar": 1.5
 },
 "palolem": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Palolem_Beach%2C_South_Goa.jpg/1280px-Palolem_Beach%2C_South_Goa.jpg",
  "alt": "Palolem Beach, Goa",
  "by": "iMahesh",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Palolem_Beach,_South_Goa.jpg",
  "ar": 1.78
 },
 "gurudongmar": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Gurudongmar_Lake_Sikkim%2C_India_%28edit%29.jpg/1280px-Gurudongmar_Lake_Sikkim%2C_India_%28edit%29.jpg",
  "alt": "Gurudongmar Lake, Sikkim",
  "by": "Original: Yoghya Derivative work: UnpetitproleX",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Gurudongmar_Lake_Sikkim,_India_(edit).jpg",
  "ar": 1.5
 },
 "thikse": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Thikse_Monastery_.jpg/1280px-Thikse_Monastery_.jpg",
  "alt": "Thiksey Monastery, Ladakh",
  "by": "Aksveer",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Thikse_Monastery_.jpg",
  "ar": 1.5
 },
 "amber": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/20191219_Fort_Amber%2C_Amer%2C_Jaipur_0955_9481.jpg/1280px-20191219_Fort_Amber%2C_Amer%2C_Jaipur_0955_9481.jpg",
  "alt": "Amber Fort, Jaipur",
  "by": "Jakub Hałun",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:20191219_Fort_Amber,_Amer,_Jaipur_0955_9481.jpg",
  "ar": 1.1
 },
 "pahalgam": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/LiddarRiverJhelum.jpeg/1280px-LiddarRiverJhelum.jpeg",
  "alt": "River at Pahalgam, Kashmir",
  "by": "Wikimedia Commons contributor",
  "lic": "CC0",
  "licUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:LiddarRiverJhelum.jpeg",
  "ar": 1.33
 },
 "betaab": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Betaab_Valley.jpg/1280px-Betaab_Valley.jpg",
  "alt": "Betaab Valley, Kashmir",
  "by": "Nandanupadhyay",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Betaab_Valley.jpg",
  "ar": 1.5
 },
 "rhino": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/7/77/Great-Indian-one-horned-rhinoceros-at-Kaziranga-national-park-in-Assam-India.jpg",
  "alt": "One-horned rhino, Kaziranga",
  "by": "Mayank1704",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Great-Indian-one-horned-rhinoceros-at-Kaziranga-national-park-in-Assam-India.jpg",
  "ar": 1.56
 },
 "batasia": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Batasia_Loop_War_Memorial_with_Kanchanjunga.jpg/1280px-Batasia_Loop_War_Memorial_with_Kanchanjunga.jpg",
  "alt": "Batasia Loop, Darjeeling",
  "by": "Shuvankar Sarkar",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Batasia_Loop_War_Memorial_with_Kanchanjunga.jpg",
  "ar": 1.21
 },
 "kangchenjunga": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Kangchenjunga_PangPema.JPG/1280px-Kangchenjunga_PangPema.JPG",
  "alt": "Kangchenjunga",
  "by": "Tomabarker",
  "lic": "CC BY 3.0",
  "licUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Kangchenjunga_PangPema.JPG",
  "ar": 1.78
 },
 "lachung": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Lachung_Town.jpg/1280px-Lachung_Town.jpg",
  "alt": "Lachung, North Sikkim",
  "by": "Indrajit Das",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Lachung_Town.jpg",
  "ar": 1.5
 },
 "yumthang": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Yumthang_valley%2C_Lachung_Sikkim_India_2012.jpg",
  "alt": "Yumthang Valley, North Sikkim",
  "by": "Joginder Pathak",
  "lic": "CC BY-SA 2.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Yumthang_valley,_Lachung_Sikkim_India_2012.jpg",
  "ar": 1.33
 },
 "umiam": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Umiam_Lake_-_by_Vikramjit_Kakati.png",
  "alt": "Umiam Lake, Meghalaya",
  "by": "Vikramjit Kakati",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Umiam_Lake_-_by_Vikramjit_Kakati.png",
  "ar": 2.37
 },
 "tawanggate": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/9/92/TawangMonastery.jpg",
  "alt": "Tawang Monastery from the town",
  "by": "Rumelade",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:TawangMonastery.jpg",
  "ar": 1.54
 },
 "solang": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Solang_Valley_%2CManali%2C_Himachal_Pardes%2C_India.JPG/1280px-Solang_Valley_%2CManali%2C_Himachal_Pardes%2C_India.JPG",
  "alt": "Solang Valley, Manali",
  "by": "Harvinder Chandigarh",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Solang_Valley_,Manali,_Himachal_Pardes,_India.JPG",
  "ar": 1.33
 },
 "diskit": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Diskit_Gompa_2.jpg/1280px-Diskit_Gompa_2.jpg",
  "alt": "Diskit Monastery, Nubra",
  "by": "KennyOMG",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Diskit_Gompa_2.jpg",
  "ar": 2.86
 },
 "munnar": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Munnar_Overview.jpg/1280px-Munnar_Overview.jpg",
  "alt": "Munnar, Kerala",
  "by": "Kondephy",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Munnar_Overview.jpg",
  "ar": 1.5
 },
 "mehrangarh": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Mehrangarh_Fort_sanhita.jpg",
  "alt": "Mehrangarh Fort, Jodhpur",
  "by": "Sanhitasinha",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mehrangarh_Fort_sanhita.jpg",
  "ar": 1.5
 },
 "udaipur": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Udaipur_City_Palace.jpg/1280px-Udaipur_City_Palace.jpg",
  "alt": "City Palace, Udaipur",
  "by": "Henrik Bennetsen",
  "lic": "CC BY-SA 2.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Udaipur_City_Palace.jpg",
  "ar": 1.38
 },
 "havelock": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Havelock%2C_Andaman_%26_Nicobar_Islands.JPG/1280px-Havelock%2C_Andaman_%26_Nicobar_Islands.JPG",
  "alt": "Havelock Island, Andaman",
  "by": "Dr",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Havelock,_Andaman_%26_Nicobar_Islands.JPG",
  "ar": 1.33
 },
 "radhanagar": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Radha_Nagar_beach%2C_Havelock_Island%2C_Andamn%2C_India-_Sun_set_view.jpg/1280px-Radha_Nagar_beach%2C_Havelock_Island%2C_Andamn%2C_India-_Sun_set_view.jpg",
  "alt": "Sunset at Radhanagar Beach, Andaman",
  "by": "Harvinder Chandigarh",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Radha_Nagar_beach,_Havelock_Island,_Andamn,_India-_Sun_set_view.jpg",
  "ar": 1.33
 },
 "neil": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Keshet_neal_island_india.jpg/1280px-Keshet_neal_island_india.jpg",
  "alt": "Natural rock bridge, Neil Island",
  "by": "Dorhodor",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Keshet_neal_island_india.jpg",
  "ar": 1.33
 },
 "cellular": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Front_View_of_Cellular_Jail%2C_Port_Blair.JPG/1280px-Front_View_of_Cellular_Jail%2C_Port_Blair.JPG",
  "alt": "Cellular Jail, Port Blair",
  "by": "Jomesh",
  "lic": "CC BY 3.0",
  "licUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Front_View_of_Cellular_Jail,_Port_Blair.JPG",
  "ar": 1.49
 },
 "somnath": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Somanath_mandir_%28cropped%29.jpg/1280px-Somanath_mandir_%28cropped%29.jpg",
  "alt": "Somnath Temple, Gujarat",
  "by": "B",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Somanath_mandir_(cropped).jpg",
  "ar": 1.27
 },
 "dwarka": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Dwarakadheesh_Temple%2C_2014.jpg",
  "alt": "Dwarkadhish Temple, Dwarka",
  "by": "Vishnupranay.k",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Dwarakadheesh_Temple,_2014.jpg",
  "ar": 1.33
 },
 "lion": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Lions.Gir5_%28cropped%29.jpg/1280px-Lions.Gir5_%28cropped%29.jpg",
  "alt": "Asiatic lion, Gir",
  "by": "0720reemagupta",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Lions.Gir5_(cropped).jpg",
  "ar": 1.37
 },
 "meenakshi": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg/1280px-An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg",
  "alt": "Madurai from the Meenakshi Temple",
  "by": "எஸ்ஸார்",
  "lic": "CC BY 3.0",
  "licUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg",
  "ar": 3.05
 },
 "pamban": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Pamban_Bridge_Train_Passing.jpg/1280px-Pamban_Bridge_Train_Passing.jpg",
  "alt": "Pamban Bridge, Rameswaram",
  "by": "Shaswat Nimesh",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Pamban_Bridge_Train_Passing.jpg",
  "ar": 1.58
 },
 "kanyakumari": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Vivekananda_Rock_Memorial%2C_Kanyakumari.jpg/1280px-Vivekananda_Rock_Memorial%2C_Kanyakumari.jpg",
  "alt": "Kanyakumari, Tamil Nadu",
  "by": "Ravivg5",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Vivekananda_Rock_Memorial,_Kanyakumari.jpg",
  "ar": 1.5
 },
 "vivekananda": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/RockMemorial.jpg/1280px-RockMemorial.jpg",
  "alt": "Vivekananda Rock, Kanyakumari",
  "by": "Gan13166",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:RockMemorial.jpg",
  "ar": 1.33
 },
 "hampi": {
  "pos": "86% 50%",
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg/1280px-Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg",
  "alt": "Virupaksha Temple, Hampi",
  "by": "iMahesh",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Wide_angle_of_Galigopuram_of_Virupaksha_Temple,_Hampi_(04)_(cropped).jpg",
  "ar": 2
 },
 "coorg": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Tadiandamol_Valley%2C_Western_Ghats.jpg/1280px-Tadiandamol_Valley%2C_Western_Ghats.jpg",
  "alt": "Hills of Coorg, Karnataka",
  "by": "Jyotirmoy",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Tadiandamol_Valley,_Western_Ghats.jpg",
  "ar": 1.5
 },
 "bibi": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Bibi_ka_Maqbara%2C_Aurangabad%2C_Maharashtra_03.jpg/1280px-Bibi_ka_Maqbara%2C_Aurangabad%2C_Maharashtra_03.jpg",
  "alt": "Bibi Ka Maqbara, Maharashtra",
  "by": "Rohit Sharma",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Bibi_ka_Maqbara,_Aurangabad,_Maharashtra_03.jpg",
  "ar": 1.5
 },
 "ajanta": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Ajanta_%2863%29.jpg",
  "alt": "Ajanta Caves, Maharashtra",
  "by": "Soman",
  "lic": "CC BY 2.5",
  "licUrl": "https://creativecommons.org/licenses/by/2.5",
  "page": "https://commons.wikimedia.org/wiki/File:Ajanta_(63).jpg",
  "ar": 1.33
 },
 "charminar": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Charminar_Hyderabad_1.jpg/1280px-Charminar_Hyderabad_1.jpg",
  "alt": "Charminar, Hyderabad",
  "by": "DidierTais",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Charminar_Hyderabad_1.jpg",
  "ar": 0.71
 },
 "golconda": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Golconda_Fort_005.jpg/1280px-Golconda_Fort_005.jpg",
  "alt": "Golconda Fort, Hyderabad",
  "by": "Bernard Gagnon",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Golconda_Fort_005.jpg",
  "ar": 1.6
 },
 "chowmahalla": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Chowmahalla_Palace_01.jpg/1280px-Chowmahalla_Palace_01.jpg",
  "alt": "Chowmahalla Palace, Hyderabad",
  "by": "Bernard Gagnon",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Chowmahalla_Palace_01.jpg",
  "ar": 1.5
 },
 "taj": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/1280px-Taj_Mahal_%28Edited%29.jpeg",
  "alt": "Taj Mahal, Agra",
  "by": "Yann; edited by Jim Carter",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Taj_Mahal_(Edited).jpeg",
  "ar": 1.52
 },
 "agrafort": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Agra_Fort_2.jpg/1280px-Agra_Fort_2.jpg",
  "alt": "Agra Fort",
  "by": "Argha1812",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Agra_Fort_2.jpg",
  "ar": 1.5
 },
 "varanasi": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Dasaswamedh_ghat-varanasi_india-andres_larin.jpg/1280px-Dasaswamedh_ghat-varanasi_india-andres_larin.jpg",
  "alt": "Ghats of Varanasi",
  "by": "Saaremees",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Dasaswamedh_ghat-varanasi_india-andres_larin.jpg",
  "ar": 1.34
 },
 "khajuraho": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/1_Khajuraho.jpg/1280px-1_Khajuraho.jpg",
  "alt": "Khajuraho temples, Madhya Pradesh",
  "by": "PLBechly",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:1_Khajuraho.jpg",
  "ar": 1.43
 },
 "kandariya": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Khajuraho.KandariyaMahadeva.jpg/1280px-Khajuraho.KandariyaMahadeva.jpg",
  "alt": "Kandariya Mahadeva Temple, Khajuraho",
  "by": "China Crisis",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Khajuraho.KandariyaMahadeva.jpg",
  "ar": 1.33
 },
 "tiger": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Tigress_in_Bandhavgarh_NP.jpg/1280px-Tigress_in_Bandhavgarh_NP.jpg",
  "alt": "Tiger in Bandhavgarh",
  "by": "Archith",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Tigress_in_Bandhavgarh_NP.jpg",
  "ar": 2.66
 },
 "goldentemple": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/The_Golden_Temple_of_Amrithsar_7.jpg/1280px-The_Golden_Temple_of_Amrithsar_7.jpg",
  "alt": "Golden Temple, Amritsar",
  "by": "Shagil Kannur",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:The_Golden_Temple_of_Amrithsar_7.jpg",
  "ar": 1.5
 },
 "konark": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Konarka_Temple.jpg/1280px-Konarka_Temple.jpg",
  "alt": "Sun Temple, Konark",
  "by": "Subham9423",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Konarka_Temple.jpg",
  "ar": 1.5
 },
 "jagannath": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Shri_Jagannath_temple.jpg/1280px-Shri_Jagannath_temple.jpg",
  "alt": "Jagannath Temple, Puri",
  "by": "Prachites",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Shri_Jagannath_temple.jpg",
  "ar": 1.58
 },
 "chilika": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/9/94/Birds_eyeview_of_Chilika_Lake.jpg",
  "alt": "Chilika Lake, Odisha",
  "by": "Government of Odisha",
  "lic": "CC BY 4.0",
  "licUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Birds_eyeview_of_Chilika_Lake.jpg",
  "ar": 1.78
 },
 "khonoma": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/View_of_Khonoma_%282024%29.jpg/1280px-View_of_Khonoma_%282024%29.jpg",
  "alt": "Khonoma village, Nagaland",
  "by": "Ly.n0m",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:View_of_Khonoma_(2024).jpg",
  "ar": 1.33
 },
 "kohima": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Kohima_skyline_from_Bara_Basti_%282024%29.jpg/1280px-Kohima_skyline_from_Bara_Basti_%282024%29.jpg",
  "alt": "Kohima, Nagaland",
  "by": "Ly.n0m",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Kohima_skyline_from_Bara_Basti_(2024).jpg",
  "ar": 1.78
 },
 "indiagate": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/India_Gate_%28All_India_War_Memorial%29.jpg/1280px-India_Gate_%28All_India_War_Memorial%29.jpg",
  "alt": "India Gate, Delhi",
  "by": "Quintin Soloviev",
  "lic": "CC BY 4.0",
  "licUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:India_Gate_(All_India_War_Memorial).jpg",
  "ar": 0.8
 },
 "redfort": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Delhi_fort.jpg/1280px-Delhi_fort.jpg",
  "alt": "Red Fort, Delhi",
  "by": "PerSona77",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Delhi_fort.jpg",
  "ar": 2.18
 },
 "qutb": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Qutb_Minar_2022.jpg/1280px-Qutb_Minar_2022.jpg",
  "alt": "Qutb Minar, Delhi",
  "by": "Wasir kasab",
  "lic": "CC BY 4.0",
  "licUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Qutb_Minar_2022.jpg",
  "ar": 0.66
 },
 "dzukou": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Breathtaking_beauty_of_Dzukou_Valley_in_Manipur-Nagaland_border_%28edit%29.jpg/1280px-Breathtaking_beauty_of_Dzukou_Valley_in_Manipur-Nagaland_border_%28edit%29.jpg",
  "alt": "Dzükou Valley, Nagaland",
  "by": "Samudra Bikash Hazarika",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Breathtaking_beauty_of_Dzukou_Valley_in_Manipur-Nagaland_border_(edit).jpg",
  "ar": 1.78
 },
 "gangotri": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Gangotri_%28ganga_river%29.jpg/1280px-Gangotri_%28ganga_river%29.jpg",
  "alt": "Gangotri, Uttarakhand",
  "by": "Dhwani Shree",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Gangotri_(ganga_river).jpg",
  "ar": 1.5
 },
 "yamunotri": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Yamunotri_temple_and_ashram.jpg/1280px-Yamunotri_temple_and_ashram.jpg",
  "alt": "Yamunotri, Uttarakhand",
  "by": "Atarax42",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Yamunotri_temple_and_ashram.jpg",
  "ar": 1.33
 },
 "bomjesus": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Front_Elevation_of_Basilica_of_Bom_Jesus.jpg/1280px-Front_Elevation_of_Basilica_of_Bom_Jesus.jpg",
  "alt": "Basilica of Bom Jesus, Goa",
  "by": "iMahesh",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Front_Elevation_of_Basilica_of_Bom_Jesus.jpg",
  "ar": 1.41
 },
 "aguada": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Fort_aguada.jpg",
  "alt": "Fort Aguada, Goa",
  "by": "Nanasur",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Fort_aguada.jpg",
  "ar": 1.33
 },
 "donapaula": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Fishing_Boats_anchored_at_Dona_Paula_%2C_Goa.jpg/1280px-Fishing_Boats_anchored_at_Dona_Paula_%2C_Goa.jpg",
  "alt": "Dona Paula, Goa",
  "by": "SahilSahadevan",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Fishing_Boats_anchored_at_Dona_Paula_,_Goa.jpg",
  "ar": 1.77
 },
 "periyar": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/6/67/Periyar_backdrop.jpg",
  "alt": "Elephants at Periyar, Thekkady",
  "by": "AmAnand",
  "lic": "CC0",
  "licUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Periyar_backdrop.jpg",
  "ar": 1.59
 },
 "kochi": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Kochi%2C_Fishing_nets_at_sunset%2C_Kerala%2C_India.jpg/1280px-Kochi%2C_Fishing_nets_at_sunset%2C_Kerala%2C_India.jpg",
  "alt": "Chinese fishing nets, Fort Kochi",
  "by": "Vyacheslav Argenberg",
  "lic": "CC BY 4.0",
  "licUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Kochi,_Fishing_nets_at_sunset,_Kerala,_India.jpg",
  "ar": 1.5
 },
 "eravikulam": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Eravikulam_National_Park_%2849444006652%29.jpg/1280px-Eravikulam_National_Park_%2849444006652%29.jpg",
  "alt": "Eravikulam National Park, Munnar",
  "by": "Mike Prince from Bangalore, India",
  "lic": "CC BY 2.0",
  "licUrl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Eravikulam_National_Park_(49444006652).jpg",
  "ar": 1.51
 },
 "namdroling": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Namrodoling_Monastery_Bylakuppe2.jpg/1280px-Namrodoling_Monastery_Bylakuppe2.jpg",
  "alt": "Namdroling Monastery, Coorg",
  "by": "Vinayaraj",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Namrodoling_Monastery_Bylakuppe2.jpg",
  "ar": 1.18
 },
 "abbey": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Abbey_Falls_New.jpg/1280px-Abbey_Falls_New.jpg",
  "alt": "Abbey Falls, Coorg",
  "by": "Santhoshkumar Sugumar",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Abbey_Falls_New.jpg",
  "ar": 1.78
 },
 "sarnath": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Ancient_Buddhist_monasteries_near_Dhamekh_Stupa_Monument_Site%2C_Sarnath.jpg/1280px-Ancient_Buddhist_monasteries_near_Dhamekh_Stupa_Monument_Site%2C_Sarnath.jpg",
  "alt": "Sarnath, near Varanasi",
  "by": "Yusuke Kawasaki",
  "lic": "CC BY 2.0",
  "licUrl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Ancient_Buddhist_monasteries_near_Dhamekh_Stupa_Monument_Site,_Sarnath.jpg",
  "ar": 1.33
 },
 "rammandir": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Shri_Ram_Janambhoomi_Mandir%2C_Ayodhya_Dham.jpg/1280px-Shri_Ram_Janambhoomi_Mandir%2C_Ayodhya_Dham.jpg",
  "alt": "Ram Mandir, Ayodhya",
  "by": "Prime Ministers Office",
  "lic": "GODL-India",
  "licUrl": "https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf",
  "page": "https://commons.wikimedia.org/wiki/File:Shri_Ram_Janambhoomi_Mandir,_Ayodhya_Dham.jpg",
  "ar": 1.32
 },
 "sangam": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/NorthIndiaCircuit_250.jpg/1280px-NorthIndiaCircuit_250.jpg",
  "alt": "Triveni Sangam, Prayagraj",
  "by": "L1CENSET0K1LL",
  "lic": "Public domain",
  "licUrl": "https://commons.wikimedia.org/wiki/File:NorthIndiaCircuit_250.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:NorthIndiaCircuit_250.jpg",
  "ar": 1.33
 },
 "jallianwala": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Jallianwala_Bagh%2C_Amritsar_01.jpg/1280px-Jallianwala_Bagh%2C_Amritsar_01.jpg",
  "alt": "Jallianwala Bagh, Amritsar",
  "by": "Bernard Gagnon",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Jallianwala_Bagh,_Amritsar_01.jpg",
  "ar": 1.5
 },
 "attari": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/The_SAARC_Car_Rally_2007_being_welcomed_by_traditional_Drummers_at_the_Wagah_Border_on_March_28%2C_2007.jpg/1280px-The_SAARC_Car_Rally_2007_being_welcomed_by_traditional_Drummers_at_the_Wagah_Border_on_March_28%2C_2007.jpg",
  "alt": "Border gate near Amritsar",
  "by": "Ministry of External Affairs",
  "lic": "GODL-India",
  "licUrl": "https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf",
  "page": "https://commons.wikimedia.org/wiki/File:The_SAARC_Car_Rally_2007_being_welcomed_by_traditional_Drummers_at_the_Wagah_Border_on_March_28,_2007.jpg",
  "ar": 1.49
 },
 "partition": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Amritsar_9125.jpg/1280px-Amritsar_9125.jpg",
  "alt": "Partition Museum, Amritsar",
  "by": "Vengolis",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Amritsar_9125.jpg",
  "ar": 1.5
 },
 "fatehpur": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Fatehput_Sikiri_Buland_Darwaza_gate_2010.jpg/1280px-Fatehput_Sikiri_Buland_Darwaza_gate_2010.jpg",
  "alt": "Fatehpur Sikri, near Agra",
  "by": "Marcin Białek",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Fatehput_Sikiri_Buland_Darwaza_gate_2010.jpg",
  "ar": 1.16
 },
 "khandagiri": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Khandagari_and_Udaygiri_featured_image.jpg/1280px-Khandagari_and_Udaygiri_featured_image.jpg",
  "alt": "Khandagiri and Udayagiri Caves, Bhubaneswar",
  "by": "Government of Odisha",
  "lic": "CC BY 4.0",
  "licUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Khandagari_and_Udaygiri_featured_image.jpg",
  "ar": 2.1
 },
 "lingaraj": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Lingaraj_Temple_%2C_Bhubaneswar.jpg/1280px-Lingaraj_Temple_%2C_Bhubaneswar.jpg",
  "alt": "Lingaraj Temple, Bhubaneswar",
  "by": "Satyakam Parthasarathy",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Lingaraj_Temple_,_Bhubaneswar.jpg",
  "ar": 0.75
 },
 "daulatabad": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Daulatabad_Fort_a_view.JPG/1280px-Daulatabad_Fort_a_view.JPG",
  "alt": "Daulatabad Fort, Maharashtra",
  "by": "Aak.jain54",
  "lic": "Public domain",
  "licUrl": "https://commons.wikimedia.org/wiki/File:Daulatabad_Fort_a_view.JPG",
  "page": "https://commons.wikimedia.org/wiki/File:Daulatabad_Fort_a_view.JPG",
  "ar": 1.67
 },
 "grishneshwar": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Grishneshwar_temple_in_Aurangabad_district.jpg/1280px-Grishneshwar_temple_in_Aurangabad_district.jpg",
  "alt": "Grishneshwar Temple, Ellora",
  "by": "Rashmi.parab",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Grishneshwar_temple_in_Aurangabad_district.jpg",
  "ar": 1.33
 },
 "bhedaghat": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Bhedaghat_Jbp.jpg/1280px-Bhedaghat_Jbp.jpg",
  "alt": "Marble rocks at Bhedaghat, Jabalpur",
  "by": "Aksveer",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Bhedaghat_Jbp.jpg",
  "ar": 1.5
 },
 "salarjung": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Salar_Jung_Museum%2C_Hyderabad%2C_India.jpg/1280px-Salar_Jung_Museum%2C_Hyderabad%2C_India.jpg",
  "alt": "Salar Jung Museum, Hyderabad",
  "by": "Omer123hussain",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Salar_Jung_Museum,_Hyderabad,_India.jpg",
  "ar": 1.64
 },
 "shantistupa": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Leh%2C_Shanti_Stupa%2C_Ladakh%2C_India.jpg/1280px-Leh%2C_Shanti_Stupa%2C_Ladakh%2C_India.jpg",
  "alt": "Shanti Stupa, Leh",
  "by": "Vyacheslav Argenberg",
  "lic": "CC BY 4.0",
  "licUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Leh,_Shanti_Stupa,_Ladakh,_India.jpg",
  "ar": 0.67
 },
 "rameswaram": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Rameswaram_Morning.jpg/1280px-Rameswaram_Morning.jpg",
  "alt": "Rameswaram, Tamil Nadu",
  "by": "Prasanth C7",
  "lic": "CC0",
  "licUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Rameswaram_Morning.jpg",
  "ar": 1.34
 },
 "warcemetery": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Cemetery_with_kohima.jpeg/1280px-Cemetery_with_kohima.jpeg",
  "alt": "Kohima War Cemetery",
  "by": "PP Yoonus",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Cemetery_with_kohima.jpeg",
  "ar": 1.33
 },
 "kisama": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Kisama_main_arena_Hornbill_Festival_2019.jpg/1280px-Kisama_main_arena_Hornbill_Festival_2019.jpg",
  "alt": "Kisama Heritage Village, Nagaland",
  "by": "Aravind Manickam",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Kisama_main_arena_Hornbill_Festival_2019.jpg",
  "ar": 1.33
 },
 "ranakpur": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/8/86/Chaumukha_Jain_temple_at_Ranakpur_in_Aravalli_range_near_Udaipur_Rajasthan_India.jpg",
  "alt": "Ranakpur Jain Temple, Rajasthan",
  "by": "Nagarjun Kandukuru",
  "lic": "CC BY 2.0",
  "licUrl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Chaumukha_Jain_temple_at_Ranakpur_in_Aravalli_range_near_Udaipur_Rajasthan_India.jpg",
  "ar": 1.6
 },
 "elephantfalls": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/3/36/Elephant_Falls_Meghalaya.jpg",
  "alt": "Elephant Falls, Shillong",
  "by": "Ishita Singh 015",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Elephant_Falls_Meghalaya.jpg",
  "ar": 1.78
 },
 "mallroad": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Mall_Road_Shimla_1.jpg/1280px-Mall_Road_Shimla_1.jpg",
  "alt": "Mall Road, Shimla",
  "by": "Virusism",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mall_Road_Shimla_1.jpg",
  "ar": 1.67
 },
 "shalimar": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Shalimar_Bagh_1.jpg/1280px-Shalimar_Bagh_1.jpg",
  "alt": "Shalimar Bagh, Srinagar",
  "by": "ANSAR AHMAD",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Shalimar_Bagh_1.jpg",
  "ar": 1.78
 }
};
