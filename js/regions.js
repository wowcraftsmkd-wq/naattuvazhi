// Regions beyond Kerala. The next big update brings the Gulf, where so many Malayalis live and work.
// This file is the groundwork: the countries and cities, their airports and money, Kerala's airports that fly
// there, and the jobs planned. Towns in the game are still Kerala only; a Gulf city id is 'g-' + city id.
// Positions are [longitude, latitude], the same as js/kerala.js.

export const KERALA_AIRPORTS = [
  { code: 'COK', en: 'Kochi (Nedumbassery)', ml: 'കൊച്ചി (നെടുമ്പാശ്ശേരി)', town: 'angamaly', at: [76.3917, 10.152] },
  { code: 'CCJ', en: 'Kozhikode (Karipur)', ml: 'കോഴിക്കോട് (കരിപ്പൂർ)', town: 'kondotty', at: [75.9553, 11.1368] },
  { code: 'TRV', en: 'Thiruvananthapuram', ml: 'തിരുവനന്തപുരം', town: 'thiruvananthapuram', at: [76.92, 8.4821] },
  { code: 'CNN', en: 'Kannur (Mattannur)', ml: 'കണ്ണൂർ (മട്ടന്നൂർ)', town: 'mattannur', at: [75.5472, 11.9186] },
];

// money: shown in the local way (dirham, riyal…) in the Gulf; coins stay one wallet across the game
export const GULF = [
  { id: 'ae', en: 'UAE', ml: 'യു.എ.ഇ', flag: '🇦🇪', cur: { code: 'AED', ml: 'ദിർഹം' }, cities: [
    { id: 'dubai', en: 'Dubai', ml: 'ദുബായ്', at: [55.2708, 25.2048], air: 'DXB' },
    { id: 'sharjah', en: 'Sharjah', ml: 'ഷാർജ', at: [55.4033, 25.3463], air: 'SHJ' },
    { id: 'abudhabi', en: 'Abu Dhabi', ml: 'അബുദാബി', at: [54.3773, 24.4539], air: 'AUH' },
    { id: 'ajman', en: 'Ajman', ml: 'അജ്മാൻ', at: [55.5136, 25.4052], air: 'SHJ' },
    { id: 'alain', en: 'Al Ain', ml: 'അൽ ഐൻ', at: [55.7605, 24.2075], air: 'AUH' },
  ] },
  { id: 'sa', en: 'Saudi Arabia', ml: 'സൗദി അറേബ്യ', flag: '🇸🇦', cur: { code: 'SAR', ml: 'റിയാൽ' }, cities: [
    { id: 'riyadh', en: 'Riyadh', ml: 'റിയാദ്', at: [46.6753, 24.7136], air: 'RUH' },
    { id: 'jeddah', en: 'Jeddah', ml: 'ജിദ്ദ', at: [39.1925, 21.4858], air: 'JED' },
    { id: 'dammam', en: 'Dammam', ml: 'ദമ്മാം', at: [50.1033, 26.4207], air: 'DMM' },
  ] },
  { id: 'qa', en: 'Qatar', ml: 'ഖത്തർ', flag: '🇶🇦', cur: { code: 'QAR', ml: 'റിയാൽ' }, cities: [
    { id: 'doha', en: 'Doha', ml: 'ദോഹ', at: [51.531, 25.2854], air: 'DOH' },
  ] },
  { id: 'om', en: 'Oman', ml: 'ഒമാൻ', flag: '🇴🇲', cur: { code: 'OMR', ml: 'റിയാൽ' }, cities: [
    { id: 'muscat', en: 'Muscat', ml: 'മസ്കറ്റ്', at: [58.4059, 23.588], air: 'MCT' },
    { id: 'salalah', en: 'Salalah', ml: 'സലാല', at: [54.0924, 17.0151], air: 'SLL' },
  ] },
  { id: 'kw', en: 'Kuwait', ml: 'കുവൈത്ത്', flag: '🇰🇼', cur: { code: 'KWD', ml: 'ദിനാർ' }, cities: [
    { id: 'kuwaitcity', en: 'Kuwait City', ml: 'കുവൈത്ത് സിറ്റി', at: [47.9774, 29.3759], air: 'KWI' },
  ] },
  { id: 'bh', en: 'Bahrain', ml: 'ബഹ്റൈൻ', flag: '🇧🇭', cur: { code: 'BHD', ml: 'ദിനാർ' }, cities: [
    { id: 'manama', en: 'Manama', ml: 'മനാമ', at: [50.586, 26.2285], air: 'BAH' },
  ] },
];

// jobs planned for the Gulf, building on the Kerala ones (js/work.js)
export const GULF_JOBS = [
  { id: 'taxi', ml: 'ടാക്സി', icon: '🚕' }, { id: 'delivery', ml: 'ഡെലിവറി ബൈക്ക്', icon: '🛵' },
  { id: 'baqala', ml: 'ബഖാല (ഗ്രോസറി)', icon: '🏪' }, { id: 'cafeteria', ml: 'കഫ്റ്റീരിയ • ചായ, പൊറോട്ട', icon: '☕' },
  { id: 'site', ml: 'കൺസ്ട്രക്ഷൻ സൈറ്റ്', icon: '🏗️' }, { id: 'office', ml: 'ഓഫീസ് ജോലി', icon: '💼' },
];

export const gulfCountry = id => GULF.find(c => c.id === id) || null;
export const gulfCity = id => { for (const c of GULF) { const m = c.cities.find(x => 'g-' + x.id === id || x.id === id); if (m) return { ...m, country: c }; } return null; };
export const isGulf = townId => typeof townId === 'string' && townId.startsWith('g-');
export const regionOf = townId => (isGulf(townId) ? 'gulf' : 'kerala');
