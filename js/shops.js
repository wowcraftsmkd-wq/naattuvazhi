// What you can do inside each shop. Prices are game coins (no real money), set close to real
// Mannarkkad prices so a tea costs like a tea and a fridge costs like a fridge.
// Item: [name, price, effect, value, model]
// Effects: energy, wear (clothes / accessories, worn at once), home (goes home: appliances),
// item (bag), photo, ride, movie, balance, fd, quiz, cls (attend class), hair, beard, mu,
// flex (your own flex board), stay (sleep), testride, service, checkup, meet.
// model = what stands on the shelf inside the shop.
const food = (n, p, e, m = 'plate') => [n, p, 'energy', e, m];
export const CATS = {
  // ----- real shops -----
  appliance: { ml: 'ഹോം അപ്ലയൻസസ്', icon: '📺', room: 'showroom', wall: '#f4f6f8', items: [
    ['LED ടിവി 32"', 13990, 'home', 'LED ടിവി', 'tv'], ['LED ടിവി 43" സ്മാർട്ട്', 24990, 'home', 'സ്മാർട്ട് ടിവി', 'tv'],
    ['ഫ്രിഡ്ജ് 190 ലിറ്റർ', 15490, 'home', 'ഫ്രിഡ്ജ്', 'fridge'], ['വാഷിംഗ് മെഷീൻ 7kg', 17990, 'home', 'വാഷിംഗ് മെഷീൻ', 'washer'],
    ['എസി 1 ടൺ', 31990, 'home', 'എസി', 'ac'], ['മിക്സി 750W', 3290, 'home', 'മിക്സി', 'mixie'],
    ['സീലിംഗ് ഫാൻ', 1890, 'home', 'സീലിംഗ് ഫാൻ', 'fan'], ['ഗ്യാസ് സ്റ്റൗ 2 ബർണർ', 2490, 'home', 'ഗ്യാസ് സ്റ്റൗ', 'stove'],
    ['ഇസ്തിരിപ്പെട്ടി', 790, 'home', 'ഇസ്തിരിപ്പെട്ടി', 'iron']] },
  digital: { ml: 'മൊബൈൽ • ലാപ്ടോപ്പ് • അപ്ലയൻസസ്', icon: '📱', room: 'showroom', wall: '#ffffff', items: [
    ['സ്മാർട്ട്ഫോൺ', 12999, 'item', 'പുതിയ സ്മാർട്ട്ഫോൺ', 'phone'], ['5G ഫോൺ (പ്രീമിയം)', 34999, 'item', '5G ഫോൺ', 'phone'],
    ['ലാപ്ടോപ്പ്', 38990, 'item', 'ലാപ്ടോപ്പ്', 'laptop'], ['സ്മാർട്ട് വാച്ച്', 2499, 'wear', 'watch', 'watch'],
    ['ഇയർബഡ്സ്', 1299, 'item', 'ഇയർബഡ്സ്', 'small'], ['പവർ ബാങ്ക്', 999, 'item', 'പവർ ബാങ്ക്', 'small'],
    ['LED ടിവി 43"', 23990, 'home', 'LED ടിവി', 'tv'], ['ഫ്രിഡ്ജ്', 16990, 'home', 'ഫ്രിഡ്ജ്', 'fridge']] },
  mobcomp: { ml: 'മൊബൈൽസ് & കമ്പ്യൂട്ടേഴ്സ്', icon: '💻', room: 'showroom', wall: '#f7f7f7', items: [
    ['സ്മാർട്ട്ഫോൺ', 11999, 'item', 'പുതിയ സ്മാർട്ട്ഫോൺ', 'phone'], ['ലാപ്ടോപ്പ്', 36990, 'item', 'ലാപ്ടോപ്പ്', 'laptop'],
    ['ഡെസ്ക്ടോപ്പ് കമ്പ്യൂട്ടർ', 29990, 'home', 'കമ്പ്യൂട്ടർ', 'pc'], ['പ്രിന്റർ', 8999, 'home', 'പ്രിന്റർ', 'printer'],
    ['ടെമ്പേർഡ് ഗ്ലാസ്', 199, 'item', 'ടെമ്പേർഡ് ഗ്ലാസ്', 'small'], ['മൗസ്', 399, 'item', 'മൗസ്', 'small'],
    ['ഫോൺ സർവീസ്', 300, 'service', 'ഫോൺ നന്നാക്കി കിട്ടി 🔧', 'small']] },
  bikeshop: { ml: 'ടിവിഎസ് ഷോറൂം & സർവീസ്', icon: '🏍️', room: 'bikes', wall: '#eef2fb', items: [
    ['സ്കൂട്ടർ ടെസ്റ്റ് റൈഡ്', 0, 'testride', 'bike', 'bike'], ['ഹെൽമെറ്റ് (ISI)', 1199, 'wear', 'helmet', 'helmet'],
    ['ബൈക്ക് സർവീസ്', 450, 'service', 'ബൈക്ക് സർവീസ് ചെയ്തു 🔧', 'tools'], ['എഞ്ചിൻ ഓയിൽ', 380, 'item', 'എഞ്ചിൻ ഓയിൽ', 'bottle'],
    ['റൈഡിങ് ഗ്ലൗസ്', 349, 'item', 'റൈഡിങ് ഗ്ലൗസ്', 'small']] },
  fastfood: { ml: 'ഫ്രൈഡ് ചിക്കൻ', icon: '🍗', room: 'diner', wall: '#ffffff', items: [
    food('ചിക്കൻ ബക്കറ്റ്', 599, 100, 'bucket'), food('ബർഗർ', 189, 60, 'burger'), food('പോപ്കോൺ ചിക്കൻ', 149, 45, 'bucket'),
    food('ഫ്രഞ്ച് ഫ്രൈസ്', 109, 30, 'bucket'), food('കൂൾ ഡ്രിങ്ക്', 79, 20, 'cup')] },
  sweets: { ml: 'സ്വീറ്റ്സ് & സ്നാക്സ്', icon: '🍬', room: 'cafe', wall: '#fff6e0', items: [
    food('കോഴിക്കോടൻ ഹൽവ (250g)', 90, 40, 'sweet'), food('ലഡു (250g)', 70, 35, 'sweet'), food('ജിലേബി (250g)', 80, 35, 'sweet'),
    food('മൈസൂർ പാക്ക്', 90, 35, 'sweet'), food('ഏത്തക്ക ചിപ്സ് (250g)', 110, 30, 'chips'), food('ശർക്കര ഉപ്പേരി', 100, 30, 'chips')] },
  bakery: { ml: 'ബേക്കറി', icon: '🍰', room: 'cafe', wall: '#fff2e6', items: [
    food('വെജ് പഫ്സ്', 20, 30, 'puff'), food('മുട്ട പഫ്സ്', 25, 35, 'puff'), food('ചിക്കൻ പഫ്സ്', 30, 40, 'puff'), food('ചിക്കൻ കട്ലറ്റ്', 25, 35, 'bun'), food('സമൂസ', 15, 25, 'puff'), food('ക്രീം ബൺ', 20, 30, 'bun'), food('കേക്ക് പീസ്', 40, 30, 'cake'), ['ബർത്ത്ഡേ കേക്ക് (1kg)', 650, 'item', 'ബർത്ത്ഡേ കേക്ക്', 'cake'], food('ചായ', 12, 20, 'tea'), food('കോഫി', 15, 20, 'cup'), food('ഫ്രഷ് ജ്യൂസ്', 50, 40, 'juice'), food('മിൽക്ക് ഷേക്ക്', 70, 50, 'juice'), food('ഐസ്ക്രീം കോൺ', 35, 25, 'icecream')] },
  restaurant: { ml: 'കേരള റെസ്റ്റോറന്റ്', icon: '🍛', room: 'diner', wall: '#f3e9da', items: [
    food('സദ്യ', 180, 100, 'leaf'), food('കേരള പൊറോട്ട ചിക്കൻ കറി', 160, 90), food('കുഴിമന്തി', 260, 100),
    food('ചിക്കൻ ബ്രോസ്റ്റ്', 240, 90), food('ഫ്രൈഡ് റൈസ്', 170, 80), food('ഹണി ഗ്ലേസ്ഡ് ചിക്കൻ', 280, 90), food('ഫ്രഷ് ലൈം', 40, 25, 'cup')] },
  ktdc: { ml: 'കേരള ഭക്ഷണം', icon: '🍛', room: 'diner', wall: '#eef5e6', items: [
    food('ഊണ് (മീൽസ്)', 90, 100, 'leaf'), food('മീൻ കറി ഊണ്', 140, 100, 'leaf'), food('ചപ്പാത്തി വെജ് കറി', 80, 60),
    food('നെയ്‌റോസ്റ്റ്', 70, 50), food('അപ്പം മുട്ടക്കറി', 90, 70), food('ചായ', 15, 30, 'cup'), food('ഫിൽട്ടർ കോഫി', 20, 30, 'cup')] },
  finedine: { ml: 'ഫൈൻ ഡൈൻ', icon: '🍽️', room: 'diner', wall: '#4a3526', items: [
    food('അപ്പം ബീഫ് റോസ്റ്റ്', 220, 90), food('ചിക്കൻ ബിരിയാണി', 220, 100), food('ഫിഷ് ഫ്രൈ മീൽസ്', 260, 100, 'leaf'),
    food('പൊറോട്ട ചിക്കൻ ഫ്രൈ', 200, 90), food('ഫ്രഷ് ലൈം സോഡ', 50, 25, 'cup')] },
  aquarium: { ml: 'അക്വേറിയം', icon: '🐠', room: 'aquarium', wall: '#0d3b66', items: [
    ['ഗോൾഡ് ഫിഷ് (ജോഡി)', 80, 'item', 'ഗോൾഡ് ഫിഷ്', 'fish'], ['ഗപ്പി (6 എണ്ണം)', 120, 'item', 'ഗപ്പി', 'fish'],
    ['ചെറിയ ഗ്ലാസ് ടാങ്ക്', 1200, 'home', 'അക്വേറിയം ടാങ്ക്', 'tank'], ['ഫിഷ് ഫുഡ്', 90, 'item', 'ഫിഷ് ഫുഡ്', 'small'], ['അക്വേറിയം ചെടി', 60, 'item', 'അക്വേറിയം ചെടി', 'small']] },
  media: { ml: 'പ്രിന്റിംഗ് • ഡിസൈനിംഗ് • മാർക്കറ്റിംഗ്', icon: '🎨', room: 'office', wall: '#e9eef8', items: [
    ['നിങ്ങളുടെ പേരിൽ ഫ്ലക്സ് (ടൗണിൽ)', 600, 'flex', 1, 'flex'], ['വിസിറ്റിംഗ് കാർഡ് (100)', 450, 'item', 'വിസിറ്റിംഗ് കാർഡ്', 'small'],
    ['ലോഗോ ഡിസൈൻ', 2500, 'item', 'ലോഗോ', 'pc'], ['പോസ്റ്റർ ഡിസൈൻ', 500, 'item', 'പോസ്റ്റർ', 'pc'],
    ['ബിൽ ബുക്ക് പ്രിന്റിംഗ്', 900, 'item', 'ബിൽ ബുക്ക്', 'printer'], ['സോഷ്യൽ മീഡിയ മാർക്കറ്റിംഗ് (1 മാസം)', 6000, 'item', 'മാർക്കറ്റിംഗ് പാക്കേജ്', 'pc']] },
  cinema: { ml: 'സിനിമാസ്', icon: '🎬', room: 'lobby', wall: '#2a2020', items: [
    ['സിനിമ ടിക്കറ്റ്', 150, 'movie', 1, 'ticket'], ['ബാൽക്കണി ടിക്കറ്റ്', 180, 'movie', 1, 'ticket'], food('പോപ്കോൺ', 120, 30, 'bucket'), food('കൂൾ ഡ്രിങ്ക്', 60, 20, 'cup')] },
  hospital: { ml: 'ആശുപത്രി', icon: '🏥', room: 'clinic', wall: '#eef7f7', items: [
    ['ഒപി ടിക്കറ്റ്', 50, 'checkup', 40, 'desk'], ['ഡോക്ടറെ കാണാം', 300, 'checkup', 100, 'desk'], ['ബ്ലഡ് ടെസ്റ്റ്', 250, 'service', 'ടെസ്റ്റ് റിസൾട്ട്: എല്ലാം നോർമൽ ✅', 'desk'], ['ഫാർമസി: മരുന്ന്', 120, 'energy', 50, 'box']] },
  govthealth: { ml: 'നഗര ആരോഗ്യ കേന്ദ്രം', icon: '🩺', room: 'clinic', wall: '#f0f7ee', items: [
    ['ചെക്കപ്പ് (ഫ്രീ)', 0, 'checkup', 100, 'desk'], ['ബിപി നോക്കാം (ഫ്രീ)', 0, 'service', 'ബിപി: 120/80 നോർമൽ ✅', 'desk'], ['ഷുഗർ ടെസ്റ്റ് (ഫ്രീ)', 0, 'service', 'ഷുഗർ നോർമൽ ✅', 'desk']] },
  bank: { ml: 'ബാങ്ക്', icon: '🏦', room: 'bank', wall: '#eaf1fb', items: [
    ['ബാലൻസ് നോക്കാം', 0, 'balance', 1, 'desk'], ['ഫിക്സഡ് ഡെപ്പോസിറ്റ് 1000 (നാളെ +5%)', 1000, 'fd', 1000, 'desk'], ['FD തിരികെ എടുക്കാം', 0, 'fd', 0, 'desk']] },
  ration: { ml: 'സപ്ലൈകോ', icon: '🛍️', room: 'store', wall: '#eef7ef', items: [
    ['ജയ അരി 5kg', 165, 'item', 'സപ്ലൈകോ അരി', 'sack'], ['പഞ്ചസാര 1kg', 34, 'item', 'പഞ്ചസാര', 'box'], ['ചെറുപയർ 1kg', 92, 'item', 'ചെറുപയർ', 'box'],
    ['ശബരി വെളിച്ചെണ്ണ 1L', 175, 'item', 'വെളിച്ചെണ്ണ', 'bottle'], ['ശബരി ചായപ്പൊടി', 110, 'item', 'ചായപ്പൊടി', 'box']] },
  school: { ml: 'സ്കൂൾ', icon: '🏫', room: 'class', wall: '#f4ecd2', items: [
    ['ക്ലാസിൽ ഇരിക്കാം', 0, 'cls', 1, 'desk'], ['ക്വിസ് എഴുതാം (ജയിച്ചാൽ കോയിൻ)', 0, 'quiz', 1, 'desk']] },
  college: { ml: 'കോളേജ്', icon: '🎓', room: 'class', wall: '#eef3e8', items: [
    ['ക്ലാസിൽ ഇരിക്കാം', 0, 'cls', 1, 'desk'], ['ക്വിസ് മത്സരം', 0, 'quiz', 1, 'desk'], food('ക്യാന്റീൻ ചായ', 10, 30, 'cup'), food('ക്യാന്റീൻ പൊറോട്ട', 15, 40)] },
  iti: { ml: 'ഐ ടി ഐ', icon: '🛠️', room: 'class', wall: '#e9eef6', items: [
    ['വർക്ക്‌ഷോപ്പ് ക്ലാസ്', 0, 'cls', 1, 'tools'], ['ട്രേഡ് ക്വിസ്', 0, 'quiz', 1, 'desk']] },
  hotelstay: { ml: 'റെസിഡൻസി & കൺവെൻഷൻ സെന്റർ', icon: '🏨', room: 'lobby', wall: '#f5ede0', items: [
    ['റൂം (ഒരു രാത്രി)', 1800, 'stay', 1, 'bed'], ['കൺവെൻഷൻ ഹാളിൽ ഒത്തുകൂടൽ', 500, 'meet', 'capital', 'desk'], food('ചായ & സ്നാക്സ്', 60, 40, 'cup')] },
  homestay: { ml: 'ഹോംസ്റ്റേ', icon: '🏡', room: 'lobby', wall: '#f3eefa', items: [['റൂം (ഒരു രാത്രി)', 1400, 'stay', 1, 'bed'], food('കേരള ബ്രേക്ക്ഫാസ്റ്റ്', 120, 70)] },
  resthouse: { ml: 'റസ്റ്റ് ഹൗസ്', icon: '🏛️', room: 'lobby', wall: '#f1efe8', items: [['റൂം (ഒരു രാത്രി)', 750, 'stay', 1, 'bed']] },
  view: { ml: 'വ്യൂ പോയിന്റ്', icon: '⛰️', room: null, items: [['ഫോട്ടോ എടുക്കാം', 0, 'photo', 1]] },

  // ----- everyday shops along the roads -----
  tea: { ml: 'ചായക്കട', icon: '☕', room: 'tea', wall: '#f6ead2', items: [
    food('ചായ', 12, 40, 'cup'), food('കട്ടൻ ചായ', 10, 30, 'cup'), food('പഴംപൊരി', 15, 35, 'snack'), food('ഉഴുന്നുവട', 12, 30, 'snack'),
    food('പരിപ്പുവട', 10, 30, 'snack'), food('ഉള്ളിവട', 12, 30, 'snack'), food('സമൂസ', 15, 30, 'snack')] },
  hotel: { ml: 'ഹോട്ടൽ', icon: '🍛', room: 'diner', wall: '#eaf4f0', items: [
    food('ഊണ്', 80, 100, 'leaf'), food('പൊറോട്ട ബീഫ്', 110, 100), food('അപ്പം മുട്ടക്കറി', 70, 80), food('ദോശ സാമ്പാർ', 50, 60), food('ചിക്കൻ ഫ്രൈ', 140, 90), food('ചായ', 12, 30, 'cup')] },
  thattukada: { ml: 'തട്ടുകട', icon: '🍳', room: 'tea', wall: '#2b2b2b', items: [
    food('ദോശ ഓംലെറ്റ്', 50, 60), food('പൊറോട്ട ബീഫ്', 100, 90), food('കപ്പ ബീഫ്', 90, 90), food('ബുൾസ് ഐ', 20, 25), food('ചായ', 12, 30, 'cup'), food('കട്ടൻ ചായ', 10, 25, 'cup')] },
  veghotel: { ml: 'വെജ് ഹോട്ടൽ', icon: '🥗', room: 'diner', wall: '#fff8e1', items: [
    food('വെജ് ഊണ്', 70, 100, 'leaf'), food('മസാല ദോശ', 60, 70), food('ഇഡ്ഡലി വട', 45, 55), food('പൂരി മസാല', 50, 60), food('ഫിൽട്ടർ കാപ്പി', 20, 25, 'cup')] },
  biriyani: { ml: 'ബിരിയാണി ഹൗസ്', icon: '🍗', room: 'diner', wall: '#fbeee0', items: [
    food('ചിക്കൻ ബിരിയാണി', 160, 100), food('ബീഫ് ബിരിയാണി', 170, 100), food('കുഴിമന്തി (ക്വാർട്ടർ)', 220, 100), food('അൽഫാം (ക്വാർട്ടർ)', 200, 90), food('സുലൈമാനി', 15, 20, 'cup')] },
  juice: { ml: 'ജ്യൂസ് കോർണർ', icon: '🥤', room: 'cafe', wall: '#eef8e2', items: [
    food('നാരങ്ങാവെള്ളം', 20, 30, 'cup'), food('കുലുക്കി സർബത്ത്', 40, 40, 'cup'), food('അവിൽ മിൽക്ക്', 80, 60, 'cup'),
    food('ഷാർജ ഷേക്ക്', 70, 60, 'cup'), food('ഫലൂദ', 110, 70, 'cup'), food('തണ്ണിമത്തൻ ജ്യൂസ്', 40, 40, 'cup'), food('ഐസ്ക്രീം കോൺ', 40, 25, 'icecream'), food('ഐസ്ക്രീം കപ്പ് (ചോക്കലേറ്റ്)', 50, 30, 'icecream')] },
  textile: { ml: 'തുണിക്കട', icon: '👕', room: 'textile', wall: '#fbf3f3', items: [
    ['വെള്ള മുണ്ട്', 299, 'wear', 'b:0', 'mundu'], ['കസവ് മുണ്ട്', 650, 'wear', 'b:1', 'mundu'], ['കള്ളിമുണ്ട് (ലുങ്കി)', 249, 'wear', 'b:2', 'mundu'], ['കാവി മുണ്ട്', 279, 'wear', 'b:3', 'mundu'],
    ['ജീൻസ്', 1299, 'wear', 'b:4', 'pants'], ['ഫോർമൽ പാന്റ്', 999, 'wear', 'b:5', 'pants'], ['ട്രാക്ക് പാന്റ്', 599, 'wear', 'b:6', 'pants'], ['ഷോർട്സ്', 399, 'wear', 'b:7', 'pants'],
    ['വെള്ള ഷർട്ട്', 699, 'wear', 't:0', 'shirt'], ['ആകാശനീല ഷർട്ട്', 699, 'wear', 't:1', 'shirt'], ['കറുപ്പ് ഷർട്ട്', 699, 'wear', 't:2', 'shirt'], ['മെറൂൺ ഷർട്ട്', 699, 'wear', 't:3', 'shirt'],
    ['ചെക്ക് ഷർട്ട് (നീല)', 799, 'wear', 't:4', 'shirt'], ['ചെക്ക് ഷർട്ട് (ചുവപ്പ്)', 799, 'wear', 't:5', 'shirt'], ['ടീ ഷർട്ട് (മഞ്ഞ)', 399, 'wear', 't:6', 'shirt'], ['ടീ ഷർട്ട് (പച്ച)', 399, 'wear', 't:7', 'shirt'],
    ['ഫുട്ബോൾ ജേഴ്സി', 549, 'wear', 't:8', 'shirt'], ['കുർത്ത', 899, 'wear', 't:9', 'shirt'],
    ['ചുരിദാർ (പച്ച)', 1199, 'wear', 't:10', 'shirt'], ['ചുരിദാർ (പിങ്ക്)', 1199, 'wear', 't:11', 'shirt'], ['ചുരിദാർ (നീല)', 1299, 'wear', 't:12', 'shirt'],
    ['കസവ് സാരി', 2499, 'wear', 't:13', 'mundu'], ['ചുവപ്പ് സാരി', 1899, 'wear', 't:14', 'mundu'], ['നീല സാരി', 1699, 'wear', 't:15', 'mundu'],
    ['പർദ്ദ', 1499, 'wear', 't:16', 'shirt'], ['പർദ്ദ + കളർ തട്ടം', 1699, 'wear', 't:17', 'shirt'], ['ടോപ്പ് (മഞ്ഞ)', 599, 'wear', 't:18', 'shirt'], ['ടോപ്പ് (വെള്ള)', 599, 'wear', 't:19', 'shirt'],
    ['ലെഗ്ഗിൻസ് (കറുപ്പ്)', 349, 'wear', 'b:8', 'pants'], ['ലെഗ്ഗിൻസ് (വെള്ള)', 349, 'wear', 'b:9', 'pants'], ['നീളൻ പാവാട', 699, 'wear', 'b:10', 'pants']] },
  jewellery: { ml: 'ജ്വല്ലറി', icon: '💍', room: 'jewel', wall: '#4a1838', items: [
    ['സ്വർണ മാല', 25000, 'wear', 'chain', 'chain'], ['സ്വർണ മോതിരം', 9000, 'item', 'സ്വർണ മോതിരം', 'ring'], ['സ്വർണ വള', 22000, 'item', 'സ്വർണ വള', 'ring'],
    ['വെള്ളി മാല', 1200, 'wear', 'silver', 'chain'], ['വെള്ളി കൊലുസ്', 1500, 'item', 'വെള്ളി കൊലുസ്', 'ring']] },
  mobile: { ml: 'മൊബൈൽ ഷോപ്പ്', icon: '📱', room: 'counter', wall: '#eef2f8', items: [
    ['റീചാർജ് (28 ദിവസം)', 299, 'item', 'റീചാർജ്', 'small'], ['ഫോൺ കവർ', 199, 'item', 'ഫോൺ കവർ', 'small'], ['ടെമ്പേർഡ് ഗ്ലാസ്', 149, 'item', 'ടെമ്പേർഡ് ഗ്ലാസ്', 'small'],
    ['ചാർജർ', 399, 'item', 'ചാർജർ', 'small'], ['ഇയർഫോൺ', 299, 'item', 'ഇയർഫോൺ', 'small'], ['ബേസിക് ഫോൺ', 1299, 'item', 'ബേസിക് ഫോൺ', 'phone']] },
  medical: { ml: 'മെഡിക്കൽ സ്റ്റോർ', icon: '💊', room: 'store', wall: '#f2fbf6', items: [
    food('പാരസെറ്റമോൾ', 20, 30, 'box'), food('ORS', 22, 50, 'box'), ['ബാം', 45, 'item', 'ബാം', 'box'], ['മാസ്ക്', 10, 'item', 'മാസ്ക്', 'box'], ['ബാൻഡേജ്', 30, 'item', 'ബാൻഡേജ്', 'box']] },
  fancy: { ml: 'ഫാൻസി സ്റ്റോർ', icon: '🎁', room: 'store', wall: '#fdeef6', items: [
    ['കൂളിംഗ് ഗ്ലാസ്', 249, 'wear', 'glasses', 'small'], ['കുട', 349, 'wear', 'umbrella', 'umbrella'], ['വാച്ച്', 599, 'wear', 'watch', 'watch'],
    ['കളിപ്പാട്ടം', 199, 'item', 'കളിപ്പാട്ടം', 'box'], ['ഗിഫ്റ്റ് ബോക്സ്', 299, 'item', 'ഗിഫ്റ്റ്', 'box']] },
  footwear: { ml: 'ഫൂട്ട്‌വെയർ', icon: '👟', room: 'store', wall: '#f1efe9', items: [
    ['ചെരുപ്പ്', 199, 'wear', 'f:1', 'shoe'], ['സാൻഡൽ', 599, 'wear', 'f:2', 'shoe'], ['സ്പോർട്സ് ഷൂസ്', 1499, 'wear', 'f:3', 'shoe'], ['ഫോർമൽ ഷൂസ്', 1799, 'wear', 'f:4', 'shoe']] },
  hardware: { ml: 'ഹാർഡ്‌വെയർ', icon: '🔧', room: 'store', wall: '#eceff1', items: [
    ['പെയിന്റ് 1L', 420, 'item', 'പെയിന്റ്', 'bottle'], ['സ്പാനർ സെറ്റ്', 380, 'item', 'സ്പാനർ സെറ്റ്', 'tools'], ['PVC പൈപ്പ്', 260, 'item', 'PVC പൈപ്പ്', 'tools'], ['ടോർച്ച്', 199, 'item', 'ടോർച്ച്', 'small'], ['പൂട്ട്', 250, 'item', 'പൂട്ട്', 'small']] },
  electrical: { ml: 'ഇലക്ട്രിക്കൽസ്', icon: '💡', room: 'store', wall: '#fffbe6', items: [
    ['LED ബൾബ് 9W', 99, 'home', 'LED ബൾബ്', 'small'], ['ട്യൂബ് ലൈറ്റ്', 349, 'home', 'ട്യൂബ് ലൈറ്റ്', 'small'], ['എക്സ്റ്റൻഷൻ ബോർഡ്', 349, 'home', 'എക്സ്റ്റൻഷൻ ബോർഡ്', 'small'],
    ['സീലിംഗ് ഫാൻ', 1690, 'home', 'സീലിംഗ് ഫാൻ', 'fan'], ['സ്വിച്ച് ബോർഡ്', 180, 'home', 'സ്വിച്ച്', 'small']] },
  book: { ml: 'ബുക്ക് സ്റ്റാൾ', icon: '📚', room: 'store', wall: '#eef4ea', items: [
    ['പത്രം', 8, 'item', 'പത്രം', 'book'], ['ആഴ്ചപ്പതിപ്പ്', 30, 'item', 'ആഴ്ചപ്പതിപ്പ്', 'book'], ['നോട്ട്ബുക്ക്', 45, 'item', 'നോട്ട്ബുക്ക്', 'book'], ['പേന (5)', 50, 'item', 'പേന', 'small'], ['നോവൽ', 299, 'item', 'നോവൽ', 'book']] },
  studio: { ml: 'സ്റ്റുഡിയോ', icon: '📸', room: 'studio', wall: '#2b2b2b', items: [['പാസ്പോർട്ട് ഫോട്ടോ', 100, 'photo', 1, 'camera'], ['സ്റ്റുഡിയോ ഫോട്ടോ', 300, 'photo', 1, 'camera']] },
  barber: { ml: 'ബാർബർ ഷോപ്പ്', icon: '💈', room: 'barber', wall: '#f2f6fa', items: [
    ['ഹെയർകട്ട്: ഷോർട്ട്', 150, 'hair', 1, 'chair'], ['ഹെയർകട്ട്: സൈഡ് പാർട്ടിംഗ്', 150, 'hair', 0, 'chair'], ['ഹെയർകട്ട്: സ്പൈക്ക്', 180, 'hair', 2, 'chair'],
    ['താടി വെക്കാം / ട്രിം', 80, 'beard', 1, 'chair'], ['താടി ഷേവ്', 80, 'beard', 0, 'chair'], ['മീശ വെക്കാം / എടുക്കാം', 60, 'mu', 1, 'chair']] },
  fruits: { ml: 'പഴക്കട', icon: '🍌', room: 'store', wall: '#fff4e0', items: [
    food('നേന്ത്രപ്പഴം 1kg', 60, 40, 'fruit'), food('മാമ്പഴം 1kg', 120, 40, 'fruit'), food('പൈനാപ്പിൾ', 70, 40, 'fruit'), food('ചക്ക', 120, 70, 'fruit'), food('ആപ്പിൾ 1kg', 220, 40, 'fruit')] },
  super: { ml: 'സൂപ്പർ മാർക്കറ്റ്', icon: '🛒', room: 'store', wall: '#eef6fb', items: [
    ['അരി 5kg', 260, 'item', 'അരി', 'sack'], ['വെളിച്ചെണ്ണ 1L', 230, 'item', 'വെളിച്ചെണ്ണ', 'bottle'], food('ബിസ്കറ്റ്', 20, 20, 'box'),
    ['ചായപ്പൊടി 250g', 130, 'item', 'ചായപ്പൊടി', 'box'], ['സോപ്പ്', 45, 'item', 'സോപ്പ്', 'box'], ['പാൽ 500ml', 30, 'item', 'പാൽ', 'bottle']] },
  chicken: { ml: 'ചിക്കൻ സ്റ്റാൾ', icon: '🐔', room: 'counter', wall: '#f7f2ee', items: [['ചിക്കൻ 1kg', 220, 'item', 'ചിക്കൻ', 'box'], ['മുട്ട (12)', 84, 'item', 'മുട്ട', 'box']] },
  travels: { ml: 'ട്രാവൽസ്', icon: '🎫', room: 'counter', wall: '#eaf0fb', items: [
    ['KSRTC ഡിപ്പോയിലേക്ക്', 25, 'ride', 'ksrtc', 'ticket'], ['ബസ് സ്റ്റാൻഡിലേക്ക്', 25, 'ride', 'busstand', 'ticket'], ['നോട്ടമല വ്യൂ പോയിന്റ്', 40, 'ride', 'viewpoint', 'ticket'], ['എം ഇ എസ് കല്ലടി കോളേജ്', 35, 'ride', 'mes', 'ticket']] },
};

