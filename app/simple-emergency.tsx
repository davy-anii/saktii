import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS, GRADIENTS } from '@constants/theme';

export default function EmergencyScreen() {
  const handleCancel = () => {
    Alert.alert(
      'Cancel Emergency',
      'Are you sure you want to cancel the emergency alert?',
      [
        { text: 'No, Keep Active', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          onPress: () => {
            router.back();
          },
        },
      ]
    );
  };

  const handleCallEmergency = () => {
    Alert.alert('Calling 911', 'Emergency services will be contacted immediately.');
  };

  const handleNotifyContacts = () => {
    Alert.alert('Contacts Notified', 'Your emergency contacts have been notified with your location.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.error} />
      
      <LinearGradient colors={GRADIENTS.emergency} style={styles.background}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.alertIcon}>
            <Ionicons name="warning" size={60} color="#FFFFFF" />
          </View>
          
          <Text style={styles.title}>EMERGENCY ACTIVATED</Text>
          <Text style={styles.subtitle}>
            Your location is being shared and contacts are being notified
          </Text>
        </View>

        {/* Status Cards */}
        <View style={styles.statusContainer}>
          <View style={styles.statusCard}>
            <Ionicons name="location" size={32} color={COLORS.success} />
            <Text style={styles.statusTitle}>Location Tracking</Text>
            <Text style={styles.statusText}>Live GPS sharing active</Text>
          </View>

          <View style={styles.statusCard}>
            <Ionicons name="people" size={32} color={COLORS.info} />
            <Text style={styles.statusTitle}>Contacts Notified</Text>
            <Text style={styles.statusText}>3 guardians alerted</Text>
          </View>

          <View style={styles.statusCard}>
            <Ionicons name="time" size={32} color={COLORS.warning} />
            <Text style={styles.statusTitle}>Emergency Timer</Text>
            <Text style={styles.statusText}>Active since 30 seconds</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          <Pressable style={styles.callButton} onPress={handleCallEmergency}>
            <LinearGradient colors={['#DC2626', '#991B1B']} style={styles.buttonGradient}>
              <Ionicons name="call" size={24} color="#FFFFFF" />
              <Text style={styles.callButtonText}>Call 911</Text>
            </LinearGradient>
          </Pressable>

          <Pressable style={styles.notifyButton} onPress={handleNotifyContacts}>
            <View style={styles.notifyButtonContent}>
              <Ionicons name="chatbubble" size={20} color={COLORS.primary} />
              <Text style={styles.notifyButtonText}>Update Contacts</Text>
            </View>
          </Pressable>

          <Pressable style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelButtonText}>Cancel Emergency</Text>
          </Pressable>
        </View>

        {/* Instructions */}
        <View style={styles.instructions}>
          <Text style={styles.instructionText}>
            • Your location is being tracked and shared
          </Text>
          <Text style={styles.instructionText}>
            • Emergency contacts have been notified
          </Text>
          <Text style={styles.instructionText}>
            • Stay calm and follow safety protocols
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
  },
  header: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 32,
  },
  alertIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 1,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 22,
  },
  statusContainer: {
    marginBottom: 32,
  },
  statusCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginLeft: 16,
    flex: 1,
  },
  statusText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginLeft: 16,
    flex: 1,
    marginTop: 4,
  },
  buttonsContainer: {
    gap: 16,
    marginBottom: 32,
  },
  callButton: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonGradient: {
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  callButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  notifyButton: {
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    overflow: 'hidden',
  },
  notifyButtonContent: {
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  notifyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primary,
  },
  cancelButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.8)',
    textDecorationLine: 'underline',
  },
  instructions: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  instructionText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 8,
    lineHeight: 20,
  },
});