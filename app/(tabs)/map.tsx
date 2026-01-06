import React from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { LiveTracking } from '@components/LiveTracking';
import { COLORS } from '@constants/theme';

export default function MapScreen() {
  const guardianIds = ['guardian1', 'guardian2', 'guardian3']; // In real app, get from user context
  
  const handleLocationUpdate = (location: any) => {
    // Send location to guardians via backend
    console.log('Location update:', location);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      <View style={styles.content}>
        <LiveTracking
          isEmergencyMode={false}
          guardianIds={guardianIds}
          onLocationUpdate={handleLocationUpdate}
        />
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
