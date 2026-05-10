# Per Cent for Art - Project Documentation

This project aims to present Ireland's "Per Cent for Art" scheme (specifically motorway art) in an attractive and interactive way.

## Data Sources
- **TII Road-side Art:** [data.tii.ie](https://data.tii.ie) (KML/Shapefile) - Contains ~1,500 roadside installations.
- **data.gov.ie:** Local authority datasets (Dublin City, DLR, etc.).
- **publicart.ie:** Official directory (currently under maintenance).

## Architecture
- **Backend:** Custom API (Node.js/Express)
- **Database:** PostgreSQL + PostGIS (Spatial Database)
- **Frontend:** Multiple experimental frontends (Next.js, Astro)

## Database Schema (PostGIS)

### `artists`
- `id`: UUID (PK)
- `name`: Text
- `bio`: Text
- `website`: Text

### `artworks`
- `id`: UUID (PK)
- `title`: Text
- `description`: Text
- `year`: Integer
- `location`: Geometry(Point, 4326)
- `address`: Text
- `county`: Text
- `commissioning_body`: Text
- `budget`: Numeric
- `artist_id`: UUID (FK -> artists.id)

### `media`
- `id`: UUID (PK)
- `artwork_id`: UUID (FK -> artworks.id)
- `url`: Text
- `type`: Enum ('image', 'video')
- `caption`: Text

### `categories`
- `id`: UUID (PK)
- `name`: Text

### `artwork_categories`
- `artwork_id`: UUID (FK -> artworks.id)
- `category_id`: UUID (FK -> categories.id)
- Primary Key: (`artwork_id`, `category_id`)
