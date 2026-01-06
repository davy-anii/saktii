import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS, GRADIENTS, SHADOWS, TYPOGRAPHY } from '@constants/theme';

interface SimpleSOSButtonProps {
  size?: number;
}

export const SimpleSOSButton = ({ size = 120 }: SimpleSOSButtonProps) => {
  const [isPressed, setIsPressed] = React.useState(false);
  const [isHolding, setIsHolding] = React.useState(false);

  const handlePressIn = () => {
    setIsPressed(true);
    setIsHolding(true);
  };

  const handlePressOut = () => {
    setIsPressed(false);
    setIsHolding(false);
  };

  const handlePress = () => {
    Alert.alert(
      '🚨 EMERGENCY ALERT',
      'This will immediately:\n\n• Send SOS to your guardians\n• Share your live location\n• Start emergency tracking\n\nProceed with emergency activation?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'ACTIVATE SOS',
          style: 'destructive',
          onPress: () => {
            router.push('/professional-emergency');
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { width: size * 1.8, height: size * 1.8 }]}>
      {/* Pulse Ring Effect */}
      <View style={[styles.pulseRing, {
        width: size * 1.4,
        height: size * 1.4,
        borderRadius: size * 0.7,
        opacity: isHolding ? 0.6 : 0.3,
      }]} />
      
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        style={[
          styles.button,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
          isPressed && styles.buttonPressed,
        ]}
      >
        <LinearGradient
          colors={['#DC2626', '#EF4444', '#F87171']}
          style={[
            styles.gradient,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
            },
          ]}
        >
          {/* Inner Glow */}
          <View style={[styles.innerGlow, {
            width: size - 8,
            height: size - 8,
            borderRadius: (size - 8) / 2,
          }]} />
          
          <View style={styles.content}>
            <View style={styles.iconContainer}>
              <Ionicons name="warning" size={size * 0.22} color="#FFFFFF" />
            </View>
            <Text style={[styles.text, { fontSize: size * 0.11 }]}>SOS</Text>
            <Text style={[styles.subtext, { fontSize: size * 0.07 }]}>
              EMERGENCY
            </Text>
          </View>
        </LinearGradient>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  pulseRing: {
    position: 'absolute',
    borderWidth: 3,
    borderColor: '#EF4444',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  button: {
    ...SHADOWS.large,
    shadowColor: '#EF4444',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  buttonPressed: {
    transform: [{ scale: 0.93 }],
  },
  gradient: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  innerGlow: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  iconContainer: {
    padding: 4,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 4,
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '900',
    letterSpacing: 3,
    marginTop: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  subtext: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
    marginTop: 2,
    letterSpacing: 1,
    fontSize: 10,
  },
});