import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { COLORS, GRADIENTS } from '@constants/theme';

interface GuardianModeProps {
  userId: string;
  isGuardian: boolean;
}

interface LocationPoint {
  latitude: number;
  longitude: number;
  timestamp: string;
  accuracy?: number;
}

export const GuardianMode = ({ userId, isGuardian }: GuardianModeProps) => {
  const [isTracking, setIsTracking] = React.useState(false);
  const [currentLocation, setCurrentLocation] = React.useState<LocationPoint | null>(null);
  const [locationHistory, setLocationHistory] = React.useState<LocationPoint[]>([]);
  const [lastSeen, setLastSeen] = React.useState<string | null>(null);
  const [batteryLevel, setBatteryLevel] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (isGuardian && userId) {
      startGuardianTracking();
    }
    
    return () => {
      stopGuardianTracking();
    };
  }, [userId, isGuardian]);

  const startGuardianTracking = async () => {
    try {
      setIsTracking(true);
      // Subscribe to real-time location updates
      // This would connect to your Supabase real-time subscription
      console.log('Starting guardian tracking for user:', userId);
      
      // Mock location updates for demo
      const mockLocation = {
        latitude: 37.7749,
        longitude: -122.4194,
        timestamp: new Date().toISOString(),
        accuracy: 5,
      };
      
      setCurrentLocation(mockLocation);
      setLocationHistory([mockLocation]);
      setLastSeen('Just now');
      setBatteryLevel(85);
      
    } catch (error) {
      console.error('Error starting guardian tracking:', error);
      Alert.alert('Error', 'Failed to start tracking');
    }
  };

  const stopGuardianTracking = () => {
    setIsTracking(false);
    console.log('Stopping guardian tracking');
  };

  const sendCheckInRequest = () => {
    Alert.alert(
      'Check-in Request',
      'Send a check-in request to the user?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send',
          onPress: () => {
            // Send push notification to user
            Alert.alert('Request Sent', 'Check-in request sent successfully');
          },
        },
      ]
    );
  };

  const callEmergencyServices = () => {
    Alert.alert(
      'Emergency Services',
      'This will call emergency services immediately. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call 911',
          style: 'destructive',
          onPress: () => {
            // Integrate with phone dialer
            console.log('Calling emergency services');
          },
        },
      ]
    );
  };

  if (!isGuardian) {
    return (
      <View style={styles.container}>
        <View style={styles.notGuardianContainer}>
          <Ionicons name="shield-checkmark" size={64} color={COLORS.primary} />
          <Text style={styles.notGuardianTitle}>Guardian Mode</Text>
          <Text style={styles.notGuardianText}>
            This feature is available for guardians only. 
            Ask your family member to add you as a guardian to access real-time tracking.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Status Header */}
      <LinearGradient colors={GRADIENTS.primary} style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.statusIndicator}>
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor: isTracking 
                    ? COLORS.success 
                    : COLORS.error,
                },
              ]}
            />
            <Text style={styles.statusText}>
              {isTracking ? 'Live Tracking' : 'Offline'}
            </Text>
          </View>
          <Text style={styles.headerTitle}>Guardian Mode</Text>
          <Text style={styles.headerSubtitle}>
            Last seen: {lastSeen || 'Never'}
          </Text>
        </View>
      </LinearGradient>

      {/* Map View */}
      {currentLocation && (
        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: currentLocation.latitude,
              longitude: currentLocation.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
          >
            {/* Current Location Marker */}
            <Marker
              coordinate={{
                latitude: currentLocation.latitude,
                longitude: currentLocation.longitude,
              }}
              title="Current Location"
              description={`Last updated: ${new Date(currentLocation.timestamp).toLocaleTimeString()}`}
            >
              <View style={styles.markerContainer}>
                <View style={styles.markerPulse} />
                <Ionicons name="person" size={20} color="#FFFFFF" />
              </View>
            </Marker>

            {/* Location History Trail */}
            {locationHistory.length > 1 && (
              <Polyline
                coordinates={locationHistory}
                strokeColor={COLORS.primary}
                strokeWidth={3}
                strokePattern={[1]}
              />
            )}
          </MapView>
        </View>
      )}

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Ionicons name="location" size={24} color={COLORS.primary} />
            <Text style={styles.statValue}>
              {currentLocation ? '±5m' : 'N/A'}
            </Text>
            <Text style={styles.statLabel}>Accuracy</Text>
          </View>
          
          <View style={styles.statItem}>
            <Ionicons name="battery-half" size={24} color={COLORS.success} />
            <Text style={styles.statValue}>
              {batteryLevel ? `${batteryLevel}%` : 'N/A'}
            </Text>
            <Text style={styles.statLabel}>Battery</Text>
          </View>
          
          <View style={styles.statItem}>
            <Ionicons name="speedometer" size={24} color={COLORS.info} />
            <Text style={styles.statValue}>0 km/h</Text>
            <Text style={styles.statLabel}>Speed</Text>
          </View>
          
          <View style={styles.statItem}>
            <Ionicons name="time" size={24} color={COLORS.warning} />
            <Text style={styles.statValue}>
              {lastSeen || 'N/A'}
            </Text>
            <Text style={styles.statLabel}>Last Seen</Text>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <Pressable style={styles.actionButton} onPress={sendCheckInRequest}>
          <LinearGradient colors={GRADIENTS.primary} style={styles.actionGradient}>
            <Ionicons name="chatbubble" size={20} color="#FFFFFF" />
            <Text style={styles.actionText}>Request Check-in</Text>
          </LinearGradient>
        </Pressable>
        
        <Pressable style={styles.actionButton} onPress={callEmergencyServices}>
          <LinearGradient colors={GRADIENTS.emergency} style={styles.actionGradient}>
            <Ionicons name="call" size={20} color="#FFFFFF" />
            <Text style={styles.actionText}>Call Emergency</Text>
          </LinearGradient>
        </Pressable>
      </View>

      {/* Location History */}
      <View style={styles.historyContainer}>
        <Text style={styles.historyTitle}>Location History</Text>
        {locationHistory.slice(0, 5).map((location, index) => (
          <View key={index} style={styles.historyItem}>
            <Ionicons name="location-outline" size={16} color={COLORS.primary} />
            <View style={styles.historyText}>
              <Text style={styles.historyCoords}>
                {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
              </Text>
              <Text style={styles.historyTime}>
                {new Date(location.timestamp).toLocaleString()}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  notGuardianContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  notGuardianTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 16,
    marginBottom: 12,
  },
  notGuardianText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  header: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    padding: 24,
    paddingTop: 48,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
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
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
  mapContainer: {
    height: 250,
    margin: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  map: {
    flex: 1,
  },
  markerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  markerPulse: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    opacity: 0.3,
  },
  statsContainer: {
    margin: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 12,
    margin: 16,
  },
  actionButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 8,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  historyContainer: {
    margin: 16,
    marginTop: 8,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 16,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  historyText: {
    marginLeft: 12,
    flex: 1,
  },
  historyCoords: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    fontFamily: 'monospace',
  },
  historyTime: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});