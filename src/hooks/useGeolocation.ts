import { useState, useEffect } from 'react';

interface Geolocation {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
}

export function useGeolocation(): Geolocation {
  const [location, setLocation] = useState<Geolocation>({
    latitude: null,
    longitude: null,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation(prev => ({ ...prev, error: 'Geolocation is not supported' }));
      return;
    }

    const handleSuccess = (position: GeolocationPosition) => {
      const { latitude, longitude } = position.coords;
      setLocation({ latitude, longitude, error: null });
    };

    const handleError = (error: GeolocationPositionError) => {
      setLocation(prev => ({ ...prev, error: error.message }));
    };

    const watcher = navigator.geolocation.watchPosition(handleSuccess, handleError);

    return () => navigator.geolocation.clearWatch(watcher);
  }, []);

  return location;
}