const BY_EN = { 'TEA STALL': 'tea', TEXTILES: 'textile', MOBILES: 'mobile', BAKERY: 'bakery', MEDICALS: 'medical', 'FANCY STORE': 'fancy', HOTEL: 'hotel', 'JUICE CORNER': 'juice', FOOTWEAR: 'footwear', HARDWARES: 'hardware', ELECTRICALS: 'electrical', 'BOOK STALL': 'book', STUDIO: 'studio', 'BARBER SHOP': 'barber', FRUITS: 'fruits', JEWELLERY: 'jewellery', SUPERMARKET: 'super', 'CHICKEN STALL': 'chicken', 'BIRIYANI HOUSE': 'biriyani', TRAVELS: 'travels', 'MEALS READY': 'hotel', THATTUKADA: 'thattukada', RESTAURANT: 'restaurant', 'FAMILY RESTAURANT': 'restaurant', 'COOL BAR': 'juice', 'VEG HOTEL': 'veghotel', 'TEA SHOP': 'tea' };
// Real Mannarkkad places, each with what it really is:
// G-Mart = home appliances & electronics; myG = mobiles, laptops, appliances; IMAGE = mobiles & computers;
// Chef Palat = Kerala restaurant (sadya, porotta, mandi, broast in its reviews); Ashirvad Homes = homestay.
const BY_ID = { gmart: 'appliance', myg: 'digital', image: 'mobcomp', ktdc: 'ktdc', chefpalat: 'restaurant', achayans: 'finedine', kfc: 'fastfood', ambadi: 'sweets', yessar: 'sweets', saya: 'bakery', goldpark: 'aquarium', align: 'media', shivasakthi: 'cinema', nursing: 'hospital', alma: 'hospital', uhwc: 'govthealth', sbi: 'bank', supplyco: 'ration', ktm: 'school', iti: 'iti', mes: 'college', capital: 'hotelstay', ashirvad: 'homestay', pwd: 'resthouse', tvs: 'bikeshop', viewpoint: 'view' };
export function catOf(shop) { return (shop.cat && CATS[shop.cat] ? shop.cat : null) || BY_ID[shop.id] || BY_EN[shop.en] || 'fancy'; }

