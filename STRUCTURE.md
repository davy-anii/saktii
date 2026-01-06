# 📂 SHAKTI - Complete Project Structure

```
SHAKTI/
│
├── 📱 app/                                    # Expo Router (Navigation)
│   ├── (auth)/                                # Authentication Flow
│   │   ├── _layout.tsx                        # Auth stack layout
│   │   ├── login.tsx                          # Login screen
│   │   ├── register.tsx                       # Registration screen
│   │   └── forgot-password.tsx                # Password reset
│   │
│   ├── (tabs)/                                # Main App Tabs
│   │   ├── _layout.tsx                        # Tab navigator
│   │   ├── dashboard.tsx                      # Home/Dashboard
│   │   ├── map.tsx                            # Live Map View
│   │   ├── contacts.tsx                       # Emergency Contacts
│   │   ├── alerts.tsx                         # Alert History
│   │   └── profile.tsx                        # User Profile
│   │
│   ├── _layout.tsx                            # Root layout (providers)
│   └── index.tsx                              # App entry point
│
├── 🎨 src/
│   │
│   ├── components/                            # Reusable UI Components
│   │   ├── Animations.tsx                     # SOSRipple, PulseAnimation, FadeIn, LoadingSpinner
│   │   ├── Button.tsx                         # Animated button with variants
│   │   ├── Card.tsx                           # Animated card component
│   │   ├── TextInput.tsx                      # Enhanced text input with icons
│   │   ├── BottomSheet.tsx                    # Modal bottom sheet
│   │   ├── ContactCard.tsx                    # Emergency contact card
│   │   └── AlertCard.tsx                      # Alert item card
│   │
│   ├── screens/                               # Screen Components
│   │   ├── auth/
│   │   │   ├── LoginScreen.tsx                # Login UI & logic
│   │   │   └── RegisterScreen.tsx             # Registration UI & logic
│   │   │
│   │   └── main/
│   │       └── DashboardScreen.tsx            # Dashboard UI & logic
│   │
│   ├── services/                              # API & External Services
│   │   ├── supabase.ts                        # Supabase client & methods
│   │   │   ├── authService                    # Auth methods (signIn, signUp, etc.)
│   │   │   ├── contactsService                # CRUD for contacts
│   │   │   ├── alertsService                  # Alert management
│   │   │   ├── locationService                # Location logs
│   │   │   └── guardianService                # Guardian sessions
│   │   │
│   │   ├── firebase.ts                        # Firebase configuration
│   │   │   ├── storageService                 # Photo upload/delete
│   │   │   ├── fcmService                     # Push notifications
│   │   │   └── notificationService            # Send alerts
│   │   │
│   │   └── location.ts                        # Location Tracking
│   │       ├── requestPermissions()
│   │       ├── startBackgroundTracking()
│   │       ├── stopBackgroundTracking()
│   │       ├── getCurrentLocation()
│   │       ├── reverseGeocode()
│   │       └── calculateDistance()
│   │
│   ├── contexts/                              # React Context Providers
│   │   ├── AuthContext.tsx                    # User authentication state
│   │   │   ├── useAuth hook
│   │   │   ├── signIn, signUp, signOut
│   │   │   └── updateProfile
│   │   │
│   │   └── LocationContext.tsx                # Location tracking state
│   │       ├── useLocation hook
│   │       ├── currentLocation
│   │       ├── trackingEnabled
│   │       └── start/stop tracking
│   │
│   ├── hooks/                                 # Custom React Hooks
│   │   ├── useEmergencyContacts.ts            # Contact management
│   │   │   ├── loadContacts()
│   │   │   ├── addContact()
│   │   │   ├── updateContact()
│   │   │   ├── deleteContact()
│   │   │   └── setPrimaryContact()
│   │   │
│   │   └── useAlerts.ts                       # Alert management
│   │       ├── loadAlerts()
│   │       ├── triggerSOS()
│   │       ├── resolveAlert()
│   │       └── cancelAlert()
│   │
│   ├── constants/                             # App Constants
│   │   ├── theme.ts                           # Design system
│   │   │   ├── COLORS (purple-pink theme)
│   │   │   ├── GRADIENTS
│   │   │   ├── SHADOWS
│   │   │   ├── SPACING
│   │   │   ├── TYPOGRAPHY
│   │   │   ├── BORDER_RADIUS
│   │   │   └── ANIMATION
│   │   │
│   │   └── config.ts                          # App configuration
│   │       ├── APP_CONFIG
│   │       ├── STORAGE_KEYS
│   │       └── ROUTES
│   │
│   └── types/                                 # TypeScript Types
│       └── index.ts
│           ├── User
│           ├── EmergencyContact
│           ├── Alert
│           ├── LocationLog
│           ├── Notification
│           └── GuardianSession
│
├── 📦 assets/                                 # Static Assets
│   ├── icon.png                               # App icon
│   ├── splash.png                             # Splash screen
│   ├── adaptive-icon.png                      # Android adaptive icon
│   └── favicon.png                            # Web favicon
│
├── ⚙️ Configuration Files
│   ├── app.json                               # Expo configuration
│   ├── babel.config.js                        # Babel config (module resolver)
│   ├── tsconfig.json                          # TypeScript config
│   ├── package.json                           # Dependencies
│   ├── .env                                   # Environment variables (SECRET)
│   ├── .env.example                           # Environment template
│   ├── .gitignore                             # Git ignore rules
│   ├── google-services.json                   # Firebase Android config (SECRET)
│   └── GoogleService-Info.plist               # Firebase iOS config (SECRET)
│
└── 📚 Documentation
    ├── README.md                              # Complete documentation
    ├── QUICKSTART.md                          # Quick start guide
    └── STRUCTURE.md                           # This file!
```

