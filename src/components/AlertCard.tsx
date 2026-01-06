import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY, SHADOWS } from '@constants/theme';
import { Alert } from '@/src/types';
import { LinearGradient } from 'expo-linear-gradient';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface AlertCardProps {
  alert: Alert;
  onPress?: () => void;
  onResolve?: () => void;
}

export const AlertCard: React.FC<AlertCardProps> = ({ alert, onPress, onResolve }) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const getStatusColor = () => {
    switch (alert.status) {
      case 'active':
        return COLORS.error;
      case 'resolved':
        return COLORS.success;
      case 'cancelled':
        return COLORS.textLight;
      default:
        return COLORS.textSecondary;
    }
  };

  const getAlertIcon = () => {
    switch (alert.type) {
      case 'sos':
        return 'warning';
      case 'hardware':
        return 'hardware-chip';
      default:
        return 'alert-circle';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.container, animatedStyle]}
      activeOpacity={0.9}
    >
      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: getStatusColor() + '20' }]}>
          <Ionicons name={getAlertIcon()} size={24} color={getStatusColor()} />
        </View>

        <View style={styles.info}>
          <View style={styles.header}>
            <Text style={styles.type}>{alert.type.toUpperCase()} Alert</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
              <Text style={styles.statusText}>{alert.status}</Text>
            </View>
          </View>

          <Text style={styles.address} numberOfLines={1}>
            {alert.address || 'Location unavailable'}
          </Text>

          <Text style={styles.time}>{formatDate(alert.triggeredAt)}</Text>

          {alert.message && (
            <Text style={styles.message} numberOfLines={2}>
              {alert.message}
            </Text>
          )}
        </View>
      </View>

      {alert.status === 'active' && onResolve && (
        <TouchableOpacity
          onPress={(e) => {
            e.stopPropagation();
            onResolve();
          }}
          style={styles.resolveButton}
        >
          <LinearGradient
            colors={[COLORS.success, '#059669']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.resolveGradient}
          >
            <Text style={styles.resolveText}>Resolve</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOWS.medium,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  type: {
    ...TYPOGRAPHY.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  statusBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
  },
  statusText: {
    ...TYPOGRAPHY.caption,
    fontWeight: '600',
    color: COLORS.textInverse,
    textTransform: 'capitalize',
  },
  address: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  time: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textLight,
    marginBottom: SPACING.xs,
  },
  message: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.text,
    fontStyle: 'italic',
  },
  resolveButton: {
    marginTop: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
  },
  resolveGradient: {
    paddingVertical: SPACING.sm,
    alignItems: 'center',
  },
  resolveText: {
    ...TYPOGRAPHY.button,
    color: COLORS.textInverse,
  },
});
