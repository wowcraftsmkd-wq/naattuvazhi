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
