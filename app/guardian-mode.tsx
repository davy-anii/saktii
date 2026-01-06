import React from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { GuardianMode } from '@components/GuardianMode';
import { COLORS } from '@constants/theme';

export default function GuardianModeScreen() {
  // In a real app, these would come from user context/props
  const userId = 'user123';
  const isGuardian = true; // This would be determined by user role/permissions

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      <View style={styles.content}>
        <GuardianMode userId={userId} isGuardian={isGuardian} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
});