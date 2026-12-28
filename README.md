# നാട്ടുവഴി (Naattuvazhi)

A browser multiplayer town game. First town: Mannarkkad, Kerala, laid out from the real map (NH 966, bus stand, Kodathippadi, Kunthipuzha and Nellipuzha bridges, real shops and landmarks).

- Open the link, pick a name and hometown, play. No install, works on phone and computer.
- Walk, drive cars/autos/bikes/jeeps, ride buses, race, chat, push-to-talk voice.
- Enter shops and use their service with in-game coins; give 1–5 stars once per shop.
- Permanent device account (no sign-up), locked name, optional round photo.

Static site: `index.html`, `style.css`, `js/`, `vendor/` (Three.js, Trystero + nostr-tools bundle). Host on GitHub Pages.

## All Kerala

84 towns across all 14 districts and 61 taluks, each placed at its real location with its real neighbour towns, coast, backwater or high-range setting. Only Mannarkkad's streets and shops are traced from the map; the other towns' street layouts are generated models and the game says so.

District and taluk boundaries and town locations come from the Datameet Kerala maps ([geohacker/kerala](https://github.com/geohacker/kerala), census 2011, CC BY 2.5 India). `tools/build_kerala.py` builds `js/kerala.js` from those files.

Mannarkkad map data © OpenStreetMap contributors (ODbL).

## Tourist places

116 of Kerala's main tourist places across all 14 districts (`js/tourism.js`), picked from Kerala Tourism and district tourism (DTPC) lists, each at its real location (to about a kilometre) and checked to fall inside its own district on the Datameet map. Each is a small scene built by its kind in `js/spots.js` (beach, waterfall, dam, hill, viewpoint, backwater, lake, island, forest, fort, palace, temple, church, mosque, museum, cave, park): original simple models, not copies of the real sites.

## Languages

Malayalam and English. All English is in `js/i18n_en.js`, keyed by the Malayalam text; `python3 tools/i18n_check.py` lists any text still missing its English.

## Work and coins

`js/work.js`. Every job pays game coins only (no real money): 🛺 auto with a running meter (₹30 minimum, ₹15 a km, 50% more at night), 🏍️ food delivery against the clock, ☕ pulling tea, 🎣 fishing (fish differ for ponds, rivers, backwaters and the sea), 🌾 farming in the paddy fields (grows in real time, even while you're away) and 🚌 a town bus route. Work coins raise your level and count towards a daily goal with a streak bonus; the week's earnings go on a leaderboard per home town. Coins buy your own auto or bike (no daily rent), a better rod, a boat, more plots, a helmet, and a name painted on the back of your auto. AI cameras on main roads fine speeding over 50 km/h and riding without a helmet (the first time each day is a warning). Graphics can be set to low, medium or high in the menu.

## People online

`js/people.js`. Each player sends a small "I'm here" note about once a minute (a Nostr replaceable event, `nv-on1`): name, home, town and section, a rough spot, what they're doing and whether others may jump to them. The 👥 list shows everyone online across Kerala with search; tap a player (in the list, on their face in the world, or on the zoomed-out view) to jump next to them, in another town too and in their section. ⭐ friends come first and you hear when they come online. "Others can jump to me" can be turned off.

## Paintball arena
Opt-in team game (3v3 or 5v5) joined from a lobby, like football. Cartoon paint hits, no blood, never in town streets. Respawn after 3 s, cover in the yard, computer players fill empty spots. Off by default on child profiles; anyone can turn it off in the ☰ menu.

## Invite friends
"Invite friends" sits at the top of the menu. Each player's link carries their referral code: the new friend gets +300 coins once, the inviter +200 per friend (up to 10 a day). Invite count shows on the profile and there is a top inviters board. A one-time +100 coin bonus for following @creator_kerala__ on Instagram (honour system).

## Street life
People walking on the footpaths (fewer at night, umbrellas in rain), stray dogs that rest and bark, crows that fly off when you come close. Only drawn near the player; Low graphics uses fewer.

## Graphics (Low / Medium / High)
js/gfx.js holds the look. All textures are drawn in code (grass, Mangalore roof tiles, footpath pavers, forest on the hills, worn asphalt), so nothing extra downloads.
- Medium and High: lit 3D materials with light from the whole sky (reflections on glass, water and vehicle paint), sun shadows, smooth hills, windows with frames, sills, curtains and monsoon streaks, terrace water tanks, KSEB electric posts with wires, moving clouds and a sun in the sky, rippling water.
- High also adds a soft glow on bright things (lamps at night). vendor/post.js is three.js's own post-processing, bundled.
- Low keeps the old fast look. If a phone can't keep up in the first half minute, the game drops glow, then shadows, then sharpness by itself.

## Roads between towns
Every town builds a highway out towards each neighbouring town (about 650 m), with a green direction board, Kerala milestones and palms along it. Drive or walk to its end and you roll straight into the next town: same vehicle, same speed, arriving on that town's highway back to where you came from. The edge-of-town button still works for a quick jump. Highways are kept off buildings, rivers, ponds and landmarks, and town traffic stays inside town.

## Gulf (next update)
Groundwork is in: see docs/GULF_PLAN.md and js/regions.js. Players can already show they play from the Gulf with their country's flag.

## കൂവൽ കോഴി (voice hen game)
js/voicehen.js, opened only from the 🐔 button on the right side of the game screen (kept on its own so it can grow by itself). Your voice moves a nadan hen over paddy bunds, coconut-log bridges and a drifting vallam above the canal: talk to walk, shout to jump (louder is higher), keep shouting to flap. Crabs, screwpine thorns, swooping crows with a warning sign, falling coconuts, paddy grains to collect, three levels that unlock in turn, best time per level, coins. The mic sound is only measured on the phone (Web Audio), never sent anywhere. No mic: hold-to-walk and jump buttons. Optional selfie camera behind the course. Game sounds are muted while it is open so the mic doesn't hear them.

## ആമിയും കിട്ടുവും: കാട്ടുവഴി (kids & family story game)
js/kaattuvazhi.js (story, puzzles, notebook), js/kv_art.js (all drawing) and js/kv_audio.js (music and sound), opened only from the 🐿️ button on the right side of the game screen, or on its own page kaattuvazhi.html. Aami, a nine-year-old from Mannarkkad, finds Kittu, a Malabar giant squirrel lost at the bus stand, and takes him home towards Silent Valley, drawing the birds and animals she meets in her grandfather's forest notebook. Level 1: Mannarkkad bus stand (follow the chips crumbs and clues to the right bus), the market road (knock on jackfruits to find the ripe ones), Kunthipuzha (find the calling kingfisher by ear, spot a hidden pond heron, bring Kittu off a branch over the rising river with a bamboo pole; Aami never goes into the water). Tap to walk, hold to look closely, trace dots to sketch. 5 creatures (2 hidden bonuses), items in the bag, route stamps, 3 stars, coins. Malayalam and English. Everything is drawn and played in code; dialogue is read aloud by the phone's own voice where it has one for the language (a stand-in until recorded voices). Original characters and design.

## Profile photos
- New players are asked for a photo from the gallery (or camera) on the join screen; a second press goes in without one.
- Anyone can add or change it later: ☰ menu → 📷 എന്റെ ഫോട്ടോ, or tap your own avatar. First photo gives +50 coins. A gentle reminder shows every 3 days to players without one.
- The photo is cropped to a circle in the phone, shrunk to a 160px JPEG (about 10 KB) and kept in the player's profile on the free Nostr relays. No Firebase Storage, no paid plan.
- Shown on the name tag, character face (optional), profile, online list, friends and player cards.
- Children (age set to child) keep their photo on their own phone only; others see a cartoon face.
- Players can report a photo from a player's card; it disappears for them at once. The admin dashboard lists reported and new photos and can remove one for everyone (by photo, so a new proper photo from the same player shows again).

## മണ്ണാർക്കാട് സെവൻസ് (Mannarkkad Sevens)
- The 20 teams of the real 14th All India Sevens in Mannarkkad (names only; colours are the game's own). Data in js/sevens.js.
- Pick your team (☰ menu → 🏆 മണ്ണാർക്കാട് സെവൻസ്, or at the Mannarkkad ground): that is also your one vote.
- Team vote board at the ground with live counts; link that opens straight at the vote: `?town=mannarkkad&sevens=vote`.
- Floodlight cup: quarter-final, semi-final, final (2:30 each) against other teams, penalties on a draw; coins; team points table (win 3, draw 1, cup +5) from every player's record (Nostr events nv-7vote1 / nv-7st1).
- Sevens nights in matches: floodlights, bamboo galleries with a crowd, chenda, fireworks on goals, Malayalam commentary.
- Mannarkkad town: floodlit stadium with gallery and entrance arch, Christmas stars on shopfronts, bunting over the main roads near the bus stand, sevens flex boards.

## കിഡ്സ് കളരി (Kids Kalari) · `kids/`
A learning game for small children, opened from the 🧒 side button. Four ways to play: say the name (the phone's speech recognition listens, a parent's ✓ always works), make the word (drag jumbled letters into place, Malayalam letter blocks or English letters), trace letters with a finger, listen and touch the right picture. Sticker book, parents' corner (hold 🔒 for 2 seconds: voice, music, daily time limit, privacy note). No chat, no accounts, no ads; progress stays in localStorage. Source: `/mnt/project-files/kids-game/src/` (build.py bundles it into one plain script).
