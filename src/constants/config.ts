export const APP_CONFIG = {
  name: 'SHAKTI Safety',
  tagline: 'Your Personal Safety Guardian',
  version: '1.0.0',
  
  // Location tracking
  location: {
    distanceInterval: 50, // meters
    timeInterval: 10000, // 10 seconds
    accuracy: 6, // High accuracy
    backgroundTaskName: 'background-location-task',
  },
  
  // SOS Configuration
  sos: {
    buttonPressThreshold: 2000, // 2 seconds press to trigger
    alertRadiusMeters: 5000, // 5km radius for nearby help
  },
  
  // Notification
  notification: {
    channelId: 'shakti-alerts',
    channelName: 'Emergency Alerts',
  },
  
  // Contact limits
  maxEmergencyContacts: 5,
  
  // Map configuration
  map: {
    defaultZoom: 15,
    trackingZoom: 17,
    locationHistoryLimit: 100,
  },
};

export const STORAGE_KEYS = {
  USER_TOKEN: '@shakti:user_token',
  USER_DATA: '@shakti:user_data',
  FCM_TOKEN: '@shakti:fcm_token',
  EMERGENCY_CONTACTS: '@shakti:emergency_contacts',
  TRACKING_ENABLED: '@shakti:tracking_enabled',
};

export const ROUTES = {
  // Auth
  LOGIN: '/(auth)/login',
  REGISTER: '/(auth)/register',
  FORGOT_PASSWORD: '/(auth)/forgot-password',
  
  // Main App
  DASHBOARD: '/(tabs)/dashboard',
  MAP: '/(tabs)/map',
  CONTACTS: '/(tabs)/contacts',
  ALERTS: '/(tabs)/alerts',
  PROFILE: '/(tabs)/profile',
  
  // Modal/Overlay
  SOS_ACTIVE: '/sos-active',
  GUARDIAN_VIEW: '/guardian-view',
  EDIT_PROFILE: '/edit-profile',
  ADD_CONTACT: '/add-contact',
  ALERT_DETAIL: '/alert-detail',
};
