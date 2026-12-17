// What you can do inside each kind of shop. Prices are in game coins (no real money).
// Effects: energy (sprint fuel), shirt / lower (changes your clothes), item (goes to your bag),
// gold (shown on your character), shave (moustache on/off), photo (share card), ride (bus ticket), heal.
export const CATS = {
  bikeshop: { ml: 'ബൈക്ക് ഷോറൂം', icon: '🏍️', items: [['ഹെൽമെറ്റ്', 150, 'item', 'ഹെൽമെറ്റ്'], ['ബൈക്ക് സർവീസ്', 100, 'item', 'ബൈക്ക് സർവീസ് കൂപ്പൺ'], ['റൈഡിങ് ഗ്ലൗസ്', 60, 'item', 'റൈഡിങ് ഗ്ലൗസ്']] },
  fastfood: { ml: 'ഫാസ്റ്റ് ഫുഡ്', icon: '🍗', items: [['ചിക്കൻ ബക്കറ്റ്', 90, 'energy', 60], ['ബർഗർ', 45, 'energy', 30], ['കോള', 20, 'energy', 10]] },
  tea: { ml: 'ചായക്കട', icon: '☕', items: [['ചായ', 12, 'energy', 40], ['കട്ടൻ ചായ', 8, 'energy', 30], ['പഴംപൊരി', 15, 'energy', 35], ['ഉഴുന്നുവട', 10, 'energy', 30], ['സമൂസ', 12, 'energy', 30]] },
  hotel: { ml: 'ഹോട്ടൽ', icon: '🍛', items: [['ഊണ്', 80, 'energy', 100], ['പൊറോട്ട ബീഫ്', 90, 'energy', 100], ['അപ്പം മുട്ടക്കറി', 60, 'energy', 80], ['ചിക്കൻ ഫ്രൈ', 120, 'energy', 100]] },
  biriyani: { ml: 'ബിരിയാണി', icon: '🍗', items: [['ചിക്കൻ ബിരിയാണി', 140, 'energy', 100], ['ബീഫ് ബിരിയാണി', 150, 'energy', 100], ['കുഴിമന്തി', 220, 'energy', 100]] },
  bakery: { ml: 'ബേക്കറി', icon: '🍰', items: [['ലഡു', 10, 'energy', 25], ['ഹൽവ', 40, 'energy', 40], ['പഫ്സ്', 20, 'energy', 35], ['കേക്ക്', 350, 'item', 'കേക്ക്'], ['ചിപ്സ്', 30, 'energy', 20]] },
  juice: { ml: 'ജ്യൂസ്', icon: '🥤', items: [['നാരങ്ങാവെള്ളം', 15, 'energy', 30], ['ഷാർജ ഷേക്ക്', 60, 'energy', 60], ['ഫലൂദ', 90, 'energy', 70]] },
  textile: { ml: 'തുണിക്കട', icon: '👕', items: [['വെള്ള ഷർട്ട്', 450, 'shirt', 0], ['ചുവപ്പ് ഷർട്ട്', 450, 'shirt', 1], ['നീല ഷർട്ട്', 450, 'shirt', 2], ['പച്ച ഷർട്ട്', 450, 'shirt', 3], ['ഓറഞ്ച് ഷർട്ട്', 450, 'shirt', 4], ['വയലറ്റ് ഷർട്ട്', 450, 'shirt', 5], ['മഞ്ഞ ഷർട്ട്', 450, 'shirt', 6], ['കറുപ്പ് ഷർട്ട്', 450, 'shirt', 8], ['മുണ്ട്', 300, 'lower', 0], ['കള്ളിമുണ്ട്', 250, 'lower', 1], ['ജീൻസ്', 900, 'lower', 2], ['പാന്റ്സ്', 700, 'lower', 3]] },
  jewellery: { ml: 'ജ്വല്ലറി', icon: '💍', items: [['സ്വർണ മാല', 2500, 'gold', 'chain'], ['മോതിരം', 900, 'item', 'സ്വർണ മോതിരം'], ['വള', 1500, 'item', 'സ്വർണ വള'], ['വെള്ളി കൊലുസ്', 400, 'item', 'വെള്ളി കൊലുസ്']] },
  mobile: { ml: 'മൊബൈൽ', icon: '📱', items: [['ഫോൺ കവർ', 150, 'item', 'ഫോൺ കവർ'], ['ഇയർഫോൺ', 400, 'item', 'ഇയർഫോൺ'], ['പുതിയ ഫോൺ', 4000, 'item', 'പുതിയ ഫോൺ'], ['റീചാർജ്', 100, 'item', 'റീചാർജ്']] },
  medical: { ml: 'മെഡിക്കൽസ്', icon: '💊', items: [['ബാം', 30, 'energy', 20], ['ORS', 20, 'energy', 50], ['മാസ്ക്', 10, 'item', 'മാസ്ക്']] },
  hospital: { ml: 'ആശുപത്രി', icon: '🏥', items: [['ചെക്കപ്പ്', 0, 'energy', 100]] },
  fancy: { ml: 'ഫാൻസി', icon: '🎁', items: [['കൂളിംഗ് ഗ്ലാസ്', 200, 'item', 'കൂളിംഗ് ഗ്ലാസ്'], ['കളിപ്പാട്ടം', 150, 'item', 'കളിപ്പാട്ടം'], ['ഗിഫ്റ്റ്', 250, 'item', 'ഗിഫ്റ്റ്']] },
  footwear: { ml: 'ചെരുപ്പ്', icon: '👟', items: [['ചെരുപ്പ്', 250, 'item', 'ചെരുപ്പ്'], ['ഷൂസ്', 1200, 'item', 'ഷൂസ്']] },
  hardware: { ml: 'ഹാർഡ്‌വെയർ', icon: '🔧', items: [['സ്പാനർ', 120, 'item', 'സ്പാനർ'], ['പെയിന്റ്', 600, 'item', 'പെയിന്റ്']] },
  electrical: { ml: 'ഇലക്ട്രിക്കൽ', icon: '💡', items: [['ബൾബ്', 80, 'item', 'LED ബൾബ്'], ['ഫാൻ', 1800, 'item', 'ഫാൻ']] },
  book: { ml: 'ബുക്ക് സ്റ്റാൾ', icon: '📚', items: [['പത്രം', 8, 'item', 'പത്രം'], ['നോട്ട്ബുക്ക്', 40, 'item', 'നോട്ട്ബുക്ക്'], ['നോവൽ', 250, 'item', 'നോവൽ']] },
  studio: { ml: 'സ്റ്റുഡിയോ', icon: '📸', items: [['ഫോട്ടോ എടുക്കുക', 50, 'photo', 1]] },
  barber: { ml: 'ബാർബർ', icon: '💈', items: [['മുടി വെട്ട്', 120, 'item', 'പുതിയ ഹെയർകട്ട്'], ['മീശ വെക്കുക / എടുക്കുക', 60, 'shave', 1]] },
  fruits: { ml: 'പഴക്കട', icon: '🍌', items: [['നേന്ത്രപ്പഴം', 20, 'energy', 25], ['മാമ്പഴം', 40, 'energy', 30], ['ചക്ക', 80, 'energy', 60]] },
  super: { ml: 'സൂപ്പർ മാർക്കറ്റ്', icon: '🛒', items: [['അരി 5kg', 250, 'item', 'അരി'], ['വെളിച്ചെണ്ണ', 220, 'item', 'വെളിച്ചെണ്ണ'], ['ബിസ്കറ്റ്', 20, 'energy', 20], ['ചായപ്പൊടി', 120, 'item', 'ചായപ്പൊടി']] },
  chicken: { ml: 'ചിക്കൻ', icon: '🐔', items: [['ചിക്കൻ 1kg', 220, 'item', 'ചിക്കൻ'], ['മുട്ട', 8, 'item', 'മുട്ട']] },
  travels: { ml: 'ട്രാവൽസ്', icon: '🎫', items: [['KSRTC ഡിപ്പോ ടിക്കറ്റ്', 25, 'ride', 'ksrtc'], ['ബസ് സ്റ്റാൻഡ് ടിക്കറ്റ്', 25, 'ride', 'busstand'], ['നോട്ടമല ടിക്കറ്റ്', 40, 'ride', 'viewpoint']] },
  cinema: { ml: 'സിനിമ', icon: '🎬', items: [['സിനിമ ടിക്കറ്റ്', 150, 'movie', 1], ['പോപ്കോൺ', 80, 'energy', 30]] },
  aquarium: { ml: 'അക്വേറിയം', icon: '🐠', items: [['ഗോൾഡ് ഫിഷ്', 60, 'item', 'ഗോൾഡ് ഫിഷ്'], ['ചെറിയ അക്വേറിയം', 900, 'item', 'അക്വേറിയം']] },
  media: { ml: 'പ്രിന്റിംഗ് • ഡിസൈനിംഗ് • മാർക്കറ്റിംഗ്', icon: '🎨', items: [['വിസിറ്റിംഗ് കാർഡ്', 300, 'item', 'വിസിറ്റിംഗ് കാർഡ്'], ['പോസ്റ്റർ ഡിസൈൻ', 500, 'item', 'പോസ്റ്റർ'], ['ഫ്ലക്സ് ബോർഡ്', 800, 'item', 'ഫ്ലക്സ് ബോർഡ്']] },
  bank: { ml: 'ബാങ്ക്', icon: '🏦', items: [['ബാലൻസ് നോക്കുക', 0, 'balance', 1]] },
  ration: { ml: 'സപ്ലൈകോ', icon: '🛍️', items: [['അരി', 120, 'item', 'സപ്ലൈകോ അരി'], ['പഞ്ചസാര', 30, 'item', 'പഞ്ചസാര']] },
  school: { ml: 'സ്കൂൾ', icon: '🏫', items: [] },
  stay: { ml: 'താമസം', icon: '🏨', items: [['ഒരു രാത്രി', 1200, 'energy', 100]] },
  view: { ml: 'വ്യൂ പോയിന്റ്', icon: '⛰️', items: [['ഫോട്ടോ എടുക്കുക', 0, 'photo', 1]] },
};

