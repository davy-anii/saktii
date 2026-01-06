import { useEffect } from 'react';
import React from 'react';
import { router } from 'expo-router';
import { View } from 'react-native';

export default function Index() {
  React.useEffect(() => {
    // Small delay to ensure navigation is ready
    const timeout = setTimeout(() => {
      router.replace('/home');
    }, 100);
    
    return () => clearTimeout(timeout);
  }, []);

  return <View style={{ flex: 1 }} />; // Return a view while redirecting
}
