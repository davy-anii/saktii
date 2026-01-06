import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker, Polyline, Circle } from 'react-native-maps';
import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import { COLORS, GRADIENTS } from '@constants/theme';

const LOCATION_TASK_NAME = 'background-location-task';
const TRACKING_INTERVAL = 30000; // 30 seconds

interface LocationPoint {
  latitude: number;
  longitude: number;
  timestamp: number;
  accuracy?: number;
  speed?: number;
}

interface LiveTrackingProps {
  isEmergencyMode?: boolean;
  guardianIds?: string[];
  onLocationUpdate?: (location: LocationPoint) => void;
}

// Background location task
TaskManager.defineTask(LOCATION_TASK_NAME, ({ data, error }) => {
  if (error) {
    console.error('Background location error:', error);
    return;
  }
  
  if (data) {
    const { locations } = data as { locations: Location.LocationObject[] };
    const location = locations[0];
    
    if (location) {
      const locationPoint: LocationPoint = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        timestamp: location.timestamp,
        accuracy: location.coords.accuracy || undefined,
        speed: location.coords.speed || undefined,
      };
      
      // Send location to guardians
      console.log('Background location update:', locationPoint);
      
      // In a real app, you would send this to your backend
      // sendLocationToGuardians(locationPoint);
    }
  }
});

