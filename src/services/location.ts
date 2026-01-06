import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import { APP_CONFIG } from '@constants/config';
import { locationService } from './supabase';

const LOCATION_TASK_NAME = APP_CONFIG.location.backgroundTaskName;

// Define the background location task
TaskManager.defineTask(LOCATION_TASK_NAME, async ({ data, error }: any) => {
  if (error) {
    console.error('Background location task error:', error);
    return;
  }

  if (data) {
    const { locations } = data;
    const location = locations[0];

    if (location) {
      try {
        // Get user ID from storage or context
        // This is a simplified version - in production, you'd get this from secure storage
        const userId = await AsyncStorage.getItem('@shakti:user_id');
        const alertId = await AsyncStorage.getItem('@shakti:active_alert_id');

        if (userId) {
          await locationService.logLocation({
            user_id: userId,
            alert_id: alertId || null,
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            accuracy: location.coords.accuracy,
            timestamp: new Date(location.timestamp).toISOString(),
            speed: location.coords.speed,
            heading: location.coords.heading,
          });
        }
      } catch (error) {
        console.error('Error logging background location:', error);
      }
    }
  }
});

export const locationTrackingService = {
  // Request location permissions
  requestPermissions: async (): Promise<boolean> => {
    try {
      const { status: foregroundStatus } = await Location.requestForegroundPermissionsAsync();
      
      if (foregroundStatus !== 'granted') {
        return false;
      }

      const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
      
      return backgroundStatus === 'granted';
    } catch (error) {
      console.error('Error requesting location permissions:', error);
      return false;
    }
  },

  // Check if permissions are granted
  hasPermissions: async (): Promise<boolean> => {
    try {
      const { status: foregroundStatus } = await Location.getForegroundPermissionsAsync();
      const { status: backgroundStatus } = await Location.getBackgroundPermissionsAsync();
      
      return foregroundStatus === 'granted' && backgroundStatus === 'granted';
    } catch (error) {
      console.error('Error checking location permissions:', error);
      return false;
    }
  },

  // Get current location
  getCurrentLocation: async (): Promise<Location.LocationObject | null> => {
    try {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      return location;
    } catch (error) {
      console.error('Error getting current location:', error);
      return null;
    }
  },

  // Start background location tracking
  startBackgroundTracking: async (): Promise<boolean> => {
    try {
      const hasPermissions = await locationTrackingService.hasPermissions();
      
      if (!hasPermissions) {
        const granted = await locationTrackingService.requestPermissions();
        if (!granted) return false;
      }

      const isTaskDefined = await TaskManager.isTaskDefined(LOCATION_TASK_NAME);
      
      if (!isTaskDefined) {
        console.error('Background location task is not defined');
        return false;
      }

      await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
        accuracy: Location.Accuracy.High,
        distanceInterval: APP_CONFIG.location.distanceInterval,
        timeInterval: APP_CONFIG.location.timeInterval,
        foregroundService: {
          notificationTitle: 'SHAKTI Safety Active',
          notificationBody: 'Tracking your location for safety',
          notificationColor: '#8B5CF6',
        },
        pausesUpdatesAutomatically: false,
        showsBackgroundLocationIndicator: true,
      });

      return true;
    } catch (error) {
      console.error('Error starting background tracking:', error);
      return false;
    }
  },

  // Stop background location tracking
  stopBackgroundTracking: async (): Promise<void> => {
    try {
      const hasStarted = await Location.hasStartedLocationUpdatesAsync(LOCATION_TASK_NAME);
      
      if (hasStarted) {
        await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
      }
    } catch (error) {
      console.error('Error stopping background tracking:', error);
    }
  },

  // Check if background tracking is active
  isTrackingActive: async (): Promise<boolean> => {
    try {
      return await Location.hasStartedLocationUpdatesAsync(LOCATION_TASK_NAME);
    } catch (error) {
      console.error('Error checking tracking status:', error);
      return false;
    }
  },

  // Watch position changes (foreground)
  watchPosition: (callback: (location: Location.LocationObject) => void) => {
    return Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        distanceInterval: APP_CONFIG.location.distanceInterval,
        timeInterval: APP_CONFIG.location.timeInterval,
      },
      callback
    );
  },

  // Geocode address from coordinates
  reverseGeocode: async (latitude: number, longitude: number): Promise<string> => {
    try {
      const results = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (results && results.length > 0) {
        const result = results[0];
        return `${result.street || ''}, ${result.city || ''}, ${result.region || ''}, ${result.country || ''}`.trim();
      }

      return 'Location not found';
    } catch (error) {
      console.error('Error reverse geocoding:', error);
      return 'Unable to get address';
    }
  },

  // Calculate distance between two coordinates (Haversine formula)
  calculateDistance: (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number => {
    const R = 6371e3; // Earth's radius in meters
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // Distance in meters
  },
};

import AsyncStorage from '@react-native-async-storage/async-storage';
