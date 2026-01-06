import { useState, useEffect } from 'react';
import { alertsService, locationService } from '@services/supabase';
import { Alert } from '@/src/types';
import { useAuth } from '@contexts/AuthContext';
import { useLocation } from '@contexts/LocationContext';
import { locationTrackingService } from '@services/location';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useAlerts = () => {
  const { user } = useAuth();
  const { currentLocation } = useLocation();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [activeAlert, setActiveAlert] = useState<Alert | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      loadAlerts();
      loadActiveAlert();
    }
  }, [user]);

  const loadAlerts = async () => {
    if (!user) return;
    
    setLoading(true);
    setError(null);
    try {
      const data = await alertsService.getAlerts(user.id);
      setAlerts(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load alerts');
    } finally {
      setLoading(false);
    }
  };

  const loadActiveAlert = async () => {
    if (!user) return;
    
    try {
      const activeAlerts = await alertsService.getActiveAlerts(user.id);
      if (activeAlerts && activeAlerts.length > 0) {
        setActiveAlert(activeAlerts[0]);
        await AsyncStorage.setItem('@shakti:active_alert_id', activeAlerts[0].id);
      } else {
        setActiveAlert(null);
        await AsyncStorage.removeItem('@shakti:active_alert_id');
      }
    } catch (err) {
      console.error('Error loading active alert:', err);
    }
  };

  const triggerSOS = async (message?: string) => {
    if (!user) throw new Error('User not authenticated');
    
    setLoading(true);
    setError(null);
    try {
      const location = currentLocation || await locationTrackingService.getCurrentLocation();
      
      if (!location) {
        throw new Error('Unable to get current location');
      }

      const address = await locationTrackingService.reverseGeocode(
        location.coords.latitude,
        location.coords.longitude
      );

      const alert = await alertsService.createAlert({
        user_id: user.id,
        type: 'sos',
        status: 'active',
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        address,
        message,
        triggered_at: new Date().toISOString(),
      });

      setActiveAlert(alert);
      setAlerts((prev) => [alert, ...prev]);
      await AsyncStorage.setItem('@shakti:active_alert_id', alert.id);

      // Log initial location
      await locationService.logLocation({
        user_id: user.id,
        alert_id: alert.id,
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy,
        timestamp: new Date(location.timestamp).toISOString(),
        speed: location.coords.speed,
        heading: location.coords.heading,
      });

      // TODO: Send notifications to emergency contacts via backend
      
      return alert;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to trigger SOS');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const resolveAlert = async (alertId: string) => {
    setLoading(true);
    setError(null);
    try {
      const resolved = await alertsService.resolveAlert(alertId);
      setAlerts((prev) =>
        prev.map((alert) => (alert.id === alertId ? resolved : alert))
      );
      
      if (activeAlert?.id === alertId) {
        setActiveAlert(null);
        await AsyncStorage.removeItem('@shakti:active_alert_id');
      }
      
      return resolved;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resolve alert');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const cancelAlert = async (alertId: string) => {
    setLoading(true);
    setError(null);
    try {
      const cancelled = await alertsService.updateAlert(alertId, {
        status: 'cancelled',
        resolved_at: new Date().toISOString(),
      });
      
      setAlerts((prev) =>
        prev.map((alert) => (alert.id === alertId ? cancelled : alert))
      );
      
      if (activeAlert?.id === alertId) {
        setActiveAlert(null);
        await AsyncStorage.removeItem('@shakti:active_alert_id');
      }
      
      return cancelled;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to cancel alert');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    alerts,
    activeAlert,
    loading,
    error,
    loadAlerts,
    triggerSOS,
    resolveAlert,
    cancelAlert,
  };
};