// A few true questions for the school & college quiz
export const QUIZ = [
  ['മണ്ണാർക്കാട് ഏത് ജില്ലയിലാണ്?', ['പാലക്കാട്', 'മലപ്പുറം', 'തൃശ്ശൂർ'], 0],
  ['സൈലന്റ് വാലിയിലൂടെ ഒഴുകുന്ന പുഴ?', ['കുന്തിപ്പുഴ', 'ഭാരതപ്പുഴ', 'പെരിയാർ'], 0],
  ['കേരളത്തിൽ എത്ര ജില്ലകൾ?', ['14', '12', '16'], 0],
  ['കേരളപ്പിറവി ദിനം?', ['നവംബർ 1', 'ജനുവരി 26', 'ഓഗസ്റ്റ് 15'], 0],
  ['കേരളത്തിന്റെ തലസ്ഥാനം?', ['തിരുവനന്തപുരം', 'കൊച്ചി', 'കോഴിക്കോട്'], 0],
  ['കേരളത്തിലെ ഏറ്റവും നീളം കൂടിയ പുഴ?', ['പെരിയാർ', 'ഭാരതപ്പുഴ', 'പമ്പ'], 0],
  ['കേരളത്തിന്റെ സംസ്ഥാന പക്ഷി?', ['മലമുഴക്കി വേഴാമ്പൽ', 'മയിൽ', 'തത്ത'], 0],
  ['കേരളത്തിന്റെ സംസ്ഥാന പുഷ്പം?', ['കണിക്കൊന്ന', 'താമര', 'മുല്ല'], 0],
  ['കേരളത്തിലെ ഏറ്റവും ഉയരമുള്ള കൊടുമുടി?', ['ആനമുടി', 'ചെമ്പ്ര', 'അഗസ്ത്യകൂടം'], 0],
  ['മണ്ണാർക്കാട് നിന്ന് ആനക്കട്ടി റോഡ് പോകുന്നത് എങ്ങോട്ട്?', ['അട്ടപ്പാടി', 'കോഴിക്കോട്', 'പാലക്കാട് ടൗൺ'], 0],
];

