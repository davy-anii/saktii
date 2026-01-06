import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { AlertCard } from '@components/AlertCard';
import { FadeIn } from '@components/Animations';
import { useAlerts } from '@hooks/useAlerts';
import { COLORS, SPACING, TYPOGRAPHY } from '@constants/theme';

export default function AlertsScreen() {
  const { alerts, resolveAlert } = useAlerts();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Alert History</Text>
        <Text style={styles.subtitle}>{alerts.length} total alerts</Text>
      </View>

      <FlatList
        data={alerts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <FadeIn delay={index * 50}>
            <AlertCard
              alert={item}
              onPress={() => router.push(`/alert-detail?id=${item.id}`)}
              onResolve={() => resolveAlert(item.id)}
            />
          </FadeIn>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="notifications-outline" size={64} color={COLORS.textLight} />
            <Text style={styles.emptyText}>No alerts yet</Text>
            <Text style={styles.emptySubtext}>Your alert history will appear here</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundDark,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 60,
    paddingBottom: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  title: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textInverse,
    fontWeight: '700',
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textInverse,
    opacity: 0.9,
    marginTop: SPACING.xs,
  },
  list: {
    padding: SPACING.lg,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xxl * 2,
  },
  emptyText: {
    ...TYPOGRAPHY.h4,
    color: COLORS.textSecondary,
    marginTop: SPACING.lg,
  },
  emptySubtext: {
    ...TYPOGRAPHY.body,
    color: COLORS.textLight,
    marginTop: SPACING.xs,
  },
});