const BY_EN = { 'TEA STALL': 'tea', TEXTILES: 'textile', MOBILES: 'mobile', BAKERY: 'bakery', MEDICALS: 'medical', 'FANCY STORE': 'fancy', HOTEL: 'hotel', 'JUICE CORNER': 'juice', FOOTWEAR: 'footwear', HARDWARES: 'hardware', ELECTRICALS: 'electrical', 'BOOK STALL': 'book', STUDIO: 'studio', 'BARBER SHOP': 'barber', FRUITS: 'fruits', JEWELLERY: 'jewellery', SUPERMARKET: 'super', 'CHICKEN STALL': 'chicken', 'BIRIYANI HOUSE': 'biriyani', TRAVELS: 'travels' };
const BY_ID = { ktdc: 'hotel', chefpalat: 'hotel', ambadi: 'bakery', yessar: 'bakery', saya: 'bakery', gmart: 'super', myg: 'mobile', image: 'mobile', goldpark: 'aquarium', align: 'media', shivasakthi: 'cinema', nursing: 'hospital', uhwc: 'hospital', sbi: 'bank', supplyco: 'ration', ktm: 'school', iti: 'school', ashirvad: 'stay', pwd: 'stay', viewpoint: 'view', capital: 'stay', achayans: 'hotel', tvs: 'bikeshop', kfc: 'fastfood', mes: 'school', alma: 'hospital' };
export function catOf(shop) { return BY_ID[shop.id] || BY_EN[shop.en] || 'fancy'; }

// Wallet: game coins only. Built so a premium plan can top it up later.
export const Wallet = {
  get() { return +(localStorage.getItem('nv_coins') ?? 1000); },
  set(v) { localStorage.setItem('nv_coins', String(Math.max(0, Math.round(v)))); },
  add(v) { this.set(this.get() + v); },
  spend(v) { if (this.get() < v) return false; this.set(this.get() - v); return true; },
  bag() { try { return JSON.parse(localStorage.getItem('nv_bag') || '{}'); } catch { return {}; } },
  addItem(name) { const b = this.bag(); b[name] = (b[name] || 0) + 1; localStorage.setItem('nv_bag', JSON.stringify(b)); },
  daily() { const d = new Date().toDateString(); if (localStorage.getItem('nv_daily') === d) return 0; localStorage.setItem('nv_daily', d); this.add(200); return 200; },
};
