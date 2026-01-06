import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS, GRADIENTS } from '@constants/theme';
import { SimpleSOSButton } from '@components/SimpleSOSButton';

export default function HomeScreen() {
  const [isEmergencyMode, setIsEmergencyMode] = useState(false);
  const [userName] = useState('Sarah'); // In real app, get from user context

  const handleSOSActivated = () => {
    setIsEmergencyMode(true);
    // Navigate to emergency screen
    router.push('/emergency');
  };

  const handleSOSCanceled = () => {
    setIsEmergencyMode(false);
  };

  const quickActions = [
    {
      id: 'contacts',
      title: 'Guardian Contacts',
      subtitle: 'Manage trusted contacts',
      icon: 'people' as const,
      color: COLORS.primary,
      onPress: () => router.push('/(tabs)/contacts'),
    },
    {
      id: 'tracking',
      title: 'Live Tracking',
      subtitle: 'Share location with guardians',
      icon: 'location' as const,
      color: COLORS.info,
      onPress: () => router.push('/(tabs)/map'),
    },
    {
      id: 'guardian-mode',
      title: 'Guardian Mode',
      subtitle: 'Monitor a family member',
      icon: 'shield-checkmark' as const,
      color: COLORS.success,
      onPress: () => router.push('/guardian-mode'),
    },
    {
      id: 'alerts',
      title: 'Safety Alerts',
      subtitle: 'Recent emergency alerts',
      icon: 'notifications' as const,
      color: COLORS.warning,
      onPress: () => router.push('/(tabs)/alerts'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      {/* Header */}
      <LinearGradient colors={GRADIENTS.primary} style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Good evening,</Text>
              <Text style={styles.userName}>{userName}</Text>
            </View>
            
            <Pressable 
              style={styles.profileButton}
              onPress={() => router.push('/(tabs)/profile')}
            >
              <Ionicons name="person-circle" size={40} color="rgba(255,255,255,0.9)" />
            </Pressable>
          </View>
          
          <View style={styles.statusCard}>
            <View style={styles.statusIndicator}>
              <View style={[styles.statusDot, { backgroundColor: COLORS.success }]} />
              <Text style={styles.statusText}>Safe & Protected</Text>
            </View>
            <Text style={styles.statusSubtext}>
              3 guardians • Location sharing active
            </Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Emergency SOS Section */}
        <View style={styles.sosSection}>
          <Text style={styles.sectionTitle}>Emergency SOS</Text>
          <Text style={styles.sectionSubtitle}>
            Hold for 2 seconds to activate emergency mode
          </Text>
          
          <View style={styles.sosContainer}>
            <SimpleSOSButton size={140} />
          </View>
          
          <View style={styles.emergencyInfo}>
            <View style={styles.infoRow}>
              <Ionicons name="call" size={16} color={COLORS.textSecondary} />
              <Text style={styles.infoText}>Automatically calls emergency services</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="location" size={16} color={COLORS.textSecondary} />
              <Text style={styles.infoText}>Shares live location with guardians</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="flash" size={16} color={COLORS.textSecondary} />
              <Text style={styles.infoText}>Activates flashlight and sound alerts</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <View style={styles.actionsGrid}>
            {quickActions.map((action) => (
              <Pressable
                key={action.id}
                style={styles.actionCard}
                onPress={action.onPress}
                android_ripple={{ color: 'rgba(0,0,0,0.1)' }}
              >
                <View style={[styles.actionIcon, { backgroundColor: `${action.color}15` }]}>
                  <Ionicons name={action.icon} size={24} color={action.color} />
                </View>
                
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                
                <View style={styles.actionArrow}>
                  <Ionicons name="chevron-forward" size={16} color={COLORS.textSecondary} />
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Safety Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>Safety Tips</Text>
          
          <View style={styles.tipCard}>
            <View style={styles.tipIcon}>
              <Ionicons name="bulb" size={20} color={COLORS.warning} />
            </View>
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Stay Alert in Unfamiliar Areas</Text>
              <Text style={styles.tipText}>
                Always share your live location when walking alone, especially in new neighborhoods or late at night.
              </Text>
            </View>
          </View>
          
          <View style={styles.tipCard}>
            <View style={styles.tipIcon}>
              <Ionicons name="people" size={20} color={COLORS.info} />
            </View>
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Keep Guardians Updated</Text>
              <Text style={styles.tipText}>
                Regularly update your guardian contacts and make sure they know how to use the app.
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom Padding */}
        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingTop: StatusBar.currentHeight || 0,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    padding: 24,
    paddingTop: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    fontWeight: '400',
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 2,
  },
  profileButton: {
    opacity: 0.9,
  },
  statusCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  statusSubtext: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 13,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 24,
  },
  sosSection: {
    padding: 24,
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
    textAlign: 'center',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  sosContainer: {
    marginBottom: 24,
  },
  emergencyInfo: {
    alignSelf: 'stretch',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  infoText: {
    marginLeft: 12,
    fontSize: 13,
    color: COLORS.textSecondary,
    flex: 1,
  },
  actionsSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  actionsGrid: {
    gap: 12,
  },
  actionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    flex: 1,
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    flex: 1,
  },
  actionArrow: {
    marginLeft: 12,
  },
  tipsSection: {
    paddingHorizontal: 24,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  tipIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  tipText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  bottomPadding: {
    height: 32,
  },
});