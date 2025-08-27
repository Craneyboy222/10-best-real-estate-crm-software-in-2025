import React, { useEffect, useRef } from 'react';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom, className = '' }) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mapRef.current) {
      const map = new window.google.maps.Map(mapRef.current, {
        center: { lat: latitude, lng: longitude },
        zoom,
      });
    }
  }, [latitude, longitude, zoom]);

  return <div ref={mapRef} className={`w-full h-64 ${className}`} aria-label="Map"></div>;
};

export default Map;