// Wallet: game coins only. Built so a premium plan can top it up later.
export const Wallet = {
  // two pockets, like real life: bank balance (paid by UPI) and cash in hand (from the ATM).
  // Everything is game coins only; nothing here is real money.
  bank() { return +(localStorage.getItem('nv_coins') ?? 1000); },
  cash() { if (localStorage.getItem('nv_cash') === null) localStorage.setItem('nv_cash', '150'); return +localStorage.getItem('nv_cash'); },
  get() { return this.bank() + this.cash(); },
  set(v) { localStorage.setItem('nv_coins', String(Math.max(0, Math.round(v)))); },
  setCash(v) { localStorage.setItem('nv_cash', String(Math.max(0, Math.round(v)))); },
  log(k, a) { try { const l = JSON.parse(localStorage.getItem('nv_txn') || '[]'); l.unshift({ t: Date.now(), k, a: Math.round(a) }); localStorage.setItem('nv_txn', JSON.stringify(l.slice(0, 12))); } catch { } },
  txns() { try { return JSON.parse(localStorage.getItem('nv_txn') || '[]'); } catch { return []; } },
  add(v, k = 'credit') { if (!v) return; this.set(this.bank() + v); if (v >= 20) this.log(k, v); },
  // UPI from the bank first, the rest from cash in hand
  spend(v, k = 'upi') { if (this.get() < v) return false; const b = Math.min(this.bank(), v); this.set(this.bank() - b); if (v - b > 0) this.setCash(this.cash() - (v - b)); if (v >= 20) this.log(k, -v); return true; },
  // tea stalls, thattukadas and bus conductors take cash only
  spendCash(v) { if (this.cash() < v) return false; this.setCash(this.cash() - v); return true; },
  withdraw(v) { if (v <= 0 || this.bank() < v) return false; this.set(this.bank() - v); this.setCash(this.cash() + v); this.log('atm', -v); return true; },
  bag() { try { return JSON.parse(localStorage.getItem('nv_bag') || '{}'); } catch { return {}; } },
  addItem(name) { const b = this.bag(); b[name] = (b[name] || 0) + 1; localStorage.setItem('nv_bag', JSON.stringify(b)); },
  home() { try { return JSON.parse(localStorage.getItem('nv_home') || '{}'); } catch { return {}; } },
  addHome(name) { const b = this.home(); b[name] = (b[name] || 0) + 1; localStorage.setItem('nv_home', JSON.stringify(b)); },
  daily() { const d = new Date().toDateString(); if (localStorage.getItem('nv_daily') === d) return 0; localStorage.setItem('nv_daily', d); this.add(200); return 200; },
};

