import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Pressable,
  Alert,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import * as Haptics from 'expo-haptics';
import { COLORS, GRADIENTS } from '@constants/theme';

export default function EmergencyScreen() {
  const [countdown, setCountdown] = useState(5);
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const pulseAnim = new Animated.Value(1);
  const flashAnim = new Animated.Value(0);

  useEffect(() => {
    // Start pulsing animation
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    // Flash animation
    const flash = Animated.loop(
      Animated.sequence([
        Animated.timing(flashAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(flashAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    );
    flash.start();

    // Get current location
    getCurrentLocation();

    // Countdown timer
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          sendEmergencyAlert();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Haptic feedback
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    
    return () => {
      clearInterval(timer);
      pulse.stop();
      flash.stop();
    };
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });
        setLocation(location);
      }
    } catch (error) {
      console.log('Error getting location:', error);
    }
  };

  const sendEmergencyAlert = () => {
    // This would integrate with your backend to send alerts
    Alert.alert(
      'Emergency Alert Sent!',
      'Your emergency contacts have been notified and live tracking is active.',
      [
        {
          text: 'Continue Tracking',
          onPress: () => router.push('/(tabs)/map'),
        },
      ]
    );
  };

  const cancelAlert = () => {
    Alert.alert(
      'Cancel Emergency Alert?',
      'Are you sure you want to cancel the emergency alert?',
      [
        {
          text: 'No, Continue',
          style: 'cancel',
        },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.emergency} />
      
      <LinearGradient
        colors={GRADIENTS.emergency}
        style={styles.gradient}
      >
        {/* Flash Overlay */}
        <Animated.View
          style={[
            styles.flashOverlay,
            {
              opacity: flashAnim,
            },
          ]}
        />

        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="warning" size={40} color="#FFFFFF" />
          <Text style={styles.title}>EMERGENCY ACTIVATED</Text>
        </View>

        {/* Countdown */}
        <View style={styles.countdownContainer}>
          <Animated.View
            style={[
              styles.countdownCircle,
              {
                transform: [{ scale: pulseAnim }],
              },
            ]}
          >
            <Text style={styles.countdownText}>
              {countdown > 0 ? countdown : '✓'}
            </Text>
          </Animated.View>
          
          <Text style={styles.countdownLabel}>
            {countdown > 0
              ? 'Sending alert to contacts in...'
              : 'Alert sent! Tracking active.'}
          </Text>
        </View>

        {/* Location Info */}
        {location && (
          <View style={styles.locationContainer}>
            <Ionicons name="location" size={24} color="#FFFFFF" />
            <View style={styles.locationText}>
              <Text style={styles.locationTitle}>Current Location</Text>
              <Text style={styles.locationCoords}>
                {location.coords.latitude.toFixed(6)}, {location.coords.longitude.toFixed(6)}
              </Text>
              <Text style={styles.locationAccuracy}>
                Accuracy: ±{Math.round(location.coords.accuracy || 0)}m
              </Text>
            </View>
          </View>
        )}

        {/* Actions */}
        <View style={styles.actions}>
          {countdown > 0 && (
            <Pressable
              style={styles.cancelButton}
              onPress={cancelAlert}
            >
              <Text style={styles.cancelButtonText}>Cancel Alert</Text>
            </Pressable>
          )}
          
          <Pressable
            style={styles.viewMapButton}
            onPress={() => router.push('/(tabs)/map')}
          >
            <Ionicons name="map" size={20} color={COLORS.emergency} />
            <Text style={styles.viewMapText}>View Live Map</Text>
          </Pressable>
        </View>

        {/* Status Indicators */}
        <View style={styles.statusContainer}>
          <View style={styles.statusItem}>
            <Ionicons name="people" size={20} color="#FFFFFF" />
            <Text style={styles.statusText}>Contacts Notified</Text>
          </View>
          <View style={styles.statusItem}>
            <Ionicons name="location" size={20} color="#FFFFFF" />
            <Text style={styles.statusText}>GPS Tracking Active</Text>
          </View>
          <View style={styles.statusItem}>
            <Ionicons name="time" size={20} color="#FFFFFF" />
            <Text style={styles.statusText}>Real-time Updates</Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  flashOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 12,
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  countdownContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  countdownCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  countdownText: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  countdownLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
  },
  locationContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 32,
    alignItems: 'center',
  },
  locationText: {
    marginLeft: 12,
    flex: 1,
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  locationCoords: {
    fontSize: 14,
    color: '#FFFFFF',
    fontFamily: 'monospace',
    marginBottom: 2,
  },
  locationAccuracy: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  actions: {
    gap: 12,
    marginBottom: 32,
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  viewMapButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  viewMapText: {
    color: COLORS.emergency,
    fontSize: 16,
    fontWeight: '700',
  },
  statusContainer: {
    gap: 12,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});