---

## 🔑 Key Files Explained

### Navigation (Expo Router)

- **`app/_layout.tsx`**: Root layout with providers (Auth, Location)
- **`app/index.tsx`**: Entry point, redirects to auth or dashboard
- **`app/(auth)/_layout.tsx`**: Auth stack (login, register)
- **`app/(tabs)/_layout.tsx`**: Tab navigator with 5 tabs

### Core Services

- **`src/services/supabase.ts`**: Database operations (280 lines)
  - User profiles, contacts, alerts, location logs
  - Real-time subscriptions
  - CRUD operations

- **`src/services/firebase.ts`**: Firebase services (170 lines)
  - Storage for profile photos
  - FCM for push notifications
  - Notification sending

- **`src/services/location.ts`**: Location tracking (200 lines)
  - Background location updates
  - Permission handling
  - Geocoding and distance calculation

### State Management

- **`AuthContext`**: User authentication and session
- **`LocationContext`**: GPS tracking state
- **Custom Hooks**: Reusable logic for contacts and alerts

### UI Components

All components include:
- **Animations**: Reanimated 2 animations
- **Variants**: Multiple styles (primary, secondary, outline, etc.)
- **Accessibility**: Proper labels and feedback
- **TypeScript**: Full type safety

---

## 📊 Database Schema

### Supabase Tables

1. **`users`** - User profiles
   - id, email, name, phone, profile_photo, blood_group, medical_info

2. **`emergency_contacts`** - Emergency contacts
   - id, user_id, name, phone, relationship, is_primary

3. **`alerts`** - Emergency alerts
   - id, user_id, type, status, latitude, longitude, address, message

4. **`location_logs`** - Location history
   - id, user_id, alert_id, latitude, longitude, accuracy, timestamp

5. **`guardian_sessions`** - Guardian tracking sessions
   - id, user_id, guardian_id, alert_id, status, started_at, ended_at

---

## 🎨 Design System

### Colors
- **Primary**: Purple (`#8B5CF6`)
- **Secondary**: Pink (`#EC4899`)
- **Success**: Green (`#10B981`)
- **Error**: Red (`#EF4444`)
- **Gradients**: Purple → Pink

