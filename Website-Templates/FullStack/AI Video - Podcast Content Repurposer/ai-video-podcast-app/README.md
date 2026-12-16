# RemixAI Creator App

Expo Router app for organizing podcast and video repurposing projects.

## Install and run

```bash
npm install
npx expo start
```

The app uses `@react-native-async-storage/async-storage` for local project, profile, settings, and demo-session persistence. Install dependencies before running; no `node_modules` directory is included in this workspace.

## Screens

- Sign in and create a local demo profile.
- Home dashboard and project list with status filters and search.
- New project setup for a source URL, language, and content formats.
- Project detail, transcript editor, and editable asset drafts.
- Asset library, local analytics, notifications, billing-plan demo, help, and settings.

## Local-first demo behavior

Projects and preferences stay on the device. Source URLs are metadata only: media download, transcription, AI generation, file upload, social publishing, payment processing, and server authentication are not connected. Generated sample content is clearly presented as editable draft material. Do not treat demo authentication as account security.
