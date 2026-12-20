/* ============================================================
   Delhi NCR Metro Network — schematic data
   Coordinates live in a 3000 x 2000 virtual canvas.
   Shared station names across lines = interchange stations.
   ============================================================ */

const LINES = [

  /* ------------------------------ RED LINE ------------------------------ */
  {
    id: "red",
    name: "Red Line",
    color: "#F04E45",
    stations: [
      ["Rithala", 560, 300],
      ["Rohini West", 600, 328],
      ["Rohini East", 640, 356],
      ["Pitampura", 680, 384],
      ["Kohat Enclave", 720, 412],
      ["Netaji Subhash Place", 760, 440],
      ["Keshav Puram", 800, 468],
      ["Kanhaiya Nagar", 840, 496],
      ["Inderlok", 880, 540],
      ["Shastri Nagar", 920, 565],
      ["Pratap Nagar", 960, 582],
      ["Pulbangash", 1010, 592],
      ["Tis Hazari", 1070, 595],
      ["Kashmere Gate", 1200, 592],
      ["Shastri Park", 1260, 592],
      ["Seelampur", 1320, 592],
      ["Welcome", 1390, 592],
      ["Shahdara", 1450, 592],
      ["Mansarovar Park", 1510, 592],
      ["Jhilmil", 1570, 592],
      ["Dilshad Garden", 1630, 592],
      ["Shaheed Nagar", 1680, 570],
      ["Raj Bagh", 1730, 548],
      ["Major Mohit Sharma Rajendra Nagar", 1780, 526],
      ["Shyam Park", 1830, 504],
      ["Mohan Nagar", 1880, 482],
      ["Arthala", 1930, 460],
      ["Hindon River", 1980, 438],
      ["Shaheed Sthal (New Bus Adda)", 2030, 416]
    ]
  },

  /* ------------------------------ YELLOW LINE ------------------------------ */
  {
    id: "yellow",
    name: "Yellow Line",
    color: "#FFC72C",
    stations: [
      ["Samaypur Badli", 1200, 130],
      ["Rohini Sector 18-19", 1200, 172],
      ["Haiderpur Badli Mor", 1200, 214],
      ["Jahangirpuri", 1200, 256],
      ["Adarsh Nagar", 1200, 298],
      ["Azadpur", 1200, 340],
      ["Model Town", 1200, 382],
      ["GTB Nagar", 1200, 424],
      ["Vishwavidyalaya", 1200, 466],
      ["Vidhan Sabha", 1200, 508],
      ["Civil Lines", 1200, 550],
      ["Kashmere Gate", 1200, 592],
      ["Chandni Chowk", 1200, 634],
      ["Chawri Bazar", 1200, 676],
      ["New Delhi", 1200, 718],
      ["Rajiv Chowk", 1200, 760],
      ["Patel Chowk", 1200, 802],
      ["Central Secretariat", 1200, 844],
      ["Udyog Bhawan", 1200, 886],
      ["Lok Kalyan Marg", 1200, 928],
      ["Jor Bagh", 1200, 970],
      ["Dilli Haat INA", 1200, 1012],
      ["AIIMS", 1200, 1054],
      ["Green Park", 1200, 1096],
      ["Hauz Khas", 1200, 1138],
      ["Malviya Nagar", 1200, 1180],
      ["Saket", 1200, 1222],
      ["Qutab Minar", 1200, 1264],
      ["Chhatarpur", 1200, 1306],
      ["Sultanpur", 1200, 1348],
      ["Ghitorni", 1055, 1393],
      ["Arjan Garh", 1010, 1438],
      ["Guru Dronacharya", 965, 1483],
      ["Sikanderpur", 920, 1528],
      ["MG Road", 865, 1583],
      ["IFFCO Chowk", 810, 1638],
      ["Millennium City Centre Gurugram", 755, 1693]
    ]
  },

  /* ------------------------------ BLUE LINE ------------------------------ */
  {
    id: "blue",
    name: "Blue Line",
    color: "#2E86FF",
    stations: [
      ["Dwarka Sector 21", 120, 1100],
      ["Dwarka Sector 8", 155, 1070],
      ["Dwarka Sector 9", 190, 1040],
      ["Dwarka Sector 10", 225, 1010],
      ["Dwarka Sector 11", 260, 980],
      ["Dwarka Sector 12", 295, 950],
      ["Dwarka Sector 13", 330, 920],
      ["Dwarka Sector 14", 365, 890],
      ["Dwarka", 400, 865],
      ["Dwarka Mor", 440, 845],
      ["Nawada", 480, 830],
      ["Uttam Nagar West", 520, 818],
      ["Uttam Nagar East", 560, 808],
      ["Janakpuri West", 610, 800],
      ["Janakpuri East", 650, 792],
      ["Tilak Nagar", 688, 784],
      ["Subhash Nagar", 724, 777],
      ["Tagore Garden", 758, 770],
      ["Rajouri Garden", 790, 760],
      ["Ramesh Nagar", 831, 760],
      ["Moti Nagar", 872, 760],
      ["Kirti Nagar", 913, 760],
      ["Shadipur", 954, 760],
      ["Patel Nagar", 995, 760],
      ["Rajendra Place", 1036, 760],
      ["Karol Bagh", 1077, 760],
      ["Jhandewalan", 1118, 760],
      ["Ramakrishna Ashram Marg", 1159, 760],
      ["Rajiv Chowk", 1200, 760],
      ["Barakhamba Road", 1250, 752],
      ["Mandi House", 1300, 744],
      ["Supreme Court", 1350, 740],
      ["Indraprastha", 1400, 745],
      ["Yamuna Bank", 1450, 760],
      ["Akshardham", 1500, 795],
      ["Mayur Vihar-I", 1555, 835],
      ["Mayur Vihar Extension", 1610, 875],
      ["New Ashok Nagar", 1660, 915],
      ["Noida Sector 15", 1710, 955],
      ["Noida Sector 16", 1750, 995],
      ["Noida Sector 18", 1790, 1035],
      ["Botanical Garden", 1830, 1075],
      ["Golf Course", 1870, 1115],
      ["Noida City Centre", 1910, 1155],
      ["Noida Sector 34", 1950, 1195],
      ["Noida Sector 61", 1990, 1235],
      ["Noida Sector 59", 2030, 1275],
      ["Noida Sector 62", 2070, 1315],
      ["Noida Electronic City", 2110, 1355]
    ]
  },

  /* ------------------------------ BLUE BRANCH ------------------------------ */
  {
    id: "blue-branch",
    name: "Blue Line (Vaishali Branch)",
    color: "#2E86FF",
    stations: [
      ["Yamuna Bank", 1450, 760],
      ["Laxmi Nagar", 1520, 740],
      ["Nirman Vihar", 1590, 720],
      ["Preet Vihar", 1660, 700],
      ["Karkarduma", 1730, 680],
      ["Anand Vihar ISBT", 1800, 660],
      ["Kaushambi", 1870, 640],
      ["Vaishali", 1940, 620]
    ]
  },

  /* ------------------------------ GREEN LINE ------------------------------ */
  {
    id: "green",
    name: "Green Line",
    color: "#35C26E",
    stations: [
      ["Inderlok", 880, 540],
      ["Ashok Park Main", 815, 545],
      ["Punjabi Bagh", 755, 550],
      ["Shivaji Park", 695, 555],
      ["Madipur", 635, 560],
      ["Paschim Vihar East", 575, 565],
      ["Paschim Vihar West", 515, 570],
      ["Peeragarhi", 455, 578],
      ["Udyog Nagar", 400, 590],
      ["Maharaja Surajmal Stadium", 350, 605],
      ["Nangloi", 305, 625],
      ["Nangloi Railway Station", 265, 650],
      ["Rajdhani Park", 230, 682],
      ["Mundka", 198, 718],
      ["Mundka Industrial Area", 170, 758],
      ["Ghevra", 146, 802],
      ["Tikri Kalan", 126, 850],
      ["Tikri Border", 110, 900],
      ["Pandit Shree Ram Sharma", 96, 952],
      ["Bahadurgarh City", 84, 1006],
      ["Brigadier Hoshiar Singh", 74, 1062]
    ]
  },

  /* ------------------------------ GREEN BRANCH ------------------------------ */
  {
    id: "green-branch",
    name: "Green Line (Kirti Nagar Branch)",
    color: "#35C26E",
    stations: [
      ["Kirti Nagar", 913, 760],
      ["Satguru Ram Singh Marg", 860, 650],
      ["Ashok Park Main", 815, 545]
    ]
  },

  /* ------------------------------ VIOLET LINE ------------------------------ */
  {
    id: "violet",
    name: "Violet Line",
    color: "#A55EEA",
    stations: [
      ["Kashmere Gate", 1200, 592],
      ["Lal Quila", 1235, 625],
      ["Jama Masjid", 1262, 655],
      ["Delhi Gate", 1285, 682],
      ["ITO", 1300, 708],
      ["Mandi House", 1300, 744],
      ["Janpath", 1268, 780],
      ["Central Secretariat", 1200, 844],
      ["Khan Market", 1225, 890],
      ["Jawaharlal Nehru Stadium", 1258, 930],
      ["Jangpura", 1295, 962],
      ["Lajpat Nagar", 1390, 995],
      ["Moolchand", 1428, 1022],
      ["Kailash Colony", 1465, 1050],
      ["Nehru Place", 1502, 1078],
      ["Kalkaji Mandir", 1540, 1120],
      ["Govind Puri", 1562, 1165],
      ["Harkesh Nagar Okhla", 1584, 1205],
      ["Jasola Apollo", 1606, 1245],
      ["Sarita Vihar", 1628, 1285],
      ["Mohan Estate", 1650, 1325],
      ["Tughlakabad Station", 1672, 1365],
      ["Badarpur Border", 1698, 1405],
      ["Sarai", 1728, 1445],
      ["NHPC Chowk", 1758, 1485],
      ["Mewala Maharajpur", 1788, 1525],
      ["Sector 28", 1818, 1565],
      ["Badkal Mor", 1848, 1605],
      ["Old Faridabad", 1878, 1645],
      ["Neelam Chowk Ajronda", 1908, 1685],
      ["Bata Chowk", 1938, 1725],
      ["Escorts Mujesar", 1968, 1765],
      ["Sant Surdas (Sihi)", 1998, 1805],
      ["Raja Nahar Singh", 2028, 1845]
    ]
  },

  /* ------------------------------ PINK LINE ------------------------------ */
  {
    id: "pink",
    name: "Pink Line",
    color: "#FF6FA5",
    stations: [
      ["Majlis Park", 1160, 260],
      ["Azadpur", 1200, 340],
      ["Shalimar Bagh", 1000, 380],
      ["Netaji Subhash Place", 760, 440],
      ["Shakurpur", 775, 510],
      ["Punjabi Bagh West", 785, 590],
      ["ESI Hospital", 795, 675],
      ["Rajouri Garden", 790, 760],
      ["Mayapuri", 800, 840],
      ["Naraina Vihar", 815, 900],
      ["Delhi Cantt", 840, 955],
      ["Durgabai Deshmukh South Campus", 870, 1000],
      ["Sir Vishweshwaraiah Moti Bagh", 915, 1035],
      ["Bhikaji Cama Place", 970, 1060],
      ["Sarojini Nagar", 1065, 1050],
      ["Dilli Haat INA", 1200, 1012],
      ["South Extension", 1300, 1000],
      ["Lajpat Nagar", 1390, 995],
      ["Vinobapuri", 1450, 990],
      ["Ashram", 1500, 985],
      ["Hazrat Nizamuddin", 1545, 960],
      ["Mayur Vihar-I", 1555, 835],
      ["Mayur Vihar Pocket 1", 1625, 820],
      ["Trilokpuri-Sanjay Lake", 1695, 800],
      ["East Vinod Nagar-Mayur Vihar-II", 1760, 775],
      ["Mandawali-West Vinod Nagar", 1825, 750],
      ["IP Extension", 1885, 720],
      ["Anand Vihar ISBT", 1800, 660],
      ["Karkarduma", 1730, 680],
      ["Karkarduma Court", 1660, 668],
      ["Krishna Nagar", 1590, 655],
      ["East Azad Nagar", 1520, 642],
      ["Welcome", 1390, 592],
      ["Jaffrabad", 1400, 535],
      ["Maujpur-Babarpur", 1412, 480],
      ["Gokulpuri", 1425, 425],
      ["Johri Enclave", 1438, 370],
      ["Shiv Vihar", 1450, 315]
    ]
  },

  /* ------------------------------ MAGENTA LINE ------------------------------ */
  {
    id: "magenta",
    name: "Magenta Line",
    color: "#D63384",
    stations: [
      ["Janakpuri West", 610, 800],
      ["Dabri Mor-Janakpuri South", 640, 850],
      ["Dashrath Puri", 665, 900],
      ["Palam", 690, 950],
      ["Sadar Bazaar Cantonment", 715, 1000],
      ["Terminal 1-IGI Airport", 745, 1045],
      ["Shankar Vihar", 785, 1085],
      ["Vasant Vihar", 830, 1120],
      ["Munirka", 890, 1140],
      ["R.K. Puram", 950, 1155],
      ["IIT", 1080, 1155],
      ["Hauz Khas", 1200, 1138],
      ["Panchsheel Park", 1260, 1132],
      ["Chirag Delhi", 1320, 1126],
      ["Greater Kailash", 1380, 1122],
      ["Nehru Enclave", 1450, 1120],
      ["Kalkaji Mandir", 1540, 1120],
      ["Okhla NSIC", 1600, 1160],
      ["Sukhdev Vihar", 1650, 1195],
      ["Jamia Millia Islamia", 1700, 1230],
      ["Okhla Vihar", 1745, 1260],
      ["Jasola Vihar Shaheen Bagh", 1790, 1290],
      ["Kalindi Kunj", 1820, 1265],
      ["Okhla Bird Sanctuary", 1855, 1200],
      ["Botanical Garden", 1830, 1075]
    ]
  },

  /* ------------------------------ GREY LINE ------------------------------ */
  {
    id: "grey",
    name: "Grey Line",
    color: "#9AA5B1",
    stations: [
      ["Dwarka", 400, 865],
      ["Nangli", 355, 905],
      ["Najafgarh", 310, 945],
      ["Dhansa Bus Stand", 265, 985]
    ]
  },

  /* ------------------------------ AIRPORT EXPRESS ------------------------------ */
  {
    id: "airport",
    name: "Airport Express (Orange)",
    color: "#FF8A3D",
    stations: [
      ["New Delhi", 1200, 718],
      ["Shivaji Stadium", 1080, 790],
      ["Dhaula Kuan", 950, 870],
      ["Delhi Aerocity", 780, 960],
      ["IGI Airport", 520, 1050],
      ["Dwarka Sector 21", 120, 1100]
    ]
  },

  /* ------------------------------ RAPID METRO GURUGRAM ------------------------------ */
  {
    id: "rapid",
    name: "Rapid Metro Gurugram",
    color: "#A3E635",
    stations: [
      ["Sikanderpur", 920, 1528],
      ["Phase 1", 990, 1528],
      ["Moulsari Avenue", 1045, 1560],
      ["Cyber City", 1085, 1605],
      ["Belvedere Towers", 1100, 1655],
      ["Phase 2", 1080, 1705],
      ["Phase 3", 1035, 1740],
      ["Sector 42-43", 980, 1760],
      ["Sector 53-54", 920, 1760],
      ["Sector 54 Chowk", 865, 1740],
      ["Sector 55-56", 825, 1705]
    ]
  },

  /* ------------------------------ AQUA LINE (NOIDA METRO) ------------------------------ */
  {
    id: "aqua",
    name: "Aqua Line (Noida Metro)",
    color: "#22D3EE",
    stations: [
      ["Sector 51", 1920, 1120],
      ["Sector 50", 1970, 1150],
      ["Sector 76", 2020, 1180],
      ["Sector 81", 2070, 1210],
      ["NSEZ", 2120, 1240],
      ["Sector 83", 2170, 1270],
      ["Sector 137", 2220, 1300],
      ["Sector 142", 2270, 1330],
      ["Sector 143", 2320, 1360],
      ["Sector 144", 2370, 1390],
      ["Sector 145", 2420, 1420],
      ["Sector 146", 2470, 1450],
      ["Sector 147", 2520, 1480],
      ["Sector 148", 2570, 1510],
      ["Knowledge Park II", 2620, 1540],
      ["Pari Chowk", 2670, 1570],
      ["Alpha 1", 2720, 1600],
      ["Alpha 2", 2770, 1630],
      ["Delta 1", 2820, 1660],
      ["GNIDA Office", 2870, 1690],
      ["Depot Station", 2920, 1720]
    ]
  }
];

/* Walk / out‑of‑station interchanges */
const WALKS = [
  ["Botanical Garden", "Sector 51"],
  ["Punjabi Bagh", "Punjabi Bagh West"],
  ["Dhaula Kuan", "Durgabai Deshmukh South Campus"]
];

/* Legend order */
const LEGEND = [
  ["#F04E45", "Red Line"],
  ["#FFC72C", "Yellow Line"],
  ["#2E86FF", "Blue Line"],
  ["#35C26E", "Green Line"],
  ["#A55EEA", "Violet Line"],
  ["#FF6FA5", "Pink Line"],
  ["#D63384", "Magenta Line"],
  ["#9AA5B1", "Grey Line"],
  ["#FF8A3D", "Airport Express"],
  ["#22D3EE", "Aqua Line"],
  ["#A3E635", "Rapid Metro"]
];