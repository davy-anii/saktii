import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS, GRADIENTS, SHADOWS, TYPOGRAPHY, SPACING } from '@constants/theme';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const [isPressed, setIsPressed] = React.useState('');

  const handleSignIn = () => {
    router.push('/(auth)/simple-login');
  };

  const handleSignUp = () => {
    router.push('/(auth)/simple-login');
  };

  const handleGuestMode = () => {
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      <LinearGradient colors={GRADIENTS.professional} style={styles.background}>
        {/* Floating Background Elements */}
        <View style={styles.floatingElement1} />
        <View style={styles.floatingElement2} />
        <View style={styles.floatingElement3} />
        
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <LinearGradient 
              colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)']} 
              style={styles.logoGradient}
            >
              <Ionicons name="shield-checkmark" size={60} color="#FFFFFF" />
            </LinearGradient>
          </View>
          
          <Text style={styles.appName}>SHAKTI</Text>
          <Text style={styles.tagline}>Professional Safety Platform</Text>
          
          <View style={styles.descriptionCard}>
            <Text style={styles.description}>
              Advanced women's safety solution with AI-powered emergency response, 
              real-time guardian network, and enterprise-grade security.
            </Text>
          </View>
        </View>

        {/* Features Grid */}
        <View style={styles.featuresGrid}>
          <View style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: 'rgba(239, 68, 68, 0.2)' }]}>
              <Ionicons name="warning" size={24} color="#EF4444" />
            </View>
            <Text style={styles.featureTitle}>Smart SOS</Text>
            <Text style={styles.featureDesc}>AI Emergency Detection</Text>
          </View>
          
          <View style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: 'rgba(34, 197, 94, 0.2)' }]}>
              <Ionicons name="location" size={24} color="#22C55E" />
            </View>
            <Text style={styles.featureTitle}>Live GPS</Text>
            <Text style={styles.featureDesc}>Precision Tracking</Text>
          </View>
          
          <View style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: 'rgba(59, 130, 246, 0.2)' }]}>
              <Ionicons name="people" size={24} color="#3B82F6" />
            </View>
            <Text style={styles.featureTitle}>Guardian Net</Text>
            <Text style={styles.featureDesc}>Trusted Network</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          <Pressable
            style={[
              styles.primaryButton,
              isPressed === 'signin' && styles.buttonPressed
            ]}
            onPressIn={() => setIsPressed('signin')}
            onPressOut={() => setIsPressed('')}
            onPress={handleSignIn}
          >
            <LinearGradient colors={['#FFFFFF', '#F1F5F9']} style={styles.primaryGradient}>
              <View style={styles.buttonContent}>
                <Ionicons name="log-in" size={20} color={COLORS.primary} />
                <Text style={styles.primaryButtonText}>Sign In</Text>
              </View>
            </LinearGradient>
          </Pressable>

          <Pressable
            style={[
              styles.secondaryButton,
              isPressed === 'signup' && styles.buttonPressed
            ]}
            onPressIn={() => setIsPressed('signup')}
            onPressOut={() => setIsPressed('')}
            onPress={handleSignUp}
          >
            <LinearGradient 
              colors={['rgba(255,255,255,0.15)', 'rgba(255,255,255,0.05)']} 
              style={styles.secondaryGradient}
            >
              <View style={styles.buttonContent}>
                <Ionicons name="person-add" size={20} color="#FFFFFF" />
                <Text style={styles.secondaryButtonText}>Create Account</Text>
              </View>
            </LinearGradient>
          </Pressable>

          <Pressable
            style={[
              styles.ghostButton,
              isPressed === 'guest' && styles.buttonPressed
            ]}
            onPressIn={() => setIsPressed('guest')}
            onPressOut={() => setIsPressed('')}
            onPress={handleGuestMode}
          >
            <Text style={styles.ghostButtonText}>Continue as Guest</Text>
            <Ionicons name="arrow-forward" size={16} color="rgba(255,255,255,0.7)" />
          </Pressable>
        </View>

        {/* Trust Indicators */}
        <View style={styles.trustSection}>
          <View style={styles.trustBadge}>
            <Ionicons name="shield-checkmark" size={16} color="#22C55E" />
            <Text style={styles.trustText}>Bank-Grade Security</Text>
          </View>
          <View style={styles.trustBadge}>
            <Ionicons name="lock-closed" size={16} color="#3B82F6" />
            <Text style={styles.trustText}>End-to-End Encrypted</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>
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
    paddingHorizontal: 24,
    position: 'relative',
  },
  // Floating Background Elements
  floatingElement1: {
    position: 'absolute',
    top: 100,
    right: -50,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  floatingElement2: {
    position: 'absolute',
    top: 300,
    left: -30,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  floatingElement3: {
    position: 'absolute',
    bottom: 200,
    right: -20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 32,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    ...SHADOWS.large,
  },
  appName: {
    fontSize: 38,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 4,
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  tagline: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 24,
    letterSpacing: 1.5,
  },
  descriptionCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    ...SHADOWS.medium,
  },
  description: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.85)',
    textAlign: 'center',
    lineHeight: 22,
  },
  featuresGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 32,
    paddingHorizontal: 8,
  },
  featureCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
  },
  buttonsContainer: {
    gap: 16,
    marginBottom: 24,
  },
  primaryButton: {
    borderRadius: 16,
    overflow: 'hidden',
    ...SHADOWS.large,
  },
  primaryGradient: {
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },
  secondaryButton: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  secondaryGradient: {
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  ghostButton: {
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ghostButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.8)',
  },
  buttonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.8,
  },
  trustSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  trustBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  trustText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 24,
  },
  footerText: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    lineHeight: 16,
  },
});