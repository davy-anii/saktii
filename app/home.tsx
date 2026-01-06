import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  StatusBar,
  Animated,
  Dimensions,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS, SHADOWS } from '@constants/theme';

const { width, height } = Dimensions.get('window');

// Animated floating element component
const FloatingElement = ({ delay = 0, duration = 3000, size = 100, top, left }: any) => {
  const translateY = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(translateY, {
            toValue: -30,
            duration: duration,
            useNativeDriver: true,
            delay,
          }),
          Animated.timing(translateY, {
            toValue: 0,
            duration: duration,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 0.6,
            duration: duration / 2,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.3,
            duration: duration / 2,
            useNativeDriver: true,
          }),
        ]),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, []);

  return (
    <Animated.View
      style={[
        styles.floatingElement,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          top,
          left,
          opacity,
          transform: [{ translateY }],
        },
      ]}
    />
  );
};

export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleGetStarted = () => {
    router.push('/auth/signin');
  };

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
          {/* Floating White Animated Elements */}
          <FloatingElement delay={0} duration={4000} size={150} top={80} left={-30} />
          <FloatingElement delay={1000} duration={3500} size={100} top={200} left={width - 70} />
          <FloatingElement delay={500} duration={4500} size={80} top={400} left={50} />
          <FloatingElement delay={1500} duration={3000} size={120} top={600} left={width - 100} />
          <FloatingElement delay={800} duration={4200} size={90} top={height - 200} left={30} />

          {/* Hero Section */}
          <Animated.View
            style={[
              styles.heroSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
              },
            ]}
          >
            {/* Logo Container with White Glow */}
            <View style={styles.logoContainer}>
              <LinearGradient
                colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
                style={styles.logoGlow}
              >
                <View style={styles.logoInner}>
                  <Ionicons name="shield-checkmark" size={80} color="#FFFFFF" />
                </View>
              </LinearGradient>
            </View>

            {/* App Name with Animation */}
            <Animated.Text style={[styles.appName, { opacity: fadeAnim }]}>
              SHAKTI
            </Animated.Text>
            
            <Animated.Text style={[styles.tagline, { opacity: fadeAnim }]}>
              Your Personal Safety Guardian
            </Animated.Text>

            {/* Feature Cards */}
            <View style={styles.featuresContainer}>
              <Animated.View style={[styles.featureCard, { opacity: fadeAnim }]}>
                <View style={[styles.featureIconContainer, { backgroundColor: 'rgba(239, 68, 68, 0.2)' }]}>
                  <Ionicons name="alert-circle" size={32} color="#FFFFFF" />
                </View>
                <Text style={styles.featureTitle}>Smart SOS</Text>
                <Text style={styles.featureDesc}>Instant emergency alerts with one tap</Text>
              </Animated.View>

              <Animated.View style={[styles.featureCard, { opacity: fadeAnim }]}>
                <View style={[styles.featureIconContainer, { backgroundColor: 'rgba(34, 197, 94, 0.2)' }]}>
                  <Ionicons name="location-sharp" size={32} color="#FFFFFF" />
                </View>
                <Text style={styles.featureTitle}>Live Tracking</Text>
                <Text style={styles.featureDesc}>Real-time GPS location sharing</Text>
              </Animated.View>

              <Animated.View style={[styles.featureCard, { opacity: fadeAnim }]}>
                <View style={[styles.featureIconContainer, { backgroundColor: 'rgba(59, 130, 246, 0.2)' }]}>
                  <Ionicons name="people-sharp" size={32} color="#FFFFFF" />
                </View>
                <Text style={styles.featureTitle}>Guardian Network</Text>
                <Text style={styles.featureDesc}>Connect with trusted contacts</Text>
              </Animated.View>
            </View>

            {/* Why Choose Section */}
            <View style={styles.whyChooseSection}>
              <Text style={styles.whyChooseTitle}>Why Choose SHAKTI?</Text>
              
              <View style={styles.benefitItem}>
                <Ionicons name="checkmark-circle" size={24} color="#FFFFFF" />
                <Text style={styles.benefitText}>AI-Powered Emergency Detection</Text>
              </View>
              
              <View style={styles.benefitItem}>
                <Ionicons name="checkmark-circle" size={24} color="#FFFFFF" />
                <Text style={styles.benefitText}>24/7 Guardian Monitoring</Text>
              </View>
              
              <View style={styles.benefitItem}>
                <Ionicons name="checkmark-circle" size={24} color="#FFFFFF" />
                <Text style={styles.benefitText}>Bank-Grade Security</Text>
              </View>
              
              <View style={styles.benefitItem}>
                <Ionicons name="checkmark-circle" size={24} color="#FFFFFF" />
                <Text style={styles.benefitText}>Instant Alert Notifications</Text>
              </View>
            </View>

            {/* CTA Button */}
            <Pressable
              style={({ pressed }) => [
                styles.ctaButton,
                pressed && styles.ctaButtonPressed,
              ]}
              onPress={handleGetStarted}
            >
              <LinearGradient
                colors={['#FFFFFF', '#F0F9FF']}
                style={styles.ctaGradient}
              >
                <Text style={styles.ctaText}>Get Started</Text>
                <Ionicons name="arrow-forward" size={24} color="#1E40AF" />
              </LinearGradient>
            </Pressable>

            {/* Trust Badges */}
            <View style={styles.trustSection}>
              <View style={styles.trustBadge}>
                <Ionicons name="lock-closed" size={16} color="#FFFFFF" />
                <Text style={styles.trustText}>End-to-End Encrypted</Text>
              </View>
              <View style={styles.trustBadge}>
                <Ionicons name="shield-checkmark" size={16} color="#FFFFFF" />
                <Text style={styles.trustText}>Privacy Protected</Text>
              </View>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Empowering women with technology for a safer tomorrow
              </Text>
            </View>
          </Animated.View>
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
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  floatingElement: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  heroSection: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 40,
  },
  logoContainer: {
    marginBottom: 32,
  },
  logoGlow: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.large,
  },
  logoInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  appName: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 6,
    marginBottom: 12,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  tagline: {
    fontSize: 18,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.95)',
    marginBottom: 48,
    textAlign: 'center',
    letterSpacing: 1,
  },
  featuresContainer: {
    width: '100%',
    gap: 16,
    marginBottom: 40,
  },
  featureCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    ...SHADOWS.medium,
  },
  featureIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    flex: 1,
  },
  featureDesc: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.85)',
    flex: 1,
  },
  whyChooseSection: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 24,
    padding: 28,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  whyChooseTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 24,
    textAlign: 'center',
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  benefitText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.95)',
    fontWeight: '500',
  },
  ctaButton: {
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 32,
    ...SHADOWS.large,
  },
  ctaGradient: {
    paddingVertical: 20,
    paddingHorizontal: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  ctaText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E40AF',
    letterSpacing: 1,
  },
  ctaButtonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  trustSection: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  trustBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  trustText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingTop: 16,
  },
  footerText: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 20,
    fontStyle: 'italic',
  },
});
