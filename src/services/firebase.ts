import firebase from '@react-native-firebase/app';
import auth from '@react-native-firebase/auth';
import storage from '@react-native-firebase/storage';
import messaging from '@react-native-firebase/messaging';
import Constants from 'expo-constants';

// Firebase configuration
const firebaseConfig = {
  apiKey: Constants.expoConfig?.extra?.EXPO_PUBLIC_FIREBASE_API_KEY || process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: Constants.expoConfig?.extra?.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: Constants.expoConfig?.extra?.EXPO_PUBLIC_FIREBASE_PROJECT_ID || process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: Constants.expoConfig?.extra?.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: Constants.expoConfig?.extra?.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: Constants.expoConfig?.extra?.EXPO_PUBLIC_FIREBASE_APP_ID || process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase (React Native Firebase auto-initializes from config files)
// No manual initialization needed if google-services.json and GoogleService-Info.plist are present

// Firebase Authentication Service
export const authService = {
  // Sign up with email and password
  signUp: async (email: string, password: string) => {
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(email, password);
      return userCredential.user;
    } catch (error: any) {
      console.error('Error signing up:', error);
      throw new Error(error.message || 'Failed to create account');
    }
  },

  // Sign in with email and password
  signIn: async (email: string, password: string) => {
    try {
      const userCredential = await auth().signInWithEmailAndPassword(email, password);
      return userCredential.user;
    } catch (error: any) {
      console.error('Error signing in:', error);
      throw new Error(error.message || 'Failed to sign in');
    }
  },

  // Sign out
  signOut: async () => {
    try {
      await auth().signOut();
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  },

  // Get current user
  getCurrentUser: () => {
    return auth().currentUser;
  },

  // Send password reset email
  sendPasswordReset: async (email: string) => {
    try {
      await auth().sendPasswordResetEmail(email);
    } catch (error: any) {
      console.error('Error sending password reset:', error);
      throw new Error(error.message || 'Failed to send password reset email');
    }
  },

  // Update user profile
  updateProfile: async (displayName?: string, photoURL?: string) => {
    try {
      const user = auth().currentUser;
      if (!user) throw new Error('No user logged in');
      
      await user.updateProfile({
        displayName: displayName || user.displayName,
        photoURL: photoURL || user.photoURL,
      });
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  },

  // Update email
  updateEmail: async (newEmail: string) => {
    try {
      const user = auth().currentUser;
      if (!user) throw new Error('No user logged in');
      
      await user.updateEmail(newEmail);
    } catch (error: any) {
      console.error('Error updating email:', error);
      throw new Error(error.message || 'Failed to update email');
    }
  },

  // Update password
  updatePassword: async (newPassword: string) => {
    try {
      const user = auth().currentUser;
      if (!user) throw new Error('No user logged in');
      
      await user.updatePassword(newPassword);
    } catch (error: any) {
      console.error('Error updating password:', error);
      throw new Error(error.message || 'Failed to update password');
    }
  },

  // Delete user account
  deleteAccount: async () => {
    try {
      const user = auth().currentUser;
      if (!user) throw new Error('No user logged in');
      
      await user.delete();
    } catch (error: any) {
      console.error('Error deleting account:', error);
      throw new Error(error.message || 'Failed to delete account');
    }
  },

  // Listen to auth state changes
  onAuthStateChanged: (callback: (user: any) => void) => {
    return auth().onAuthStateChanged(callback);
  },

  // Reauthenticate user (required for sensitive operations)
  reauthenticate: async (password: string) => {
    try {
      const user = auth().currentUser;
      if (!user || !user.email) throw new Error('No user logged in');
      
      const credential = auth.EmailAuthProvider.credential(user.email, password);
      await user.reauthenticateWithCredential(credential);
    } catch (error: any) {
      console.error('Error reauthenticating:', error);
      throw new Error(error.message || 'Failed to reauthenticate');
    }
  },
};

// Storage Service for Profile Photos
export const storageService = {
  uploadProfilePhoto: async (userId: string, uri: string): Promise<string> => {
    try {
      const filename = `profile_${userId}_${Date.now()}.jpg`;
      const reference = storage().ref(`profile-photos/${filename}`);
      
      await reference.putFile(uri);
      const downloadURL = await reference.getDownloadURL();
      
      return downloadURL;
    } catch (error) {
      console.error('Error uploading profile photo:', error);
      throw error;
    }
  },

  deleteProfilePhoto: async (photoURL: string): Promise<void> => {
    try {
      const reference = storage().refFromURL(photoURL);
      await reference.delete();
    } catch (error) {
      console.error('Error deleting profile photo:', error);
      throw error;
    }
  },

  uploadAlertMedia: async (alertId: string, uri: string, type: 'image' | 'video'): Promise<string> => {
    try {
      const ext = type === 'image' ? 'jpg' : 'mp4';
      const filename = `alert_${alertId}_${Date.now()}.${ext}`;
      const reference = storage().ref(`alert-media/${filename}`);
      
      await reference.putFile(uri);
      const downloadURL = await reference.getDownloadURL();
      
      return downloadURL;
    } catch (error) {
      console.error('Error uploading alert media:', error);
      throw error;
    }
  },
};

// Firebase Cloud Messaging Service
export const fcmService = {
  requestPermission: async (): Promise<boolean> => {
    try {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      return enabled;
    } catch (error) {
      console.error('Error requesting FCM permission:', error);
      return false;
    }
  },

  getToken: async (): Promise<string | null> => {
    try {
      const token = await messaging().getToken();
      return token;
    } catch (error) {
      console.error('Error getting FCM token:', error);
      return null;
    }
  },

  deleteToken: async (): Promise<void> => {
    try {
      await messaging().deleteToken();
    } catch (error) {
      console.error('Error deleting FCM token:', error);
    }
  },

  onTokenRefresh: (callback: (token: string) => void) => {
    return messaging().onTokenRefresh(callback);
  },

  onMessage: (callback: (message: any) => void) => {
    return messaging().onMessage(callback);
  },

  onNotificationOpenedApp: (callback: (message: any) => void) => {
    return messaging().onNotificationOpenedApp(callback);
  },

  getInitialNotification: async () => {
    return messaging().getInitialNotification();
  },

  subscribeToTopic: async (topic: string): Promise<void> => {
    try {
      await messaging().subscribeToTopic(topic);
    } catch (error) {
      console.error('Error subscribing to topic:', error);
    }
  },

  unsubscribeFromTopic: async (topic: string): Promise<void> => {
    try {
      await messaging().unsubscribeFromTopic(topic);
    } catch (error) {
      console.error('Error unsubscribing from topic:', error);
    }
  },

  setBackgroundMessageHandler: (handler: (message: any) => Promise<void>) => {
    messaging().setBackgroundMessageHandler(handler);
  },
};

// Send notification to specific user (requires backend)
export const notificationService = {
  sendSOSAlert: async (userIds: string[], alertData: any) => {
    // This would call your backend API which uses Firebase Admin SDK
    // to send notifications to specific users
    try {
      // Example: await fetch('YOUR_BACKEND_URL/send-sos', { ... })
      console.log('Sending SOS alert to:', userIds, alertData);
    } catch (error) {
      console.error('Error sending SOS alert:', error);
      throw error;
    }
  },

  sendLocationRequest: async (userId: string, guardianName: string) => {
    try {
      // Call backend to send location request notification
      console.log('Sending location request to:', userId);
    } catch (error) {
      console.error('Error sending location request:', error);
      throw error;
    }
  },
};

export default app;