// Daily missions: three a day, the same for everyone on the same day
export const MISSIONS = [
  { id: 'tea', ml: 'ഒരു ചായക്കടയിൽ നിന്ന് ചായ കുടിക്കൂ', n: 1 },
  { id: 'auto', ml: 'ഓട്ടോയിൽ 2 യാത്രക്കാരെ എത്തിക്കൂ', n: 2 },
  { id: 'deliver', ml: 'ബൈക്കിൽ ഒരു ഫുഡ് ഡെലിവറി ചെയ്യൂ', n: 1 },
  { id: 'race', ml: 'ഒരു റേസ് പൂർത്തിയാക്കൂ', n: 1 },
  { id: 'star', ml: '3 കടകൾക്ക് സ്റ്റാർ കൊടുക്കൂ', n: 3 },
  { id: 'enter', ml: '5 കടകളിൽ കയറൂ', n: 5 },
  { id: 'view', ml: 'നോട്ടമല വ്യൂ പോയിന്റിൽ എത്തൂ', n: 1 },
  { id: 'bus', ml: 'ബസ്സിൽ ഒരു യാത്ര ചെയ്യൂ', n: 1 },
  { id: 'wear', ml: 'തുണിക്കടയിൽ നിന്ന് പുതിയ ഡ്രസ്സ് വാങ്ങൂ', n: 1 },
  { id: 'event', ml: 'ഒരു ടൗൺ ഇവന്റിൽ ചേരൂ', n: 1 },
  { id: 'quiz', ml: 'സ്കൂളിലോ കോളേജിലോ ക്വിസ് ജയിക്കൂ', n: 1 },
  { id: 'football', ml: 'ഫുട്ബോൾ ഗ്രൗണ്ടിൽ ഒരു മാച്ച് കളിക്കൂ', n: 1 },
  { id: 'carrom', ml: 'ക്ലബ്ബിൽ ഒരു ക്യാരംസ് കളിക്കൂ', n: 1 },
  { id: 'atm', ml: 'ATM-ൽ നിന്ന് ക്യാഷ് എടുക്കൂ', n: 1 },
  { id: 'fish', ml: 'ചൂണ്ടയിട്ട് 2 മീൻ പിടിക്കൂ', n: 2 },
  { id: 'teajob', ml: 'ചായക്കടയിൽ ഒരു ഷിഫ്റ്റ് ചായ അടിക്കൂ', n: 1 },
];
export function todaysMissions(date = new Date()) {
  const day = Math.floor((date.getTime() + 5.5 * 3600e3) / 86400e3); // India day
  const pick = []; let s = (day * 2654435761) >>> 0;
  while (pick.length < 3) { s = (Math.imul(s, 1103515245) + 12345) >>> 0; const m = MISSIONS[(s >>> 8) % MISSIONS.length]; if (!pick.includes(m)) pick.push(m); }
  return { day, list: pick };
}