### Typography
- **Headings**: Bold, modern sans-serif
- **Body**: 16px, readable line height
- **Captions**: 12px, secondary color

### Spacing
- **xs**: 4px, **sm**: 8px, **md**: 16px
- **lg**: 24px, **xl**: 32px, **xxl**: 48px

### Border Radius
- **sm**: 8px, **md**: 12px, **lg**: 16px, **xl**: 24px, **full**: 9999px

---

## 🔄 Data Flow

### Authentication Flow
```
User enters credentials
    ↓
AuthContext.signIn()
    ↓
Supabase Auth
    ↓
Store session + user data
    ↓
Navigate to Dashboard
```

### SOS Trigger Flow
```
User holds SOS button (2s)
    ↓
useAlerts.triggerSOS()
    ↓
Get current location
    ↓
Create alert in Supabase
    ↓
Start location logging
    ↓
Send FCM notifications to contacts
    ↓
Show SOS Active screen
```

### Location Tracking Flow
```
User enables tracking
    ↓
LocationContext.startTracking()
    ↓
Request permissions
    ↓
Start background task
    ↓
Update location every 10s
    ↓
Log to Supabase
    ↓
Update UI markers
```

---

## 🚀 Component Hierarchy

```
<RootLayout>                    # app/_layout.tsx
  <AuthProvider>
    <LocationProvider>
      <Stack>
        <AuthStack>             # app/(auth)/_layout.tsx
          <LoginScreen />
          <RegisterScreen />
        </AuthStack>
        
        <TabsLayout>            # app/(tabs)/_layout.tsx
          <Dashboard />
          <Map />
          <Contacts />
          <Alerts />
          <Profile />
        </TabsLayout>
      </Stack>
    </LocationProvider>
  </AuthProvider>
</RootLayout>
```

---

## 📱 Screen Breakdown

### Dashboard Screen
- SOS button with ripple animation
- Quick stats (alerts count, tracking status)
- Quick action cards (4x grid)
- Recent alerts list
- Profile button

### Map Screen
- Google Maps view
- User location marker
- Real-time position updates
- Location history trail
- Zoom controls

### Contacts Screen
- List of emergency contacts
- Add contact button
- Call/delete actions
- Primary contact badge
- Empty state

### Alerts Screen
- Alert history list
- Active/resolved/cancelled status
- Alert details with location
- Resolve button for active alerts
- Time and date stamps

### Profile Screen
- User avatar and info
- Settings menu
- Edit profile
- Privacy & security
- Sign out

---

## 🔧 Environment Variables

```env
# Supabase
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=

# Firebase
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_APP_ID=

# Google Maps
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=
```

---

## 📦 Dependencies

### Core
- `expo` - Development platform
- `react-native` - Mobile framework
- `typescript` - Type safety

### Navigation
- `expo-router` - File-based routing
- `react-navigation` - Navigation library

### Backend
- `@supabase/supabase-js` - Database client
- `@react-native-firebase/app` - Firebase SDK
- `@react-native-firebase/storage` - Photo storage
- `@react-native-firebase/messaging` - Push notifications

### Location
- `expo-location` - GPS tracking
- `expo-task-manager` - Background tasks
- `react-native-maps` - Map component

### UI/Animation
- `react-native-reanimated` - Animations
- `react-native-gesture-handler` - Gestures
- `expo-linear-gradient` - Gradients
- `expo-blur` - Blur effects
- `react-native-animatable` - Simple animations
- `lottie-react-native` - Lottie animations

### Utilities
- `expo-haptics` - Haptic feedback
- `expo-notifications` - Local notifications
- `expo-image-picker` - Photo picker
- `@react-native-async-storage/async-storage` - Local storage

---

<div align="center">

**Complete Project Structure 📂**

🛡️ **SHAKTI** - Professional React Native Safety App

</div>
