import { genSpot } from './genspot.js';
import { KTOWNS } from './kerala.js';
import { genTown } from './gentown.js';
// നാട്ടുവഴി — town data.
// Every town is plain data. Coordinates are real-world metres from the town's
// origin (x = east, z = south), traced from the real street layout. The engine
// uses them 1:1 (scale 1), so distances match the real town.
// To add a town: copy the Mannarkkad block, trace its roads and places, add it
// to TOWNS with `ready: true`.

export const TOWNS = [
  {
    id: 'mannarkkad', district: 'palakkad', taluk: 'mannarkad',
    ready: true,
    name: 'Mannarkkad',
    ml: 'മണ്ണാർക്കാട്', mlIn: 'മണ്ണാർക്കാട്ടിൽ',
    region: 'പാലക്കാട്',
    scale: 1,
    // Ground and mood colours
    palette: { grass: '#5f8f3a', grass2: '#4d7a2e', soil: '#a86b3c', road: '#3b3d42', water: '#2f7fa0' },
    spawn: [-470, 175, -0.35], // near the bus stand, facing east along the highway

    roads: [
      // NH 966 Kozhikode – Palakkad highway, the town's spine
      { id: 'nh', ml: 'കോഴിക്കോട് – പാലക്കാട് ഹൈവേ', w: 16, main: true,
        pts: [[-2186,312],[-1999,254],[-1858,195],[-1765,148],[-1671,141],[-1612,195],[-1554,266],[-1483,359],[-1413,441],[-1343,493],[-1202,493],[-1108,441],[-968,402],[-832,390],[-710,324],[-498,163],[-335,75],[-194,26],[5,-13],[87,-66],[168,-85],[285,-85],[450,-145],[590,-180],[754,-98],[918,-80],[988,-112],[1034,-110],[1128,-51],[1210,7],[1256,89],[1300,200]] },
      { id: 'anakkatti', ml: 'മണ്ണാർക്കാട് – ആനക്കട്ടി റോഡ്', w: 12,
        pts: [[988,-112],[999,-344],[1081,-472],[1163,-577],[1200,-700]] },
      { id: 'nadamaliga', ml: 'നടമാളിക റോഡ്', w: 10,
        pts: [[-89,-13],[28,-124],[168,-194],[344,-223],[520,-238],[590,-180]] },
      { id: 'tippu', ml: 'ടിപ്പു സുൽത്താൻ റോഡ്', w: 10,
        pts: [[174,-83],[186,51],[204,180],[260,330]] },
      { id: 'aradhana', ml: 'ആരാധന റോഡ്', w: 9,
        pts: [[385,-136],[391,-7],[338,133],[268,250]] },
      { id: 'thorapuram', ml: 'തോരാപുരം റോഡ്', w: 9,
        pts: [[461,-147],[578,-30],[683,51],[677,300]] },
      { id: 'perincholam', ml: 'പെരിഞ്ചോളം റോഡ്', w: 9,
        pts: [[-352,81],[-416,-124],[-510,-346]] },
      { id: 'kalavathi', ml: 'കലാവതി റോഡ്', w: 8,
        pts: [[28,-124],[-10,-260],[-60,-340]] },
      { id: 'changaleeri', ml: 'ചങ്ങലീരി റോഡ്', w: 8,
        pts: [[-832,390],[-832,582],[-838,740]] },
      { id: 'bypass', ml: 'ബൈപാസ് റോഡ്', w: 8,
        pts: [[-944,-332],[-686,-402],[-522,-379],[-382,-285]] },
      { id: 'hospital', ml: 'ആശുപത്രി റോഡ്', w: 8,
        pts: [[-200,24],[-150,200],[-48,330]] },
      // ഇടവഴികൾ: narrow house lanes off the roads (laid out in the usual way of Kerala lanes;
      // they are not traced one by one from a map)
      ...[
        [[-604,243],[-575,330],[-545,420]], [[-335,75],[-305,-25],[-292,-120]], [[204,180],[270,162],[338,133]],
        [[344,-223],[352,-318],[322,-400]], [[754,-98],[772,18],[820,108]], [[-150,200],[-62,192],[22,232]],
        [[-1108,441],[-1092,334],[-1052,252]], [[-416,-124],[-516,-118],[-598,-62]], [[-10,-260],[88,-290],[160,-332]],
        [[683,51],[580,138],[498,182]], [[-968,402],[-950,505],[-905,590]], [[87,-66],[110,-150]],
      ].map((pts, i) => ({ id: 'lane' + i, ml: 'ഇടവഴി', w: 4.5, lane: true, pts })),
    ],

    rivers: [
      { ml: 'നെല്ലിപ്പുഴ', w: 34, pts: [[1000,420],[1034,198],[1088,-60],[1105,-145],[1260,-260],[1420,-367],[1560,-430]] },
      { ml: 'കുന്തിപ്പുഴ', w: 40, pts: [[-475,-684],[-639,-567],[-827,-508],[-1014,-515],[-1202,-461],[-1343,-379],[-1460,-238],[-1577,-86],[-1647,43],[-1682,141],[-1718,254],[-1788,394],[-1905,582],[-1999,769]] },
    ],

    // Real places on the street, with their own board text (as shown on the map).
    // kind: shop | big | civic | bus | depot | cinema | school | hotel | media
    places: [
      { id: 'busstand', kind: 'bus', at: [-498, 100], size: [120, 70], en: 'MANNARKKAD BUS STAND', ml: 'മണ്ണാർക്കാട് ബസ് സ്റ്റാൻഡ്', bg: '#0f4c81', fg: '#ffffff' },
      { id: 'align', kind: 'media', at: [-440, 205], size: [16, 12], h: 9, en: 'Alignmedia', ml: 'പ്രിന്റിംഗ് • ഡിസൈനിംഗ് • മാർക്കറ്റിംഗ്', bg: '#0b1530', fg: '#ffffff', note: 'ബസ് സ്റ്റാൻഡിന് സമീപം' },
      { id: 'nursing', kind: 'civic', at: [-645, 230], size: [26, 18], h: 14, en: 'MANNARKKAD NURSING HOME', ml: 'മണ്ണാർക്കാട് നഴ്സിംഗ് ഹോം', bg: '#ffffff', fg: '#c8102e' },
      { id: 'image', kind: 'big', at: [-700, 345], size: [24, 16], h: 12, en: 'IMAGE', ml: 'ഇമേജ് മണ്ണാർക്കാട്', bg: '#111111', fg: '#ffffff' },
      { id: 'gmart', kind: 'big', at: [-300, 110], size: [30, 18], h: 12, en: 'NANDILATH G-MART', ml: 'നന്ദിലത്ത് ജി-മാർട്ട്', bg: '#e30613', fg: '#ffffff' },
      { id: 'myg', kind: 'big', at: [-120, -40], size: [28, 16], h: 12, en: 'myG FUTURE', ml: 'മൈജി ഫ്യൂച്ചർ', bg: '#ffffff', fg: '#e4002b' },
      { id: 'ktm', kind: 'school', at: [-212, -150], size: [50, 22], h: 10, en: 'KTM HIGH SCHOOL', ml: 'കെടിഎം ഹൈസ്കൂൾ', bg: '#f5efe0', fg: '#7a1f1f' },
      { id: 'iti', kind: 'school', at: [-512, -110], size: [40, 20], h: 9, en: 'MANNARKKAD ITI', ml: 'മണ്ണാർക്കാട് ഐ ടി ഐ', bg: '#f5efe0', fg: '#1f3a7a' },
      { id: 'ktdc', kind: 'shop', at: [22, -150], size: [22, 14], h: 9, en: 'KTDC AAHAAR', ml: 'കെടിഡിസി ആഹാർ റെസ്റ്റോറന്റ്', bg: '#1d6b3a', fg: '#fff6d6' },
      { id: 'ambadi', kind: 'shop', at: [150, 30], size: [16, 12], h: 8, en: 'AMBADI SWEETS', ml: 'അമ്പാടി സ്വീറ്റ്സ്', bg: '#f7c600', fg: '#8a1010' },
      { id: 'yessar', kind: 'shop', at: [240, -55], size: [18, 12], h: 9, en: 'YESSAR SWEETS', ml: 'എസ്സാർ സ്വീറ്റ്സ്', bg: '#8a1010', fg: '#ffe9a8' },
      { id: 'ashirvad', kind: 'hotel', at: [344, 157], size: [26, 18], h: 18, en: 'ASHIRVAD HOMES', ml: 'ആശിർവാദ് ഹോംസ്', bg: '#5b2a86', fg: '#ffffff' },
      { id: 'supplyco', kind: 'civic', at: [84, -320], size: [26, 16], h: 8, en: 'SUPPLYCO', ml: 'സപ്ലൈകോ', bg: '#0a6b3d', fg: '#ffffff' },
      { id: 'uhwc', kind: 'civic', at: [-48, 345], size: [26, 16], h: 8, en: 'UHWC NARANGAPATTA', ml: 'നഗര ആരോഗ്യ കേന്ദ്രം', bg: '#ffffff', fg: '#0a6b3d' },
      { id: 'goldpark', kind: 'shop', at: [494, -280], size: [16, 12], h: 8, en: 'GOLD PARK AQUARIUM', ml: 'ഗോൾഡ് പാർക്ക് അക്വേറിയം', bg: '#0077b6', fg: '#ffffff' },
      { id: 'saya', kind: 'shop', at: [683, -215], size: [20, 14], h: 10, en: 'SAYA BAKES', ml: 'സയ ബേക്സ് ആൻഡ് ഡ്രിങ്ക്സ്', bg: '#ff7a00', fg: '#ffffff' },
      { id: 'pwd', kind: 'civic', at: [709, -330], size: [30, 20], h: 9, en: 'PWD REST HOUSE', ml: 'പി ഡബ്ല്യു ഡി റസ്റ്റ് ഹൗസ്', bg: '#f5efe0', fg: '#333333' },
      { id: 'sbi', kind: 'civic', at: [506, -446], size: [24, 16], h: 11, en: 'STATE BANK OF INDIA', ml: 'സ്റ്റേറ്റ് ബാങ്ക് ഓഫ് ഇന്ത്യ', bg: '#1a4fa0', fg: '#ffffff' },
      { id: 'shivasakthi', kind: 'cinema', at: [840, 40], size: [44, 30], h: 16, en: 'SHIVASAKTHI CINEMAS', ml: 'ശിവശക്തി സിനിമാസ്', bg: '#1b1b1b', fg: '#ffcc00' },
      { id: 'ksrtc', kind: 'depot', at: [1128, -285], size: [110, 70], en: 'KSRTC BUS DEPOT', ml: 'കെഎസ്ആർടിസി ബസ് ഡിപ്പോ', bg: '#b3001b', fg: '#ffe27a' },
      { id: 'chefpalat', kind: 'shop', at: [1192, 45], size: [22, 14], h: 9, en: 'CHEF PALAT', ml: 'റെസ്റ്റോറന്റ്', bg: '#3a1f0f', fg: '#ffb703' },
      { id: 'capital', kind: 'hotel', at: [-780, 312], size: [30, 20], h: 14, en: 'CAPITAL PLAZA', ml: 'ക്യാപിറ്റൽ പ്ലാസ റെസിഡൻസി & കൺവെൻഷൻ സെന്റർ', bg: '#7a1f1f', fg: '#ffe9a8' },
      { id: 'achayans', kind: 'shop', at: [-986, 399], size: [20, 14], h: 9, en: "ACHAYAN'S FINE DINE", ml: 'അച്ചായൻസ് ഫൈൻ ഡൈൻ റെസ്റ്റോറന്റ്', bg: '#3a1f0f', fg: '#ffd166' },
      { id: 'tvs', kind: 'big', at: [-1436, 348], size: [24, 14], h: 9, en: 'TVS PRINCE MOTORS', ml: 'ടിവിഎസ് പ്രിൻസ് മോട്ടോഴ്സ്', bg: '#1a3d8f', fg: '#ffffff' },
      { id: 'kfc', kind: 'shop', at: [-1765, 94], size: [18, 14], h: 8, en: 'KFC', ml: 'കെഎഫ്സി', bg: '#c8102e', fg: '#ffffff' },
      { id: 'mes', kind: 'school', at: [-2257, 230], size: [50, 24], h: 12, en: 'MES KALLADI COLLEGE', ml: 'എം ഇ എസ് കല്ലടി കോളേജ്', bg: '#f5efe0', fg: '#0a4d2e' },
      { id: 'alma', kind: 'civic', at: [-785, 700], size: [26, 18], h: 14, en: 'NEW ALMA HOSPITAL', ml: 'ന്യൂ അൽമ ആശുപത്രി', bg: '#ffffff', fg: '#c8102e' },
      { id: 'viewpoint', kind: 'view', at: [1330, -95], size: [10, 10], en: 'NOTTANMALA VIEW POINT', ml: 'നോട്ടമല വ്യൂ പോയിന്റ്', bg: '#2d6a4f', fg: '#ffffff' },
    ],

    // Everyday shop boards for the rows of shops along the highway (by kind of shop)
    fillers: [
      ['ടീ സ്റ്റാൾ', 'TEA STALL', '#f4d35e', '#2b2d42'],
      ['ടെക്സ്റ്റൈൽസ്', 'TEXTILES', '#c1121f', '#fff1c1'],
      ['മീൽസ് റെഡി', 'MEALS READY', '#1b4332', '#ffd166'],
      ['മൊബൈൽസ്', 'MOBILES', '#1d3557', '#ffffff'],
      ['ബേക്കറി', 'BAKERY', '#ffb703', '#5a189a'],
      ['മെഡിക്കൽസ്', 'MEDICALS', '#ffffff', '#007f5f'],
      ['തട്ടുകട', 'THATTUKADA', '#ffbe0b', '#3a0ca3'],
      ['ഫാൻസി സ്റ്റോർ', 'FANCY STORE', '#ff70a6', '#ffffff'],
      ['ഹോട്ടൽ', 'HOTEL', '#2a9d8f', '#ffffff'],
      ['ജ്യൂസ് കോർണർ', 'JUICE CORNER', '#80b918', '#ffffff'],
      ['ഫൂട്ട്‌വെയർ', 'FOOTWEAR', '#3d405b', '#f2cc8f'],
      ['ഫാമിലി റെസ്റ്റോറന്റ്', 'FAMILY RESTAURANT', '#5f0f40', '#fefae0'],
      ['ഹാർഡ്‌വെയേഴ്സ്', 'HARDWARES', '#6c757d', '#ffffff'],
      ['ഇലക്ട്രിക്കൽസ്', 'ELECTRICALS', '#ffd60a', '#000000'],
      ['ബുക്ക് സ്റ്റാൾ', 'BOOK STALL', '#386641', '#ffffff'],
      ['കൂൾബാർ', 'COOL BAR', '#00b4d8', '#ffffff'],
      ['സ്റ്റുഡിയോ', 'STUDIO', '#000000', '#ffffff'],
      ['ബാർബർ ഷോപ്പ്', 'BARBER SHOP', '#e63946', '#ffffff'],
      ['ഫ്രൂട്ട്സ്', 'FRUITS', '#fb8500', '#ffffff'],
      ['വെജ് ഹോട്ടൽ', 'VEG HOTEL', '#2d6a4f', '#ffffff'],
      ['ജ്വല്ലറി', 'JEWELLERY', '#7b2cbf', '#ffd166'],
      ['സൂപ്പർ മാർക്കറ്റ്', 'SUPERMARKET', '#0077b6', '#ffffff'],
      ['ചിക്കൻ സ്റ്റാൾ', 'CHICKEN STALL', '#d00000', '#ffffff'],
      ['ബിരിയാണി ഹൗസ്', 'BIRIYANI HOUSE', '#9d0208', '#ffba08'],
      ['ട്രാവൽസ്', 'TRAVELS', '#023e8a', '#ffffff'],
      ['ടീ ഷോപ്പ്', 'TEA SHOP', '#6f1d1b', '#ffe6a7'],
    ],

    // Big signs that make the town feel like itself
    signs: [
      { kind: 'arch', at: [-2100, 290], road: 'nh', ml: 'മണ്ണാർക്കാട്ടേക്ക് സ്വാഗതം', en: 'WELCOME TO MANNARKKAD' },
      { kind: 'arch', at: [1270, 130], road: 'nh', ml: 'മണ്ണാർക്കാട്ടേക്ക് സ്വാഗതം', en: 'WELCOME TO MANNARKKAD' },
      { kind: 'green', at: [-560, 215], road: 'nh', ml: '← പെരിന്തൽമണ്ണ   പാലക്കാട് →', en: '← PERINTHALMANNA    PALAKKAD →' },
      { kind: 'green', at: [975, -150], road: 'anakkatti', ml: '↑ അട്ടപ്പാടി  •  ആനക്കട്ടി', en: '↑ ATTAPPADY  •  ANAKATTI' },
      { kind: 'green', at: [-850, 405], road: 'nh', ml: 'കോടതിപ്പടി', en: 'KODATHIPPADI' },
      { kind: 'green', at: [-1600, 205], road: 'nh', ml: 'കുന്തിപ്പുഴ പാലം', en: 'KUNTHIPUZHA BRIDGE' },
      { kind: 'green', at: [1060, -100], road: 'nh', ml: 'നെല്ലിപ്പുഴ പാലം', en: 'NELLIPUZHA BRIDGE' },
    ],

    // Parked vehicles anyone can take
    vehicles: [
      ['auto', -455, 150, 1.2], ['auto', -445, 150, 1.2], ['auto', -435, 150, 1.2],
      ['car', -560, 140, 0.3], ['bike', -410, 185, -0.3],
      ['auto', 0, 5, 2.9], ['car', 300, -110, 2.9], ['bike', 160, -60, 1.5],
      ['auto', 760, -125, 3.0], ['car', 1000, -150, 1.6], ['jeep', 1010, -200, 1.6],
      ['auto', 1150, -25, 2.2],
    ],

    // Races. Checkpoints are points along real roads, in order.
    races: [
      { id: 'loop', ml: 'നഗരം ചുറ്റി', en: 'Town loop', laps: 1,
        start: [-60, -20],
        cps: [[87,-66],[285,-85],[450,-145],[590,-180],[520,-238],[344,-223],[168,-194],[28,-124],[-89,-13]] },
      { id: 'sprint', ml: 'ബസ് സ്റ്റാൻഡ് → കെഎസ്ആർടിസി', en: 'Bus stand to KSRTC', laps: 1,
        start: [-470, 150],
        cps: [[-335,75],[-194,26],[87,-66],[285,-85],[590,-180],[754,-98],[918,-80],[988,-112],[999,-260]] },
    ],

    // Background scenery
    hills: [[-200,-1500,420],[400,-1400,360],[1100,-1350,500],[1800,-900,380],[1600,-200,260],[1350,-120,70],[-1300,-900,300],[-1500,400,250],[900,1300,300],[-400,1400,280]],
  },

  // The rest of Kerala comes from kerala.js (every taluk town and more), built by gentown.js.
  ...KTOWNS.filter(t => t.id !== 'mannarkkad').map(t => ({ id: t.id, ml: t.ml, name: t.en, region: 'കേരളം', district: t.d, ready: true, model: true })),
  // Gulf: coming later
  { id: 'dubai', ml: 'ദുബായ്', name: 'Dubai', region: 'ഗൾഫ്' },
  { id: 'abudhabi', ml: 'അബുദാബി', name: 'Abu Dhabi', region: 'ഗൾഫ്' },
  { id: 'doha', ml: 'ദോഹ', name: 'Doha', region: 'ഗൾഫ്' },
  { id: 'riyadh', ml: 'റിയാദ്', name: 'Riyadh', region: 'ഗൾഫ്' },
  { id: 'muscat', ml: 'മസ്കറ്റ്', name: 'Muscat', region: 'ഗൾഫ്' },
];

// old home ids from before all of Kerala was added
const OLD = { kochi: 'ernakulam' };
const built = new Map();
export const townById = id => {
  id = OLD[id] || id;
  if (typeof id === 'string' && id.startsWith('sp-')) { if (!built.has(id)) { const g = genSpot(id); if (!g) return null; g.fillers = TOWNS[0].fillers; built.set(id, g); } return built.get(id); } const t = TOWNS.find(x => x.id === id); if (!t || !t.model) return t;
  if (!built.has(id)) { const g = genTown(id); g.fillers = TOWNS[0].fillers; built.set(id, g); } return built.get(id);
};
export const fixHome = id => OLD[id] || id;