export const LiveTracking = ({ 
  isEmergencyMode = false, 
  guardianIds = [], 
  onLocationUpdate 
}: LiveTrackingProps) => {
  const [isTracking, setIsTracking] = React.useState(false);
  const [currentLocation, setCurrentLocation] = React.useState<LocationPoint | null>(null);
  const [locationHistory, setLocationHistory] = React.useState<LocationPoint[]>([]);
  const [permissionStatus, setPermissionStatus] = React.useState<string>('unknown');
  const [trackingAccuracy, setTrackingAccuracy] = React.useState<'high' | 'balanced' | 'low'>('balanced');

  const mapRef = React.useRef<MapView>(null);

  React.useEffect(() => {
    checkPermissions();
    
    return () => {
      if (isTracking) {
        stopTracking();
      }
    };
  }, []);

  React.useEffect(() => {
    if (isEmergencyMode && !isTracking) {
      startTracking();
    }
  }, [isEmergencyMode]);

  const checkPermissions = async () => {
    try {
      const { status: foregroundStatus } = await Location.requestForegroundPermissionsAsync();
      
      if (foregroundStatus === 'granted') {
        const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
        setPermissionStatus(backgroundStatus);
      } else {
        setPermissionStatus(foregroundStatus);
      }
    } catch (error) {
      console.error('Permission check error:', error);
      setPermissionStatus('denied');
    }
  };

  const startTracking = async () => {
    try {
      if (permissionStatus !== 'granted') {
        await checkPermissions();
        if (permissionStatus !== 'granted') {
          Alert.alert(
            'Permission Required',
            'Location permission is required for tracking. Please enable it in settings.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Open Settings', onPress: () => Location.requestForegroundPermissionsAsync() },
            ]
          );
          return;
        }
      }

      // Start foreground location tracking
      const locationSubscription = await Location.watchPositionAsync(
        {
          accuracy: trackingAccuracy === 'high' 
            ? Location.Accuracy.BestForNavigation
            : trackingAccuracy === 'balanced'
            ? Location.Accuracy.Balanced
            : Location.Accuracy.Low,
          timeInterval: isEmergencyMode ? 10000 : TRACKING_INTERVAL,
          distanceInterval: isEmergencyMode ? 10 : 50,
        },
        (location) => {
          const locationPoint: LocationPoint = {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            timestamp: location.timestamp,
            accuracy: location.coords.accuracy || undefined,
            speed: location.coords.speed || undefined,
          };

          setCurrentLocation(locationPoint);
          setLocationHistory((prev) => [...prev.slice(-49), locationPoint]); // Keep last 50 points
          onLocationUpdate?.(locationPoint);

          // Center map on new location
          if (mapRef.current) {
            mapRef.current.animateToRegion({
              latitude: locationPoint.latitude,
              longitude: locationPoint.longitude,
              latitudeDelta: 0.005,
              longitudeDelta: 0.005,
            });
          }
        }
      );

      // Start background location tracking
      await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
        accuracy: Location.Accuracy.Balanced,
        timeInterval: TRACKING_INTERVAL,
        distanceInterval: 50,
        foregroundService: {
          notificationTitle: 'SHAKTI Location Tracking',
          notificationBody: 'Your location is being shared with guardians for safety.',
          notificationColor: COLORS.primary,
        },
      });

      setIsTracking(true);
      
      Alert.alert(
        'Tracking Started',
        `${isEmergencyMode ? 'Emergency' : 'Live'} location tracking is now active. Your location will be shared with your guardians.`
      );
      
    } catch (error) {
      console.error('Error starting tracking:', error);
      Alert.alert('Error', 'Failed to start location tracking');
    }
  };

  const stopTracking = async () => {
    try {
      await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
      setIsTracking(false);
      
      Alert.alert('Tracking Stopped', 'Location tracking has been stopped.');
    } catch (error) {
      console.error('Error stopping tracking:', error);
    }
  };

  const toggleTracking = () => {
    if (isTracking) {
      stopTracking();
    } else {
      startTracking();
    }
  };

  const centerOnLocation = () => {
    if (currentLocation && mapRef.current) {
      mapRef.current.animateToRegion({
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      });
    }
  };

  const shareLocation = () => {
    if (!currentLocation) {
      Alert.alert('No Location', 'Current location is not available');
      return;
    }

    const locationUrl = `https://maps.google.com/?q=${currentLocation.latitude},${currentLocation.longitude}`;
    
    Alert.alert(
      'Share Location',
      'Share your current location with guardians?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Share',
          onPress: () => {
            // In a real app, send location to guardians via SMS/push notification
            console.log('Sharing location:', locationUrl);
            Alert.alert('Location Shared', 'Your location has been sent to your guardians');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header Controls */}
      <View style={styles.header}>
        <LinearGradient 
          colors={isEmergencyMode ? GRADIENTS.emergency : GRADIENTS.primary} 
          style={styles.headerGradient}
        >
          <View style={styles.headerContent}>
            <View style={styles.statusRow}>
              <View style={[
                styles.statusDot,
                { backgroundColor: isTracking ? COLORS.success : COLORS.error }
              ]} />
              <Text style={styles.statusText}>
                {isTracking ? 'Live Tracking' : 'Tracking Off'}
              </Text>
              {isEmergencyMode && (
                <View style={styles.emergencyBadge}>
                  <Text style={styles.emergencyBadgeText}>EMERGENCY</Text>
                </View>
              )}
            </View>
            
            <Text style={styles.headerTitle}>
              {isEmergencyMode ? 'Emergency Tracking' : 'Live GPS Tracking'}
            </Text>
            
            {currentLocation && (
              <Text style={styles.headerSubtitle}>
                Accuracy: ±{currentLocation.accuracy?.toFixed(0) || 'N/A'}m
              </Text>
            )}
          </View>
        </LinearGradient>
      </View>

      {/* Map View */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          showsUserLocation={true}
          showsMyLocationButton={false}
          followsUserLocation={isTracking}
          initialRegion={{
            latitude: currentLocation?.latitude || 37.7749,
            longitude: currentLocation?.longitude || -122.4194,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          {/* Current Location Marker */}
          {currentLocation && (
            <>
              <Marker
                coordinate={{
                  latitude: currentLocation.latitude,
                  longitude: currentLocation.longitude,
                }}
                title="Current Location"
                description={`Updated: ${new Date(currentLocation.timestamp).toLocaleTimeString()}`}
              >
                <View style={styles.currentLocationMarker}>
                  <View style={styles.markerPulse} />
                  <Ionicons name="person" size={16} color="#FFFFFF" />
                </View>
              </Marker>

              {/* Accuracy Circle */}
              {currentLocation.accuracy && (
                <Circle
                  center={{
                    latitude: currentLocation.latitude,
                    longitude: currentLocation.longitude,
                  }}
                  radius={currentLocation.accuracy}
                  strokeColor={COLORS.primary}
                  fillColor={`${COLORS.primary}20`}
                  strokeWidth={1}
                />
              )}
            </>
          )}

          {/* Location History Trail */}
          {locationHistory.length > 1 && (
            <Polyline
              coordinates={locationHistory}
              strokeColor={isEmergencyMode ? COLORS.error : COLORS.primary}
              strokeWidth={3}
              lineDashPattern={[1]}
            />
          )}

          {/* History Points */}
          {locationHistory.slice(0, -1).map((location, index) => (
            <Marker
              key={index}
              coordinate={location}
              anchor={{ x: 0.5, y: 0.5 }}
            >
              <View style={styles.historyMarker} />
            </Marker>
          ))}
        </MapView>

        {/* Map Controls */}
        <View style={styles.mapControls}>
          <Pressable style={styles.mapButton} onPress={centerOnLocation}>
            <Ionicons name="locate" size={20} color={COLORS.primary} />
          </Pressable>
          
          <Pressable style={styles.mapButton} onPress={shareLocation}>
            <Ionicons name="share" size={20} color={COLORS.primary} />
          </Pressable>
        </View>
      </View>

      {/* Controls Panel */}
      <View style={styles.controlsPanel}>
        {/* Main Toggle */}
        <View style={styles.controlRow}>
          <Text style={styles.controlLabel}>Live Tracking</Text>
          <Switch
            value={isTracking}
            onValueChange={toggleTracking}
            trackColor={{ false: '#E2E8F0', true: COLORS.primary }}
            thumbColor={isTracking ? '#FFFFFF' : '#CBD5E1'}
            disabled={isEmergencyMode}
          />
        </View>

        {/* Accuracy Setting */}
        <View style={styles.controlRow}>
          <Text style={styles.controlLabel}>Accuracy</Text>
          <View style={styles.accuracyButtons}>
            {(['low', 'balanced', 'high'] as const).map((accuracy) => (
              <Pressable
                key={accuracy}
                style={[
                  styles.accuracyButton,
                  trackingAccuracy === accuracy && styles.accuracyButtonActive,
                ]}
                onPress={() => setTrackingAccuracy(accuracy)}
                disabled={isTracking}
              >
                <Text
                  style={[
                    styles.accuracyButtonText,
                    trackingAccuracy === accuracy && styles.accuracyButtonTextActive,
                  ]}
                >
                  {accuracy.charAt(0).toUpperCase() + accuracy.slice(1)}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Stats */}
        {currentLocation && (
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Points</Text>
              <Text style={styles.statValue}>{locationHistory.length}</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Speed</Text>
              <Text style={styles.statValue}>
                {currentLocation.speed 
                  ? `${(currentLocation.speed * 3.6).toFixed(1)} km/h`
                  : '0 km/h'
                }
              </Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Guardians</Text>
              <Text style={styles.statValue}>{guardianIds.length}</Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
  },
  headerGradient: {
    paddingTop: 48,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  headerContent: {
    alignItems: 'flex-start',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 12,
  },
  emergencyBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  emergencyBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
  },
  mapContainer: {
    flex: 1,
    margin: 16,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  currentLocationMarker: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    position: 'relative',
  },
  markerPulse: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    opacity: 0.2,
  },
  historyMarker: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  mapControls: {
    position: 'absolute',
    top: 16,
    right: 16,
    gap: 8,
  },
  mapButton: {
    width: 40,
    height: 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  controlsPanel: {
    padding: 16,
    backgroundColor: '#F8FAFC',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  controlLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  accuracyButtons: {
    flexDirection: 'row',
    gap: 4,
  },
  accuracyButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 8,
  },
  accuracyButtonActive: {
    backgroundColor: COLORS.primary,
  },
  accuracyButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  accuracyButtonTextActive: {
    color: '#FFFFFF',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
});