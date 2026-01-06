import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  StatusBar,
  Alert,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS, GRADIENTS, SHADOWS, TYPOGRAPHY, SPACING } from '@constants/theme';

export default function ProfessionalEmergencyScreen() {
  const [activeTimer, setActiveTimer] = React.useState(47); // seconds since activation
  const [status, setStatus] = React.useState({
    locationSharing: true,
    contactsNotified: 3,
    emergencyServices: false,
    aiAnalysis: true,
  });

  const handleCancel = () => {
    Alert.alert(
      '⚠️ Cancel Emergency',
      'Are you sure you want to deactivate the emergency alert? This will stop location sharing and notify your contacts that you are safe.',
      [
        { text: 'Keep Active', style: 'cancel' },
        {
          text: 'Deactivate',
          style: 'destructive',
          onPress: () => {
            router.back();
          },
        },
      ]
    );
  };

  const handleCallEmergency = () => {
    Alert.alert(
      '🚨 Emergency Services', 
      'This will immediately connect you to emergency services (911). Are you in immediate danger?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Now', style: 'destructive', onPress: () => {} }
      ]
    );
  };

  const handleUpdateContacts = () => {
    Alert.alert('📱 Contact Update', 'Sending status update to your guardians...');
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#DC2626" />
      
      <LinearGradient colors={['#DC2626', '#EF4444']} style={styles.background}>
        {/* Header with Timer */}
        <View style={styles.header}>
          <View style={styles.alertBadge}>
            <Ionicons name="warning" size={24} color="#FFFFFF" />
            <Text style={styles.alertText}>EMERGENCY ACTIVE</Text>
          </View>
          
          <View style={styles.timerCard}>
            <Text style={styles.timerLabel}>Active Duration</Text>
            <Text style={styles.timerValue}>{formatTimer(activeTimer)}</Text>
          </View>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Status Grid */}
          <View style={styles.statusGrid}>
            <View style={styles.statusCard}>
              <View style={[styles.statusIcon, { backgroundColor: 'rgba(34, 197, 94, 0.2)' }]}>
                <Ionicons name="location" size={28} color="#22C55E" />
              </View>
              <Text style={styles.statusTitle}>Live GPS</Text>
              <Text style={styles.statusValue}>Precision Tracking</Text>
              <Text style={styles.statusDesc}>±3m accuracy</Text>
            </View>

            <View style={styles.statusCard}>
              <View style={[styles.statusIcon, { backgroundColor: 'rgba(59, 130, 246, 0.2)' }]}>
                <Ionicons name="people" size={28} color="#3B82F6" />
              </View>
              <Text style={styles.statusTitle}>Guardians</Text>
              <Text style={styles.statusValue}>{status.contactsNotified} Notified</Text>
              <Text style={styles.statusDesc}>All responded</Text>
            </View>

            <View style={styles.statusCard}>
              <View style={[styles.statusIcon, { backgroundColor: 'rgba(168, 85, 247, 0.2)' }]}>
                <Ionicons name="shield-checkmark" size={28} color="#A855F7" />
              </View>
              <Text style={styles.statusTitle}>AI Monitor</Text>
              <Text style={styles.statusValue}>Active</Text>
              <Text style={styles.statusDesc}>Analyzing situation</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            <Pressable style={styles.primaryAction} onPress={handleCallEmergency}>
              <LinearGradient colors={['#991B1B', '#DC2626']} style={styles.actionGradient}>
                <Ionicons name="call" size={24} color="#FFFFFF" />
                <Text style={styles.primaryActionText}>Call Emergency Services</Text>
              </LinearGradient>
            </Pressable>

            <View style={styles.secondaryActions}>
              <Pressable style={styles.secondaryAction} onPress={handleUpdateContacts}>
                <View style={styles.secondaryContent}>
                  <Ionicons name="chatbubble-ellipses" size={20} color="#3B82F6" />
                  <Text style={styles.secondaryActionText}>Update Guardians</Text>
                </View>
              </Pressable>

              <Pressable style={styles.secondaryAction} onPress={() => {}}>
                <View style={styles.secondaryContent}>
                  <Ionicons name="camera" size={20} color="#059669" />
                  <Text style={styles.secondaryActionText}>Send Photo</Text>
                </View>
              </Pressable>
            </View>
          </View>

          {/* Status Timeline */}
          <View style={styles.timelineContainer}>
            <Text style={styles.timelineTitle}>Emergency Timeline</Text>
            
            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineText}>SOS activated - Location sharing started</Text>
                <Text style={styles.timelineTime}>47 seconds ago</Text>
              </View>
            </View>

            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineText}>3 guardians notified via SMS & push</Text>
                <Text style={styles.timelineTime}>45 seconds ago</Text>
              </View>
            </View>

            <View style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineText}>AI safety analysis initiated</Text>
                <Text style={styles.timelineTime}>42 seconds ago</Text>
              </View>
            </View>
          </View>

          {/* Safety Instructions */}
          <View style={styles.instructionsCard}>
            <Text style={styles.instructionsTitle}>🛡️ Safety Protocol Active</Text>
            <View style={styles.instruction}>
              <Ionicons name="checkmark-circle" size={16} color="#22C55E" />
              <Text style={styles.instructionText}>Your location is being continuously tracked</Text>
            </View>
            <View style={styles.instruction}>
              <Ionicons name="checkmark-circle" size={16} color="#22C55E" />
              <Text style={styles.instructionText}>All guardians have been alerted with your status</Text>
            </View>
            <View style={styles.instruction}>
              <Ionicons name="checkmark-circle" size={16} color="#22C55E" />
              <Text style={styles.instructionText}>AI is monitoring for safety indicators</Text>
            </View>
          </View>
        </ScrollView>

        {/* Cancel Button */}
        <View style={styles.footer}>
          <Pressable style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelButtonText}>Deactivate Emergency</Text>
            <Ionicons name="shield-checkmark" size={20} color="rgba(255,255,255,0.8)" />
          </Pressable>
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
  },
  header: {
    padding: 24,
    paddingTop: 16,
    alignItems: 'center',
  },
  alertBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
    marginBottom: 16,
  },
  alertText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
  },
  timerCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  timerLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
  },
  timerValue: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '900',
    fontFamily: 'monospace',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  statusGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statusCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  statusIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statusTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  statusValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  statusDesc: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 10,
    textAlign: 'center',
  },
  actionsContainer: {
    marginBottom: 24,
  },
  primaryAction: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    ...SHADOWS.large,
  },
  actionGradient: {
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  primaryActionText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryAction: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  secondaryContent: {
    alignItems: 'center',
    gap: 8,
  },
  secondaryActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  timelineContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  timelineTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22C55E',
    marginTop: 6,
    marginRight: 12,
  },
  timelineContent: {
    flex: 1,
  },
  timelineText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
    marginBottom: 2,
  },
  timelineTime: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
  },
  instructionsCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  instructionsTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  instruction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  instructionText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
    flex: 1,
  },
  footer: {
    padding: 24,
    paddingBottom: 32,
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  cancelButtonText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 16,
    fontWeight: '600',
  },
});