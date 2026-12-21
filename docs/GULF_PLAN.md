# Gulf update plan (groundwork done Dec 21 2026)

What is already in the game:
- js/regions.js: UAE, Saudi Arabia, Qatar, Oman, Kuwait, Bahrain with their main Malayali cities (Dubai, Sharjah, Abu Dhabi, Ajman, Al Ain, Riyadh, Jeddah, Dammam, Doha, Muscat, Salalah, Kuwait City, Manama), each city's airport code and the local money name; Kerala's four airports (Kochi, Kozhikode, Thiruvananthapuram, Kannur) tied to the towns they sit by; the planned Gulf jobs.
- Players can mark that they play from the Gulf (☰ menu). Their flag shows next to their name, the online counter shows how many play from the Gulf, and the district panel lists them by country.
- The 🧭 go panel shows the Gulf as coming in the next update.
- Town ids for Gulf cities will be 'g-' + city id (isGulf / regionOf in regions.js), so multiplayer rooms, presence notes and the online list work unchanged.
- Towns already connect by highways (js/world.js), so an airport road can be one more highway out of Angamaly, Kondotty, Thiruvananthapuram and Mattannur.

Next update (to build):
1. Airport: a terminal at the four airport towns at the end of an airport highway; check-in counter, boarding gate.
2. Flight: a short cabin scene with a window view, a Malayalam announcement and the flight time; landing loads the Gulf city ('g-dubai' etc.).
3. Gulf city generator: wide roads with more lanes, roundabouts, palms in the median, glass towers, villas, Malayali shops (baqala, cafeteria with chai and porotta, Kerala hotels, gold shops), metro look for Dubai, desert edge, hot sky. The sky follows each country's own clock.
4. Money: the same coin wallet everywhere; prices shown with the local name (dirham, riyal, dinar). No real exchange rates, since those change every day.
5. Gulf jobs: taxi, delivery bike, baqala, cafeteria, construction site, office.
6. Kerala–Gulf connection: video-call-style voice between a Gulf player and family in their home town, sending coins home, festivals (Onam, Eid, Vishu, Christmas) shared on both sides.
