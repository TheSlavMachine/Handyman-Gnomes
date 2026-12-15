// ServiceAreaMap.jsx — loaded on demand by Location.jsx
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import phoenixArea from '../data/real_map.json';

const geoJsonStyle = { color: '#d97706', fillColor: '#fbbf24', fillOpacity: 0.45, weight: 2 };

function FitBounds({ geoData }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(L.geoJSON(geoData).getBounds());
  }, [map, geoData]);
  return null;
}

export default function ServiceAreaMap() {
  return (
    <MapContainer style={{ height: '400px', width: '100%' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoJSON data={phoenixArea} style={geoJsonStyle} />
      <FitBounds geoData={phoenixArea} />
    </MapContainer>
  );
}
