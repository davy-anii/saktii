import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert as RNAlert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Card } from '@components/Card';
import { Button } from '@components/Button';
import { FadeIn, PulseAnimation, SOSRipple } from '@components/Animations';
import { AlertCard } from '@components/AlertCard';
import { useAuth } from '@contexts/AuthContext';
import { useLocation } from '@contexts/LocationContext';
import { useAlerts } from '@hooks/useAlerts';
import { COLORS, SPACING, TYPOGRAPHY, GRADIENTS, BORDER_RADIUS, SHADOWS } from '@constants/theme';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const { user } = useAuth();
  const { trackingEnabled, startTracking, stopTracking } = useLocation();
  const { alerts, activeAlert, triggerSOS, resolveAlert } = useAlerts();
  const [sosPressed, setSosPressed] = useState(false);
  const [sosTimer, setSosTimer] = useState<NodeJS.Timeout | null>(null);

  const handleSOSPressIn = () => {
    setSosPressed(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    
    const timer = setTimeout(async () => {
      await handleSOSTrigger();
    }, 2000);
    
    setSosTimer(timer);
  };

  const handleSOSPressOut = () => {
    setSosPressed(false);
    if (sosTimer) {
      clearTimeout(sosTimer);
      setSosTimer(null);
    }
  };

  const handleSOSTrigger = async () => {
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      await triggerSOS('Emergency SOS triggered from dashboard');
      RNAlert.alert('SOS Activated', 'Emergency contacts have been notified!');
    } catch (error) {
      RNAlert.alert('Error', 'Failed to trigger SOS. Please try again.');
    }
  };

  const toggleTracking = async () => {
    try {
      if (trackingEnabled) {
        await stopTracking();
      } else {
        await startTracking();
      }
    } catch (error) {
      RNAlert.alert('Error', 'Failed to toggle tracking');
    }
  };

  const recentAlerts = alerts.slice(0, 3);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <FadeIn>
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.greeting}>Welcome back,</Text>
              <Text style={styles.userName}>{user?.name || 'User'}</Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push('/edit-profile')}
              style={styles.profileButton}
            >
              <Ionicons name="person-circle" size={40} color={COLORS.textInverse} />
            </TouchableOpacity>
          </View>
        </FadeIn>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* SOS Button */}
        <FadeIn delay={100}>
          <View style={styles.sosSection}>
            <TouchableOpacity
              onPressIn={handleSOSPressIn}
              onPressOut={handleSOSPressOut}
              activeOpacity={0.9}
              style={styles.sosButtonContainer}
            >
              <SOSRipple active={sosPressed} />
              <LinearGradient
                colors={[COLORS.sosRed, COLORS.sosRedDark]}
                style={[
                  styles.sosButton,
                  sosPressed && styles.sosButtonPressed,
                ]}
              >
                <PulseAnimation>
                  <Ionicons name="alert-circle" size={60} color={COLORS.textInverse} />
                </PulseAnimation>
                <Text style={styles.sosText}>SOS</Text>
                <Text style={styles.sosSubtext}>Hold for 2 seconds</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </FadeIn>

        {/* Quick Stats */}
        <FadeIn delay={200}>
          <View style={styles.statsRow}>
            <Card style={styles.statCard}>
              <Ionicons name="shield-checkmark" size={32} color={COLORS.success} />
              <Text style={styles.statNumber}>{alerts.length}</Text>
              <Text style={styles.statLabel}>Total Alerts</Text>
            </Card>

            <Card style={styles.statCard}>
              <Ionicons
                name={trackingEnabled ? 'location' : 'location-outline'}
                size={32}
                color={trackingEnabled ? COLORS.primary : COLORS.textLight}
              />
              <Text style={styles.statNumber}>{trackingEnabled ? 'ON' : 'OFF'}</Text>
              <Text style={styles.statLabel}>Tracking</Text>
            </Card>
          </View>
        </FadeIn>

        {/* Quick Actions */}
        <FadeIn delay={300}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity
              onPress={toggleTracking}
              style={styles.actionCard}
            >
              <LinearGradient
                colors={trackingEnabled ? GRADIENTS.success : GRADIENTS.primary}
                style={styles.actionGradient}
              >
                <Ionicons
                  name={trackingEnabled ? 'pause' : 'play'}
                  size={28}
                  color={COLORS.textInverse}
                />
                <Text style={styles.actionText}>
                  {trackingEnabled ? 'Stop' : 'Start'} Tracking
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/(tabs)/map')}
              style={styles.actionCard}
            >
              <LinearGradient
                colors={GRADIENTS.primary}
                style={styles.actionGradient}
              >
                <Ionicons name="map" size={28} color={COLORS.textInverse} />
                <Text style={styles.actionText}>View Map</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/(tabs)/contacts')}
              style={styles.actionCard}
            >
              <LinearGradient
                colors={GRADIENTS.secondary}
                style={styles.actionGradient}
              >
                <Ionicons name="people" size={28} color={COLORS.textInverse} />
                <Text style={styles.actionText}>Contacts</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/guardian-view')}
              style={styles.actionCard}
            >
              <LinearGradient
                colors={[COLORS.info, '#2563EB']}
                style={styles.actionGradient}
              >
                <Ionicons name="eye" size={28} color={COLORS.textInverse} />
                <Text style={styles.actionText}>Guardian</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </FadeIn>

        {/* Recent Alerts */}
        {recentAlerts.length > 0 && (
          <FadeIn delay={400}>
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recent Alerts</Text>
                <Button
                  title="View All"
                  onPress={() => router.push('/(tabs)/alerts')}
                  variant="ghost"
                  size="small"
                />
              </View>

              {recentAlerts.map((alert) => (
                <AlertCard
                  key={alert.id}
                  alert={alert}
                  onPress={() => router.push(`/alert-detail?id=${alert.id}`)}
                  onResolve={() => resolveAlert(alert.id)}
                />
              ))}
            </View>
          </FadeIn>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundDark,
  },
  header: {
    paddingTop: 60,
    paddingBottom: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    ...TYPOGRAPHY.body,
    color: COLORS.textInverse,
    opacity: 0.9,
  },
  userName: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textInverse,
    fontWeight: '700',
  },
  profileButton: {
    padding: SPACING.xs,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: SPACING.lg,
  },
  sosSection: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  sosButtonContainer: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sosButton: {
    width: 180,
    height: 180,
    borderRadius: 90,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.large,
  },
  sosButtonPressed: {
    transform: [{ scale: 0.95 }],
  },
  sosText: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textInverse,
    fontWeight: '800',
    marginTop: SPACING.sm,
  },
  sosSubtext: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textInverse,
    opacity: 0.9,
    marginTop: SPACING.xs,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: SPACING.lg,
  },
  statNumber: {
    ...TYPOGRAPHY.h3,
    color: COLORS.text,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
  statLabel: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h4,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  actionCard: {
    width: (width - SPACING.lg * 2 - SPACING.md) / 2,
    height: 100,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  actionGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.md,
  },
  actionText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textInverse,
    fontWeight: '600',
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
});
