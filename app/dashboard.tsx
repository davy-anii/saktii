import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Alert,
  Image,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS, SHADOWS } from '@constants/theme';
import { authService } from '@services/supabase';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const [user, setUser] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await authService.signOut();
              router.replace('/home');
            } catch (error: any) {
              Alert.alert('Error', error.message);
            }
          },
        },
      ]
    );
  };

  const handleSOSPress = () => {
    router.push('/professional-emergency');
  };

  const handleGuardianMode = () => {
    router.push('/guardian-mode');
  };

  const handleContacts = () => {
    router.push('/(tabs)/contacts');
  };

  const handleSettings = () => {
    Alert.alert('Settings', 'Settings screen coming soon!');
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <LinearGradient colors={['#1E40AF', '#3B82F6']} style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  const username = user?.user_metadata?.username || user?.email?.split('@')[0] || 'User';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E40AF" />
      
      <LinearGradient
        colors={['#1E40AF', '#3B82F6', '#06B6D4']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.background}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header with Profile */}
          <View style={styles.header}>
            <View style={styles.profileSection}>
              <View style={styles.avatarContainer}>
                <LinearGradient
                  colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
                  style={styles.avatar}
                >
                  <Ionicons name="person" size={40} color="#FFFFFF" />
                </LinearGradient>
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.welcomeText}>Welcome back,</Text>
                <Text style={styles.username}>{username}</Text>
              </View>
            </View>
            <Pressable style={styles.settingsButton} onPress={handleSettings}>
              <Ionicons name="settings-outline" size={24} color="#FFFFFF" />
            </Pressable>
          </View>

          {/* Quick Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <LinearGradient
                colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)']}
                style={styles.statGradient}
              >
                <Ionicons name="shield-checkmark" size={32} color="#FFFFFF" />
                <Text style={styles.statValue}>Active</Text>
                <Text style={styles.statLabel}>Safety Status</Text>
              </LinearGradient>
            </View>
            
            <View style={styles.statCard}>
              <LinearGradient
                colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)']}
                style={styles.statGradient}
              >
                <Ionicons name="people" size={32} color="#FFFFFF" />
                <Text style={styles.statValue}>0</Text>
                <Text style={styles.statLabel}>Guardians</Text>
              </LinearGradient>
            </View>
            
            <View style={styles.statCard}>
              <LinearGradient
                colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)']}
                style={styles.statGradient}
              >
                <Ionicons name="location" size={32} color="#FFFFFF" />
                <Text style={styles.statValue}>On</Text>
                <Text style={styles.statLabel}>GPS Tracking</Text>
              </LinearGradient>
            </View>
          </View>

          {/* Emergency SOS Button */}
          <View style={styles.sosSection}>
            <Text style={styles.sectionTitle}>Emergency Response</Text>
            <Pressable
              style={({ pressed }) => [
                styles.sosButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={handleSOSPress}
            >
              <LinearGradient
                colors={['#EF4444', '#DC2626']}
                style={styles.sosGradient}
              >
                <View style={styles.sosIconContainer}>
                  <Ionicons name="alert-circle" size={48} color="#FFFFFF" />
                </View>
                <Text style={styles.sosText}>EMERGENCY SOS</Text>
                <Text style={styles.sosSubtext}>Press to activate emergency alert</Text>
              </LinearGradient>
            </Pressable>
          </View>

          {/* Quick Actions */}
          <View style={styles.actionsSection}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            
            <View style={styles.actionGrid}>
              <Pressable
                style={({ pressed }) => [
                  styles.actionCard,
                  pressed && styles.buttonPressed,
                ]}
                onPress={handleGuardianMode}
              >
                <View style={[styles.actionIcon, { backgroundColor: 'rgba(59, 130, 246, 0.2)' }]}>
                  <Ionicons name="eye" size={28} color="#FFFFFF" />
                </View>
                <Text style={styles.actionTitle}>Guardian Mode</Text>
                <Text style={styles.actionDesc}>Share live location</Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.actionCard,
                  pressed && styles.buttonPressed,
                ]}
                onPress={handleContacts}
              >
                <View style={[styles.actionIcon, { backgroundColor: 'rgba(34, 197, 94, 0.2)' }]}>
                  <Ionicons name="people" size={28} color="#FFFFFF" />
                </View>
                <Text style={styles.actionTitle}>Contacts</Text>
                <Text style={styles.actionDesc}>Manage guardians</Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.actionCard,
                  pressed && styles.buttonPressed,
                ]}
                onPress={() => Alert.alert('History', 'View your activity history')}
              >
                <View style={[styles.actionIcon, { backgroundColor: 'rgba(245, 158, 11, 0.2)' }]}>
                  <Ionicons name="time" size={28} color="#FFFFFF" />
                </View>
                <Text style={styles.actionTitle}>History</Text>
                <Text style={styles.actionDesc}>Activity log</Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.actionCard,
                  pressed && styles.buttonPressed,
                ]}
                onPress={() => Alert.alert('Resources', 'Safety resources and tips')}
              >
                <View style={[styles.actionIcon, { backgroundColor: 'rgba(168, 85, 247, 0.2)' }]}>
                  <Ionicons name="book" size={28} color="#FFFFFF" />
                </View>
                <Text style={styles.actionTitle}>Resources</Text>
                <Text style={styles.actionDesc}>Safety guides</Text>
              </Pressable>
            </View>
          </View>

          {/* Safety Tips */}
          <View style={styles.tipsSection}>
            <Text style={styles.sectionTitle}>Safety Tip of the Day</Text>
            <View style={styles.tipCard}>
              <Ionicons name="bulb" size={24} color="#FCD34D" />
              <Text style={styles.tipText}>
                Always share your location with trusted contacts when traveling alone at night.
              </Text>
            </View>
          </View>

          {/* Sign Out Button */}
          <Pressable
            style={({ pressed }) => [
              styles.signOutButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleSignOut}
          >
            <Ionicons name="log-out-outline" size={20} color="rgba(255,255,255,0.9)" />
            <Text style={styles.signOutText}>Sign Out</Text>
          </Pressable>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarContainer: {
    borderRadius: 40,
    overflow: 'hidden',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  userInfo: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 4,
  },
  username: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  settingsButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  statGradient: {
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 4,
    textAlign: 'center',
  },
  sosSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  sosButton: {
    borderRadius: 24,
    overflow: 'hidden',
    ...SHADOWS.large,
  },
  sosGradient: {
    padding: 32,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 24,
  },
  sosIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  sosText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 8,
    letterSpacing: 2,
  },
  sosSubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  actionsSection: {
    marginBottom: 32,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: (width - 60) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    ...SHADOWS.medium,
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    textAlign: 'center',
  },
  actionDesc: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  tipsSection: {
    marginBottom: 32,
  },
  tipCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  tipText: {
    flex: 1,
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.95)',
    lineHeight: 22,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    gap: 8,
    marginBottom: 20,
  },
  signOutText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  buttonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.8,
  },
});
