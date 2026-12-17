// Shop data that Align Media has checked.
// PINS: GPS points the Align Media team took standing at each shop's door, { id: [lat, lon] }.
//   They move a shop to its true spot. Roads still come from OpenStreetMap.
// LISTINGS: a shop owner's own name and board photo, added only after Align Media verifies the owner:
//   { id: { ml, en, photo } }  (photo = a path in the game's folder)
// ADDED: shops an owner asked to add where the map has none:
//   { id, lat, lon, ml, en, cat, size: [w, d], h }
export const PINS = {};
export const LISTINGS = {};
export const ADDED = [];

// OFFERS: real offers at shops whose owner Align Media has verified. Only Align Media adds them here,
//   from the owner's WhatsApp message (no spam: nobody else can post). Each one ends by itself after "to".
//   { id, shop: shop id, title, price: '₹50' or '', photo: path or '', from: 'YYYY-MM-DD', to: 'YYYY-MM-DD',
//     featured: true for the paid "featured offer" slot (top of the list, gold board), demo: true for a sample }
export const OFFERS = [
  { id: 'demo-align', shop: 'align', title: 'ഡെമോ: നിങ്ങളുടെ കടയുടെ ഓഫർ ഇങ്ങനെ കാണും', price: '', photo: '', from: '2026-12-17', to: '2027-01-31', featured: true, demo: true },
];
// EVENTS: real Mannarkkad programmes (festivals, sales, sevens matches, meetings), added by Align Media.
//   { id, title, date: 'YYYY-MM-DD' ('today' only for the demo), time: '18:00', place: a place or shop id, or [lat, lon], placeMl, icon, demo }
export const TOWN_EVENTS = [
  { id: 'demo-ev', title: 'ഡെമോ: മണ്ണാർക്കാട് പരിപാടി ഇങ്ങനെ കാണും', date: 'today', time: '18:00', place: 'busstand', icon: '🎉', demo: true },
];

// ---- Shop owners who post their own offers ----
// Align Media verifies a shop, then makes a signed "shop code" for its owner on admin.html.
// ALIGN_PUB is the public half of Align Media's key (made once on admin.html at the office).
// Until it is set, only the code DEMO works, as a demo on Align Media's own shop.
export const ALIGN_PUB = null;
// Codes or offers Align Media has taken down (by code id or offer id).
export const REMOVED = [];
