import { Stack } from 'expo-router';
import { AuthProvider } from '@contexts/AuthContext';
import { LocationProvider } from '@contexts/LocationContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { COLORS } from '@constants/theme';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <LocationProvider>
          <StatusBar style="light" backgroundColor={COLORS.primary} />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="home" />
            <Stack.Screen name="auth/signin" />
            <Stack.Screen name="auth/signup" />
            <Stack.Screen name="dashboard" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="professional-welcome" />
            <Stack.Screen name="professional-emergency" />
            <Stack.Screen name="guardian-mode" />
          </Stack>
        </LocationProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  );
}
