# Per Cent for Art Web Project Plan

## Background & Motivation
The Irish "Per Cent for Art" scheme is a government initiative where 1% of publicly funded capital infrastructure project budgets (up to a capped amount) is ring-fenced for commissioning art. This has resulted in a wealth of public art across transport hubs, motorways, public buildings, and housing over the last few decades. The goal of this project is to present this extensive and diverse collection of public art interestingly and attractively on the web. 

## Scope & Impact
The project will serve as a central, highly flexible platform for presenting the 1% art. To support multiple expert perspectives (context, art, presentation, usability, performance) and experimental frontends, the system requires a clean architectural separation between the raw data and its presentation layer.

## Proposed Solution: Custom API + Spatial DB
We will build a custom backend API backed by a Spatial Database (e.g., PostgreSQL with PostGIS). This approach provides the flexibility needed to handle complex geographic queries (like tracing "motorway art" along specific routes) while providing a robust, headless interface for multiple frontends to experiment with presentation.

### Architecture & Clean Separation
1.  **Data Layer (The Source of Truth):** A relational database with spatial capabilities storing artwork metadata, artist information, geographical coordinates, budgets, and links to rich media (images/video).
2.  **API Layer (The Connector):** A RESTful or GraphQL API that serves data to clients. This allows for strict versioning and ensures that multiple frontends can consume the same underlying data independently.
3.  **Frontend Layer (The Canvas):** Decoupled web applications. This separation allows UI/UX experts to experiment with different presentation paradigms (e.g., a map-centric view, an artist-centric gallery, or a narrative "journey" view) without affecting the data layer.

## Multiple Experts & Roles
The architecture enables different experts to work autonomously:
*   **Context & Art Experts (Curators/Researchers):** Focus on data acquisition, categorizing art forms, defining the narrative of the commissions, and populating the database via an admin interface.
*   **Presentation & Usability Experts (UI/UX Designers):** Consume the API to build intuitive, attractive, and accessible interfaces. They can build specialized micro-frontends or dedicated applications for different user journeys.
*   **Performance Experts (Engineers):** Optimize the database queries, implement API caching (e.g., Redis/CDN), and ensure the delivery of high-resolution art assets is heavily optimized (e.g., via edge networks).

## Phased Implementation Plan

This project will be divided into specific sub-plans to manage complexity:

### Phase 1: Sub-plan A - Data Acquisition & Modeling
1.  Identify data sources (e.g., publicart.ie, local authority records, scraping if necessary).
2.  Design the spatial database schema (Artworks, Artists, Locations, Media).
3.  Implement data ingestion scripts.

### Phase 2: Sub-plan B - API Development & Infrastructure
1.  Set up the backend environment (e.g., Node.js/Express or Python/FastAPI).
2.  Develop endpoints for fetching artworks by location, artist, budget, and category.
3.  Implement geospatial queries (e.g., "Find all art within 5km of the M50 motorway").
4.  Establish a basic admin dashboard for data entry/correction.

### Phase 3: Sub-plan C - Frontend Architecture & Prototyping
1.  Establish the base frontend stack (e.g., Next.js or Astro) optimized for performance and SEO.
2.  Build an initial interactive map prototype (e.g., using Mapbox or Leaflet) demonstrating the spatial capabilities.
3.  Create a gallery prototype showcasing high-quality imagery and contextual information.

## Verification
*   **Data:** Verify accuracy of ingested geographical coordinates and metadata against public records.
*   **API:** Load test the API to ensure it can handle spatial queries performantly.
*   **Frontend:** Conduct accessibility (a11y) and performance (Lighthouse) audits on all experimental frontends.
