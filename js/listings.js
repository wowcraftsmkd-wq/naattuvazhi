// Shop data that Creator Kerala has checked.
// PINS: GPS points the Creator Kerala team took standing at each shop's door, { id: [lat, lon] }.
//   They move a shop to its true spot. Roads still come from OpenStreetMap.
// LISTINGS: a shop owner's own name and board photo, added only after Creator Kerala verifies the owner:
//   { id: { ml, en, photo } }  (photo = a path in the game's folder)
// ADDED: shops an owner asked to add where the map has none:
//   { id, lat, lon, ml, en, cat, size: [w, d], h }
export const PINS = {};
export const LISTINGS = {};
export const ADDED = [];

// OFFERS: real offers at shops whose owner Creator Kerala has verified. Only Creator Kerala adds them here,
//   or the owner posts them after approval (no spam: only approved owners). Each one ends by itself after "to".
//   { id, shop: shop id, title, price: '₹50' or '', photo: path or '', from: 'YYYY-MM-DD', to: 'YYYY-MM-DD',
//     featured: true for the paid "featured offer" slot (top of the list, gold board), demo: true for a sample }
export const OFFERS = [
];
// EVENTS: real Mannarkkad programmes (festivals, sales, sevens matches, meetings), added by Creator Kerala.
//   { id, title, date: 'YYYY-MM-DD' ('today' only for the demo), time: '18:00', place: a place or shop id, or [lat, lon], placeMl, icon, demo }
export const TOWN_EVENTS = [
  { id: 'demo-ev', title: 'ഡെമോ: മണ്ണാർക്കാട് പരിപാടി ഇങ്ങനെ കാണും', date: 'today', time: '18:00', place: 'busstand', icon: '🎉', demo: true },
];

// ---- Shop owners ----
// Owners send their shop details from inside the game. Creator Kerala approves them on dashboard.html.
// ADMIN_PK is the public half of the dashboard key (made once on the admin's phone on dashboard.html).
// Only decisions signed by this key count; until it is set, requests can't be sent yet.
export const ADMIN_PK = '07eaf916f08dd0d18823ce157de28ef4fdc8f7e566491035ca1e2006fb082857';
// Offer ids taken down by hand.
export const REMOVED = [];
