import React, { createContext, useContext, useState } from 'react';

interface LocationContextType {
  currentLocation: any;
  trackingEnabled: boolean;
  startTracking: () => Promise<void>;
  stopTracking: () => void;
  hasPermissions: boolean;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [trackingEnabled, setTrackingEnabled] = useState(false);
  const [hasPermissions, setHasPermissions] = useState(false);

  const startTracking = async () => {
    setTrackingEnabled(true);
  };

  const stopTracking = () => {
    setTrackingEnabled(false);
  };

  return (
    <LocationContext.Provider
      value={{
        currentLocation,
        trackingEnabled,
        startTracking,
        stopTracking,
        hasPermissions,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};
