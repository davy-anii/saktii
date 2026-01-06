import React from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { ContactManagement } from '@components/ContactManagement';
import { COLORS } from '@constants/theme';

export default function ContactsScreen() {
  const handleGuardiansUpdate = (guardians: any[]) => {
    // Handle guardians update - could save to AsyncStorage or send to backend
    console.log('Guardians updated:', guardians);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      <View style={styles.content}>
        <ContactManagement onGuardiansUpdate={handleGuardiansUpdate} />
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
