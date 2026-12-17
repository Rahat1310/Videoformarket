"""Project Natural Earth source geometry once; retain the source for auditability."""
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
data = json.loads((root / 'design/source-review/ne_110m_admin_0_countries.geojson').read_text())
names = {'China', 'Bangladesh', 'India', 'Myanmar', 'Nepal', 'Bhutan', 'Laos', 'Vietnam', 'Thailand', 'Cambodia', 'Mongolia', 'North Korea', 'South Korea', 'Taiwan', 'Pakistan', 'Afghanistan', 'Kazakhstan', 'Kyrgyzstan', 'Tajikistan'}
paths = []
for feature in data['features']:
    name = feature['properties']['ADMIN']
    if name not in names:
        continue
    geometry = feature['geometry']
    polygons = geometry['coordinates'] if geometry['type'] == 'MultiPolygon' else [geometry['coordinates']]
    d = ''
    for polygon in polygons:
        for ring in polygon:
            d += 'M' + 'L'.join(f'{(lon-72)*8.2:.1f},{(56-lat)*8.2:.1f}' for lon, lat, *_ in ring) + 'Z'
    paths.append({'name': name, 'd': d})
(root / 'src/campaign/data/map-paths.json').write_text(json.dumps(paths, separators=(',', ':')))
