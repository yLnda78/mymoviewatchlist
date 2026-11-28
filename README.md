# THE CINEMA ARCHIVE — Vanilla HTML / CSS / JavaScript

A frontend-only Hollywood filmography encyclopedia and personal movie tracker.

## Files
- `index.html` — application layout and views
- `style.css` — cinematic editorial design
- `app.js` — TMDB integration, archive rendering, search/filter/sort, tracking, statistics, backup
- `actors.json` — initial 20-actor directory
- `genres.json` — genre explorer categories

## No build tools
Open `index.html` directly for the shell UI. For browser API requests and reliable JSON loading, run from a static host such as GitHub Pages. No npm, Node, Next.js, TypeScript, or Vercel build is needed.

## TMDB connection
1. Create a TMDB account and request an API key: https://developer.themoviedb.org/docs
2. Open the site and click the gear icon.
3. Paste your TMDB API Read Access Token (recommended) or v3 API key.
4. Save, then open Actors and click **LOAD ALL FILMOGRAPHIES**.
5. The app searches the actor names and retrieves their movie acting credits. Individual movie details (runtime, director, cast, production, synopsis) are loaded when opening a movie.

TMDB API access is required to populate live movie and actor data. This project does not ship with a fabricated static filmography. Credits returned by TMDB are movie acting credits; television, shorts, documentaries, uncredited appearances and upcoming projects may need additional research/verification and are not guaranteed by the initial API import. Missing metadata is shown as unavailable.

TMDB attribution: This product uses the TMDB API but is not endorsed or certified by TMDB. Follow TMDB branding/attribution requirements before public distribution.

## Personal data
Watch status, favorites, ratings, reviews, notes and viewing dates are saved in this browser's LocalStorage. Export JSON regularly to back up your personal collection. Import restores the personal tracking data. It does not sync between devices or browsers.

## Publish to GitHub Pages
Upload all five files to the repository root:
`index.html`, `style.css`, `app.js`, `actors.json`, `genres.json`.
Then Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.

## Features implemented
- 20 actor directory and individual profile/filmography views
- Shared movie records keyed by TMDB movie ID, with multiple actor credits linked to one record
- Movie archive, details, director directory and genre explorer
- Global search plus archive search, actor/genre/year/watch-status filters and sorting
- Five watch statuses: Want to Watch, Currently Watching, Watched, On Hold, Dropped
- Personal rating, review, notes, favorites and viewing history
- Personal dashboard, watchlist completion, genre statistics and favorite actor view
- Random movie discovery
- JSON export/import backup
- Responsive desktop/mobile cinematic design

## Important scope note
The complete master proposal requests comprehensive verified acting filmographies, including leading/supporting/cameo/voice/uncredited credits and separately categorized shorts, documentaries, television films, television series and unreleased/upcoming projects. This starter retrieves movie acting credits from TMDB; it does not claim that every historical credit category has been exhaustively verified. The UI/data model can be expanded with separately researched JSON records for those categories.
