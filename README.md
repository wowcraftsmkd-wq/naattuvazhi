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
