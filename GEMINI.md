# Per Cent for Art - Project Memory

## Current Status
- Functional prototype for "Per Cent for Art" project.
- Data ingested: 957 artworks from DLR and Dublin Canvas.
- Architecture: Headless API (Node.js) + Leaflet/Tailwind Frontend.
- Repository: `nycdubliner/onepercentart`.

## Local Directory Structure
- `data/`: Raw GeoJSON/KML files and normalized `all_artworks.json`.
- `data/ingest_data.py`: Script to normalize and combine datasets.
- `api/`: Express.js server serving artworks and spatial bbox queries.
- `web/`: Single-page map application.

## Pending Tasks
- **Motorway Art Data:** Verification of TII ArcGIS REST parameters to fetch ~1,500 roadside art pieces.
- **Database Migration:** Move from static JSON to PostGIS for live spatial features (e.g., "along route" queries).
- **Enrichment:** Adding high-resolution media and deep contextual research for key commissions.

## How to Continue
1. Start API: `node api/index.js` (running on :3001).
2. Open `web/index.html`.
3. Plan: [percent-for-art-plan.md](PLAN.md) (Note: Original plan is in the temp directory).
