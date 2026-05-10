import json
import uuid
import os

def process_dlr():
    file_path = 'percent-for-art/data/dlr_public_art.geojson'
    if not os.path.exists(file_path):
        return []
    with open(file_path, encoding='utf-8', errors='replace') as f:
        data = json.load(f)
    artworks = []
    for feature in data['features']:
        props = feature['properties']
        geom = feature['geometry']
        artwork = {
            "id": str(uuid.uuid4()),
            "title": props.get('Title'),
            "description": props.get('Description'),
            "year": int(props.get('year')) if props.get('year') and str(props.get('year')).isdigit() else None,
            "artist": props.get('Name'),
            "location": geom,
            "address": props.get('Location'),
            "source": "dlr"
        }
        artworks.append(artwork)
    return artworks

def process_canvas():
    file_path = 'percent-for-art/data/dublin_canvas.geojson'
    if not os.path.exists(file_path):
        return []
    with open(file_path, encoding='utf-8', errors='replace') as f:
        data = json.load(f)
    artworks = []
    for feature in data['features']:
        props = feature['properties']
        geom = feature['geometry']
        artwork = {
            "id": str(uuid.uuid4()),
            "title": props.get('Artwork title:', '').strip("'"),
            "description": "Dublin Canvas painted traffic control box.",
            "year": int(props.get('Year:')) if props.get('Year:') and str(props.get('Year:')).isdigit() else None,
            "artist": props.get('Artist:'),
            "location": geom,
            "address": props.get('Location:'),
            "website": props.get('Website Profile:'),
            "source": "dublin_canvas"
        }
        artworks.append(artwork)
    return artworks

if __name__ == "__main__":
    all_artworks = process_dlr() + process_canvas()
    output_path = 'percent-for-art/data/all_artworks.json'
    with open(output_path, 'w') as f:
        json.dump(all_artworks, f, indent=2)
    print(f"Ingested {len(all_artworks)} artworks to {output_path}")
