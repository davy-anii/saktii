# SHAKTI – Smart Safety App

<div align="center">

# 🛡️ SHAKTI

**Smart Safety Guardian**

A comprehensive mobile safety application built with React Native, Expo, Supabase, and Firebase.

[![React Native](https://img.shields.io/badge/React%20Native-0.74-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-~51.0-000020.svg)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.1-blue.svg)](https://www.typescriptlang.org/)

</div>

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Database Setup](#database-setup)
- [Firebase Setup](#firebase-setup)
- [Running the App](#running-the-app)
- [Project Structure](#project-structure)
- [Features Breakdown](#features-breakdown)
- [Contributing](#contributing)

---

## ✨ Features

### Core Features

- **🏠 Professional Home Page** - Beautiful blue gradient landing page with white animated elements
- **🔐 Complete Authentication** - Sign in/Sign up with email & password + Google OAuth support
- **👤 User Profiles** - Custom usernames and profile management
- **📱 Personalized Dashboard** - Safety dashboard with quick actions and stats
- **📸 Profile Management** - Photo upload via Firebase Storage
- **👥 Emergency Contacts** - Add/manage up to 5 emergency contacts
- **📍 Live GPS Tracking** - Real-time location tracking with background support
- **🚨 SOS Button** - One-tap emergency alert system
- **🔔 Push Notifications** - FCM integration for instant alerts
- **🗺️ Interactive Map** - Google Maps with live location display
- **👁️ Guardian Mode** - Real-time location monitoring for trusted contacts
- **📊 Alert Dashboard** - View and manage emergency alerts
- **📜 Location History** - Track and review location logs

### UI/UX Features

- **🎨 Professional Design** - Modern blue gradient theme (#1E40AF, #3B82F6, #06B6D4)
- **✨ White Floating Animations** - Smooth animated elements on home page
- **📱 Responsive Layout** - Optimized for all screen sizes
- **🌙 Clean Interface** - Minimal, intuitive user experience
- **💫 Micro-interactions** - Haptic feedback and delightful animations
- **🛡️ Trust Indicators** - Security badges and professional branding

---

## 🛠 Tech Stack

### Frontend
- **React Native** - Cross-platform mobile framework
- **Expo** - Development toolchain and SDK
- **TypeScript** - Type-safe JavaScript
- **Expo Router** - File-based navigation
- **React Native Reanimated** - High-performance animations
- **React Native Maps** - Google Maps integration

### Backend & Services
- **Supabase** - Backend-as-a-Service
  - Authentication
  - PostgreSQL Database
  - Real-time subscriptions
- **Firebase** - Google services
  - Cloud Storage (profile photos)
  - Cloud Messaging (push notifications)
- **Google Maps API** - Location services

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Expo CLI** (`npm install -g expo-cli`)
- **Git**
- **iOS Simulator** (Mac only) or **Android Studio**
- **Supabase Account** ([supabase.com](https://supabase.com))
- **Firebase Account** ([firebase.google.com](https://firebase.google.com))
- **Google Cloud Account** (for Maps API)

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd SHAKTI
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Install Expo CLI (if not already installed)

```bash
npm install -g expo-cli
```

---

## ⚙️ Configuration

### 1. Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
# Supabase Configuration
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Firebase Configuration
EXPO_PUBLIC_FIREBASE_API_KEY=your-firebase-api-key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
EXPO_PUBLIC_FIREBASE_APP_ID=your-app-id

# Google Maps API
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

### 2. Firebase Configuration Files

#### For iOS:
- Download `GoogleService-Info.plist` from Firebase Console
- Place it in the root directory

#### For Android:
- Download `google-services.json` from Firebase Console
- Place it in the root directory

---

## 🗄️ Database Setup

### Option 1: Quick Setup (Recommended)

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy the entire contents of `supabase-schema.sql` file
4. Paste and run the SQL script

This will create all tables with proper structure, indexes, and Row Level Security policies.

### Option 2: Manual Setup

Run these SQL commands in your Supabase SQL Editor:

#### 1. Users Table (with Username)

```sql
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  full_name TEXT,
  phone_number TEXT,
  profile_picture_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Policies for users table
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.users
  FOR INSERT WITH CHECK (auth.uid() = id);
```

#### 2. Emergency Contacts Table

```sql
CREATE TABLE emergency_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  relationship TEXT NOT NULL,
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE emergency_contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own contacts" ON emergency_contacts
  FOR ALL USING (auth.uid() = user_id);
```

#### 3. Alerts Table

```sql
CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('sos', 'manual', 'hardware')),
  status TEXT NOT NULL CHECK (status IN ('active', 'resolved', 'cancelled')),
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  address TEXT,
  message TEXT,
  triggered_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  resolved_at TIMESTAMP WITH TIME ZONE
);

ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own alerts" ON alerts
  FOR ALL USING (auth.uid() = user_id);
```

#### 4. Location Logs Table

```sql
CREATE TABLE location_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  alert_id UUID REFERENCES alerts(id) ON DELETE CASCADE,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  accuracy DOUBLE PRECISION,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  speed DOUBLE PRECISION,
  heading DOUBLE PRECISION
);

ALTER TABLE location_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own locations" ON location_logs
  FOR ALL USING (auth.uid() = user_id);

-- Index for better query performance
CREATE INDEX location_logs_user_timestamp_idx ON location_logs(user_id, timestamp DESC);
CREATE INDEX location_logs_alert_idx ON location_logs(alert_id);
```

#### 5. Guardian Sessions Table

```sql
CREATE TABLE guardian_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  guardian_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  alert_id UUID REFERENCES alerts(id) ON DELETE SET NULL,
  status TEXT NOT NULL CHECK (status IN ('active', 'ended')),
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  ended_at TIMESTAMP WITH TIME ZONE
);

ALTER TABLE guardian_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own sessions" ON guardian_sessions
  FOR ALL USING (auth.uid() = user_id OR auth.uid() = guardian_id);
```

---

## 🔥 Firebase Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Add iOS and Android apps

### 2. Enable Services

#### Cloud Storage
```
1. Go to Storage in Firebase Console
2. Click "Get Started"
3. Set up security rules:
```

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /profile-photos/{userId}/{fileName} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /alert-media/{fileName} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

#### Cloud Messaging
```
1. Go to Cloud Messaging
2. Copy Server Key for backend use
3. Enable FCM API in Google Cloud Console
```

---

## 🗺️ Google Maps Setup

### 1. Enable APIs

Go to [Google Cloud Console](https://console.cloud.google.com/):

1. Create a new project or select existing
2. Enable these APIs:
   - Maps SDK for Android
   - Maps SDK for iOS
   - Geocoding API
   - Places API

### 2. Create API Key

1. Go to Credentials
2. Create API Key
3. Restrict the key to your app's bundle ID (iOS) and package name (Android)

---

## 📱 Running the App

### Start Development Server

```bash
npx expo start
```

### Run on iOS Simulator

```bash
npx expo run:ios
```

### Run on Android Emulator

```bash
npx expo run:android
```

### Run on Physical Device

1. Install **Expo Go** app from App Store/Play Store
2. Scan the QR code from the terminal

---

## 📁 Project Structure

```
SHAKTI/
├── app/                          # Expo Router pages
│   ├── auth/                     # Authentication screens
│   │   ├── signin.tsx           # Sign in with email/password & Google
│   │   └── signup.tsx           # Sign up with username field
│   ├── (auth)/                   # Legacy auth (being migrated)
│   │   ├── _layout.tsx
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── forgot-password.tsx
│   ├── (tabs)/                   # Main app tabs
│   │   ├── _layout.tsx
│   │   ├── dashboard.tsx
│   │   ├── map.tsx
│   │   ├── contacts.tsx
│   │   ├── alerts.tsx
│   │   └── profile.tsx
│   ├── home.tsx                  # Landing page with animations
│   ├── dashboard.tsx             # User dashboard after login
│   ├── professional-emergency.tsx # Emergency screen
│   ├── guardian-mode.tsx         # Guardian mode screen
│   ├── _layout.tsx               # Root layout
│   └── index.tsx                 # Entry point (redirects to home)
├── src/
│   ├── components/               # Reusable components
│   │   ├── SimpleSOSButton.tsx  # Enhanced SOS button
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── TextInput.tsx
│   │   ├── BottomSheet.tsx
│   │   ├── ContactCard.tsx
│   │   └── AlertCard.tsx
│   ├── services/                 # API services
│   │   ├── supabase.ts          # Supabase client with auth service
│   │   ├── firebase.ts
│   │   └── location.ts
│   ├── contexts/                 # React contexts
│   │   ├── AuthContext.tsx
│   │   └── LocationContext.tsx
│   ├── constants/                # Constants
│   │   ├── theme.ts             # Professional blue theme
│   │   └── config.ts
│   └── types/                    # TypeScript types
│       └── index.ts
├── assets/                       # Static assets
├── supabase-schema.sql          # Complete database schema
├── .env.example                 # Environment template
├── app.json                     # Expo configuration
├── babel.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## 🎯 Features Breakdown

### 1. Home Page & Authentication Flow
- **Landing Page** (`/home`) - Professional blue gradient with white floating animations
- **Sign Up** (`/auth/signup`) - Create account with username, email, and password
- **Sign In** (`/auth/signin`) - Login with email/password or Google OAuth
- **Google Sign-In** - Optional OAuth integration (requires Google Cloud setup)
- **Password Reset** - Forgot password functionality
- **Auto-Login** - Session management with AsyncStorage

### 2. User Dashboard
- **Welcome Section** - Personalized greeting with username
- **Quick Stats** - Safety status, guardian count, GPS tracking status
- **Emergency SOS Button** - One-tap access to emergency features
- **Quick Actions** - Guardian Mode, Contacts, History, Resources
- **Safety Tips** - Daily safety advice
- **Profile Management** - View and edit user profile
- **Sign Out** - Secure logout functionality

### 3. Live Tracking
- Background location updates every 10 seconds
- Real-time location logging to database
- Map view with user marker
- Location history playback

### 4. Emergency System
- Instant SOS alert creation
- Notify all emergency contacts
- Store alert with location and timestamp
- Real-time location sharing during alert
- Alert resolution tracking

### 5. Guardian Mode
- Share location with trusted contacts
- Real-time location updates
- Active session management
- Privacy controls

---

## 🔐 Security Features

- Row Level Security (RLS) on all database tables
- Authenticated API calls only
- Secure storage for sensitive data
- Firebase Storage security rules
- Background location with user permission

---

## 📱 App Permissions

### iOS Info.plist
```xml
<key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
<string>SHAKTI needs your location to track and share with emergency contacts during emergencies.</string>

<key>NSLocationWhenInUseUsageDescription</key>
<string>SHAKTI needs your location to show on the map and share during emergencies.</string>

<key>NSCameraUsageDescription</key>
<string>SHAKTI needs camera access to update your profile photo.</string>

<key>NSPhotoLibraryUsageDescription</key>
<string>SHAKTI needs photo library access to update your profile photo.</string>
```

### Android Manifest Permissions
```xml
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.VIBRATE" />
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Module not found errors
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npx expo start --clear
```

#### 2. Location not working
- Check permissions are granted
- Ensure location services are enabled
- Verify API keys are correct

#### 3. Firebase initialization errors
- Verify google-services.json / GoogleService-Info.plist are in root
- Check Firebase configuration in .env
- Rebuild the app after adding config files

#### 4. Supabase connection issues
- Verify SUPABASE_URL and SUPABASE_ANON_KEY
- Check database tables are created
- Verify RLS policies are set correctly

---

## 🚀 Building for Production

### iOS

```bash
# Build for App Store
eas build --platform ios

# Or using Expo
npx expo build:ios
```

### Android

```bash
# Build APK/AAB
eas build --platform android

# Or using Expo
npx expo build:android
```

---

## 📄 License

This project is licensed under the MIT License.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

<div align="center">

**Built with ❤️ for Safety**

🛡️ **SHAKTI** - Your Personal Safety Guardian

</div>
