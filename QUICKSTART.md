# 🚀 SHAKTI - Quick Start Guide

## ⚡ Fastest Way to Get Started

### Step 1: Install Dependencies (2 minutes)

```bash
cd SHAKTI
npm install
```

### Step 2: Configure Environment Variables (3 minutes)

Create `.env` file:

```bash
cp .env.example .env
```

Add your keys:
- **Supabase**: Get from https://supabase.com/dashboard
- **Firebase**: Get from https://console.firebase.google.com
- **Google Maps**: Get from https://console.cloud.google.com

### Step 3: Setup Database (5 minutes)

1. Go to your Supabase project
2. Open SQL Editor
3. Copy & run the SQL from `README.md` → Database Setup section
4. Verify tables are created

### Step 4: Setup Firebase (3 minutes)

1. Download `google-services.json` (Android) and `GoogleService-Info.plist` (iOS)
2. Place both files in root directory
3. Enable Storage and Cloud Messaging in Firebase Console

### Step 5: Run the App! (1 minute)

```bash
npx expo start
```

Press:
- `i` for iOS Simulator
- `a` for Android Emulator  
- Scan QR code for physical device

---

## 🎯 First Time Setup Checklist

- [ ] Node.js installed (v18+)
- [ ] Expo CLI installed
- [ ] Supabase account created
- [ ] Firebase project created
- [ ] Google Maps API key obtained
- [ ] Environment variables configured
- [ ] Database tables created
- [ ] Firebase config files added

---

## 🔑 Where to Get API Keys

### Supabase (FREE)
1. Sign up at https://supabase.com
2. Create new project
3. Go to Settings → API
4. Copy URL and `anon` key

### Firebase (FREE)
1. Go to https://console.firebase.google.com
2. Create project
3. Add iOS/Android app
4. Download config files
5. Enable Storage & Cloud Messaging

### Google Maps API (FREE $200/month credit)
1. Go to https://console.cloud.google.com
2. Enable Maps SDK for iOS/Android
3. Create API key
4. Add to `.env`

---

## 🐛 Quick Troubleshooting

### "Module not found" errors
```bash
rm -rf node_modules
npm install
npx expo start --clear
```

### Database connection fails
- Verify Supabase URL and key in `.env`
- Check tables are created
- Run SQL setup scripts again

### App crashes on launch
- Ensure Firebase config files are in root
- Verify all environment variables are set
- Check Node version is 18+

---

## 📱 Test the App

1. **Register**: Create account with email/password
2. **Add Contact**: Add an emergency contact
3. **Enable Tracking**: Toggle location tracking on Dashboard
4. **Test SOS**: Hold SOS button for 2 seconds (won't send alerts in dev)
5. **View Map**: Check live location on Map tab

---

## 🎨 Features Tour

### Dashboard
- **SOS Button**: Hold 2 seconds to trigger emergency
- **Quick Stats**: View total alerts and tracking status
- **Quick Actions**: Fast access to key features

### Map
- **Live Location**: See your current position
- **Real-time Updates**: Location refreshes every 10 seconds
- **Route History**: View past location trail

### Contacts
- **Add up to 5 contacts**: Emergency notification recipients
- **Set Primary**: Mark most important contact
- **Quick Call**: Tap to call directly

### Alerts
- **Alert History**: View all past emergencies
- **Active Alerts**: See ongoing emergencies
- **Resolve**: Mark alerts as resolved

### Profile
- **Update Info**: Change name, phone, photo
- **Settings**: Configure app preferences
- **Sign Out**: Secure logout

---

## 🚀 Ready for Production?

### Build for iOS
```bash
eas build --platform ios
```

### Build for Android  
```bash
eas build --platform android
```

### Setup EAS (Expo Application Services)
```bash
npm install -g eas-cli
eas login
eas build:configure
```

---

## 💡 Pro Tips

1. **Test on Real Device**: Location works better on physical devices
2. **Enable Permissions**: Grant all location permissions for full functionality
3. **Background Tracking**: Works best when app is minimized, not force-closed
4. **Battery Optimization**: Disable battery optimization for consistent tracking
5. **Data Usage**: Location tracking uses minimal data (<1MB/hour)

---

## 📚 Learn More

- **Full Documentation**: See `README.md`
- **API Reference**: Check `src/services/` folder
- **Components**: Browse `src/components/` for UI components
- **Screens**: View `src/screens/` for page implementations

---

## 🆘 Need Help?

- **Issues**: Open GitHub issue
- **Questions**: Check README.md FAQ section
- **Community**: Join discussions

---

## ✅ Next Steps

After successful setup:

1. ✨ Customize theme colors in `src/constants/theme.ts`
2. 🎨 Add your logo to `assets/` folder
3. 📝 Update app name in `app.json`
4. 🔐 Configure security rules in Firebase/Supabase
5. 📱 Test on multiple devices
6. 🚀 Deploy to App Store/Play Store

---

<div align="center">

**Congratulations! 🎉**

You're ready to build with SHAKTI!

🛡️ **SHAKTI** - Your Personal Safety Guardian

</div>
