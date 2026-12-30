// Free-licence photos from Wikimedia Commons. Keep the credits: the licences require them (shown on gallery.html).
// shortcut: images load from Wikimedia servers, copy them into img/ and change src before heavy traffic.
const PHOTOS = {
 "tsomgo": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Tsongmo_Lake_or_Changu_Lake_-_East_Sikkim.jpg/1280px-Tsongmo_Lake_or_Changu_Lake_-_East_Sikkim.jpg",
  "alt": "Tsomgo Lake, Sikkim",
  "by": "Indrajit Das",
  "lic": "CC BY 3.0",
  "licUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Tsongmo_Lake_or_Changu_Lake_-_East_Sikkim.jpg"
 },
 "darjeeling": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/DarjeelingTrainFruitshop_%282%29.jpg/1280px-DarjeelingTrainFruitshop_%282%29.jpg",
  "alt": "Toy train at Darjeeling",
  "by": "Arne Hückelheim",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:DarjeelingTrainFruitshop_(2).jpg"
 },
 "meghalaya": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/NohKaLikai_Falls_V2_Wiki.jpg/1280px-NohKaLikai_Falls_V2_Wiki.jpg",
  "alt": "Nohkalikai Falls, Cherrapunji",
  "by": "Vikramjit Kakati",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:NohKaLikai_Falls_V2_Wiki.jpg"
 },
 "tawang": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/The_buddist_monastry.jpg/1280px-The_buddist_monastry.jpg",
  "alt": "Tawang Monastery, Arunachal Pradesh",
  "by": "Kthatapalli",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:The_buddist_monastry.jpg"
 },
 "kaziranga": {
  "pos": "18% 50%",
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Beauty_of_Kaziranga_National_Park.jpg/1280px-Beauty_of_Kaziranga_National_Park.jpg",
  "alt": "Rhino in Kaziranga, Assam",
  "by": "Diganta Talukdar",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Beauty_of_Kaziranga_National_Park.jpg"
 },
 "kashmir": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Dal_Lake_Hazratbal_Srinagar.jpg/1280px-Dal_Lake_Hazratbal_Srinagar.jpg",
  "alt": "Boats on Dal Lake, Srinagar",
  "by": "Suhail Skindar Sofi",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Dal_Lake_Hazratbal_Srinagar.jpg"
 },
 "kedarnath": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Kedarnath_Temple_in_Rainy_season.jpg/1280px-Kedarnath_Temple_in_Rainy_season.jpg",
  "alt": "Kedarnath Temple, Uttarakhand",
  "by": "Shivam Kumar 766",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Kedarnath_Temple_in_Rainy_season.jpg"
 },
 "rajasthan": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/1280px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
  "alt": "Hawa Mahal, Jaipur",
  "by": "Chainwit.",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg"
 },
 "kerala": {
  "pos": "32% 50%",
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Alappuzha_Boat_Beauty_W.jpg/1280px-Alappuzha_Boat_Beauty_W.jpg",
  "alt": "Houseboat near Alleppey, Kerala",
  "by": "Augustus Binu",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Alappuzha_Boat_Beauty_W.jpg"
 },
 "goa": {
  "pos": "80% 50%",
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/BeachFun.jpg/1280px-BeachFun.jpg",
  "alt": "A beach in Goa",
  "by": "Sam 8393",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:BeachFun.jpg"
 },
 "ladakh": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Road_Padum_Zanskar_Range_Jun24_A7CR_00818.jpg/1280px-Road_Padum_Zanskar_Range_Jun24_A7CR_00818.jpg",
  "alt": "Mountains of Ladakh",
  "by": "Timothy A. Gonsalves",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Road_Padum_Zanskar_Range_Jun24_A7CR_00818.jpg"
 },
 "manali": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Manali_City.jpg/1280px-Manali_City.jpg",
  "alt": "Manali under snow, Himachal Pradesh",
  "by": "Neerajsinghazm",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Manali_City.jpg"
 },
 "dawki": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Umngot_river%2C_Dawki.jpg/1280px-Umngot_river%2C_Dawki.jpg",
  "alt": "Boat at Dawki, Meghalaya",
  "by": "Vikramjit Kakati",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Umngot_river,_Dawki.jpg"
 },
 "rootbridge": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Living_root_bridges%2C_Nongriat_village%2C_Meghalaya2.jpg/1280px-Living_root_bridges%2C_Nongriat_village%2C_Meghalaya2.jpg",
  "alt": "Living root bridge, Meghalaya",
  "by": "Arshiya Urveeja Bose",
  "lic": "CC BY 2.0",
  "licUrl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Living_root_bridges,_Nongriat_village,_Meghalaya2.jpg"
 },
 "sela": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Tawang_Gate.jpg/1280px-Tawang_Gate.jpg",
  "alt": "Sela Pass, Arunachal Pradesh",
  "by": "Dhrubazaanphotography",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Tawang_Gate.jpg"
 },
 "rumtek": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Rumtek_Monastery_alias_Dharma_Chakra_Centre_near_Gangtok%2C_East_Sikkim_09.jpg/1280px-Rumtek_Monastery_alias_Dharma_Chakra_Centre_near_Gangtok%2C_East_Sikkim_09.jpg",
  "alt": "Rumtek Monastery, Sikkim",
  "by": "Anjan Kumar Kundu",
  "lic": "CC BY 4.0",
  "licUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Rumtek_Monastery_alias_Dharma_Chakra_Centre_near_Gangtok,_East_Sikkim_09.jpg"
 },
 "shimla": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg/1280px-Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg",
  "alt": "Shimla, Himachal Pradesh",
  "by": "Navneet Sharma",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Landscape_of_Shimla_,_Himachal_Pradesh.jpg"
 },
 "hidimba": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Hidimba_Devi_Temple_-_North-east_View_-_Manali_2014-05-11_2648-2649.TIF/lossy-page1-1280px-Hidimba_Devi_Temple_-_North-east_View_-_Manali_2014-05-11_2648-2649.TIF.jpg",
  "alt": "Hadimba Temple, Manali",
  "by": "Biswarup Ganguly",
  "lic": "CC BY 3.0",
  "licUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Hidimba_Devi_Temple_-_North-east_View_-_Manali_2014-05-11_2648-2649.TIF"
 },
 "gulmarg": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Ancient_Temple%2C_Gulmarg.jpg/1280px-Ancient_Temple%2C_Gulmarg.jpg",
  "alt": "Gulmarg, Kashmir",
  "by": "Anurag Kumar",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Ancient_Temple,_Gulmarg.jpg"
 },
 "badrinath": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Badrinath_Temple_%2C_Uttarakhand.jpg/1280px-Badrinath_Temple_%2C_Uttarakhand.jpg",
  "alt": "Badrinath Temple, Uttarakhand",
  "by": "Anubha khare",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Badrinath_Temple_,_Uttarakhand.jpg"
 },
 "nubra": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/5_Nubra_valley.jpg/1280px-5_Nubra_valley.jpg",
  "alt": "Nubra Valley, Ladakh",
  "by": "Addy6697",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:5_Nubra_valley.jpg"
 },
 "pichola": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Udaipur_Lake_Palace.jpg/1280px-Udaipur_Lake_Palace.jpg",
  "alt": "Lake Palace, Udaipur",
  "by": "Flicka",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Udaipur_Lake_Palace.jpg"
 }
};
