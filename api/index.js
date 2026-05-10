const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Load data
const dataPath = path.join(__dirname, '../data/all_artworks.json');
let artworks = [];

try {
  const data = fs.readFileSync(dataPath, 'utf8');
  artworks = JSON.parse(data);
  console.log(`Loaded ${artworks.length} artworks.`);
} catch (err) {
  console.error('Error loading data:', err);
}

// Routes
app.get('/api/artworks', (req, res) => {
  let result = [...artworks];
  
  // Basic filtering
  const { source, year, q } = req.query;
  
  if (source) {
    result = result.filter(a => a.source === source);
  }
  
  if (year) {
    result = result.filter(a => a.year == year);
  }
  
  if (q) {
    const query = q.toLowerCase();
    result = result.filter(a => 
      (a.title && a.title.toLowerCase().includes(query)) || 
      (a.artist && a.artist.toLowerCase().includes(query)) ||
      (a.description && a.description.toLowerCase().includes(query))
    );
  }

  res.json({
    count: result.length,
    data: result
  });
});

app.get('/api/artworks/:id', (req, res) => {
  const artwork = artworks.find(a => a.id === req.params.id);
  if (!artwork) return res.status(404).json({ error: 'Artwork not found' });
  res.json(artwork);
});

// Spatial simulation (Bounding Box)
app.get('/api/spatial/bbox', (req, res) => {
  const { minLon, minLat, maxLon, maxLat } = req.query;
  if (!minLon || !minLat || !maxLon || !maxLat) {
    return res.status(400).json({ error: 'Missing bbox parameters' });
  }

  const result = artworks.filter(a => {
    if (!a.location || !a.location.coordinates) return false;
    const [lon, lat] = a.location.coordinates;
    return lon >= parseFloat(minLon) && lon <= parseFloat(maxLon) && lat >= parseFloat(minLat) && lat <= parseFloat(maxLat);
  });

  res.json({
    count: result.length,
    data: result
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', artworks: artworks.length });
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
