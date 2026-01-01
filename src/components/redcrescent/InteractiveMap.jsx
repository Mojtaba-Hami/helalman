"use client"
import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Create custom red marker for Red Crescent centers
const redIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Iran provinces coordinates for clicking
const IRAN_PROVINCES_COORDS = {
  "تهران": [35.6892, 51.3890],
  "اصفهان": [32.6546, 51.6680],
  "خراسان رضوی": [36.2605, 59.6168],
  "فارس": [29.6133, 52.5444],
  "خوزستان": [31.3183, 48.6706],
  "مازندران": [36.2267, 52.5300],
  "کرمان": [30.2839, 57.0834],
  "آذربایجان شرقی": [37.9036, 46.2677],
  "هرمزگان": [27.1865, 56.2808],
  "سیستان و بلوچستان": [27.5299, 60.5821],
  "گیلان": [37.2809, 49.5906],
  "مرکزی": [34.0917, 49.6892],
  "قزوین": [36.2688, 50.0041],
  "گلستان": [37.2892, 55.1658],
  "کردستان": [35.3155, 46.9889],
  "همدان": [34.7992, 48.5146],
  "یزد": [31.8974, 54.3569],
  "لرستان": [33.4882, 48.3569],
  "کرمانشاه": [34.3142, 47.0659],
  "آذربایجان غربی": [37.4549, 45.0000],
  "بوشهر": [28.9684, 50.8385],
  "زنجان": [36.6736, 48.4787],
  "سمنان": [35.5769, 53.3957],
  "ایلام": [33.6374, 46.4227],
  "کهگیلویه و بویراحمد": [30.6515, 51.6054],
  "چهارمحال و بختیاری": [31.9613, 50.8460],
  "اردبیل": [38.2498, 48.3003],
  "البرز": [35.9968, 50.9281],
  "خراسان شمالی": [37.4761, 57.1068],
  "خراسان جنوبی": [32.8671, 59.2041]
};

function MapEvents({ onProvinceClick }) {
  const map = useMap();
  
  useEffect(() => {
    // Add click event to map for province selection
    const handleMapClick = (e) => {
      const { lat, lng } = e.latlng;
      
      // Find closest province to clicked coordinates
      let closestProvince = null;
      let minDistance = Infinity;
      
      Object.entries(IRAN_PROVINCES_COORDS).forEach(([province, coords]) => {
        const distance = Math.sqrt(Math.pow(lat - coords[0], 2) + Math.pow(lng - coords[1], 2));
        if (distance < minDistance) {
          minDistance = distance;
          closestProvince = province;
        }
      });
      
      if (closestProvince && minDistance < 2) { // Within reasonable distance
        onProvinceClick(closestProvince);
      }
    };

    map.on('click', handleMapClick);
    
    return () => {
      map.off('click', handleMapClick);
    };
  }, [map, onProvinceClick]);

  return null;
}

export default function InteractiveMap({ branches, selectedProvince, onProvinceClick }) {
  const mapRef = useRef();

  // Center of Iran
  const iranCenter = [32.4279, 53.6880];

  // Filter branches for selected province
  const displayBranches = selectedProvince 
    ? branches.filter(b => b.province === selectedProvince)
    : branches;

  useEffect(() => {
    if (selectedProvince && mapRef.current) {
      const provinceCoords = IRAN_PROVINCES_COORDS[selectedProvince];
      if (provinceCoords) {
        mapRef.current.setView(provinceCoords, 8);
      }
    }
  }, [selectedProvince]);

  return (
    <MapContainer
      center={iranCenter}
      zoom={6}
      style={{ height: '100%', width: '100%' }}
      ref={mapRef}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      
      <MapEvents onProvinceClick={onProvinceClick} />
      
      {/* Province center markers */}
      {Object.entries(IRAN_PROVINCES_COORDS).map(([province, coords]) => (
        <Marker
          key={province}
          position={coords}
          eventHandlers={{
            click: () => onProvinceClick(province)
          }}
        >
          <Popup>
            <div className="text-center p-2" dir="rtl">
              <h3 className="font-bold text-red-700">{province}</h3>
              <p className="text-sm text-gray-600">
                {branches.filter(b => b.province === province).length} مرکز
              </p>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Branch markers */}
      {displayBranches.map((branch) => {
        if (!branch.coordinates) return null;
        
        return (
          <Marker
            key={branch.id}
            position={[branch.coordinates.lat, branch.coordinates.lng]}
            icon={redIcon}
          >
            <Popup>
              <div className="text-right p-3 min-w-48" dir="rtl">
                <h3 className="font-bold text-red-700 text-lg mb-2">{branch.name}</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">شهر:</span> {branch.city}</p>
                  {branch.phone && (
                    <p><span className="font-medium">تلفن:</span> {branch.phone}</p>
                  )}
                  {branch.address && (
                    <p><span className="font-medium">آدرس:</span> {branch.address}</p>
                  )}
                  {branch.working_hours && (
                    <p><span className="font-medium">ساعات کاری:</span> {branch.working_hours}</p>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}