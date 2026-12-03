# SupportPulse AI customer app

This Expo app is a self-contained JavaScript demo. It includes onboarding, local sign-in and account creation, a support inbox, conversation details, a rule-based AI reply lab, a searchable knowledge base, article and customer details, profile editing, and settings.

## Run locally

```bash
npm install
npm run web
```

Use `npm start` for native iOS/Android development.

The app icon is the 512×512 SupportPulse mark at `assets/images/icon.png`, configured for iOS, Android, and Expo builds. Shared screens resize and scroll above the on-screen keyboard on both platforms.

## Build an Android APK

Install or run EAS CLI, sign in, and build with the internal preview profile:

```bash
npx eas-cli build --platform android --profile preview
```

Both `preview` and `production` profiles produce APKs, not Android App Bundles.

## Demo account

- Email: `alex@northstar.com`
- Password: `support123`

New accounts are stored locally. Web data uses browser `localStorage`; native data uses AsyncStorage. The reply helper is local JavaScript and does not call an AI provider or backend.
