DUBAI TRIP COMPANION · VERSION 1.1

FILES
- index.html: the single-file app (HTML, CSS and application JavaScript are embedded).
- service-worker.js: required for offline app-shell caching and opportunistic map-tile caching.

PUBLISHING
1. Upload both files to the same folder in a static HTTPS host (for example, GitHub Pages).
2. Keep the filename service-worker.js unchanged and in the same folder as index.html.
3. Open the published HTTPS page in Safari while online once. Allow the page to finish loading so the app shell and map library can be cached.
4. Add the page to the iPhone Home Screen if you want an app-like shortcut.
5. Open the app online before travel. Map tiles are cached only as they are viewed; the whole Dubai map is not pre-downloaded.

DATA
- App records are stored in browser localStorage; uploaded documents and tickets use IndexedDB.
- Use Settings & Backup to export a JSON backup regularly. The backup includes uploaded attachments.
- Do not clear Safari website data unless you have a backup.
- The app uses Leaflet from unpkg and OpenStreetMap tiles. A first online launch is required to fetch the map library and tiles. Attribution is shown in the map.

LIMITATIONS
- This package has passed JavaScript syntax checks and static inspection. An iPhone Safari/device test was not performed in this environment.
- Live exchange-rate refresh requires internet; the last successfully cached rate is used offline.
- Map tiles may be missing offline if they were not previously viewed and cached. Saved coordinates, markers and external map links remain available.
- Return-flight details were not supplied; add the ticket details in Bookings & Tickets. The Day 4 itinerary includes a return-flight placeholder rather than invented flight information.
