# Speed to Lead Agent

An Expo app demo for local service businesses to capture, qualify, and dispatch leads. The workspace uses local device storage; integrations and sign-in are illustrative and do not connect to live providers.

## Run the app

From this directory, install the dependencies and start Expo:

```bash
npm install
npm start
```

On Windows, install Watchman first so Metro can use its efficient file watcher:

```powershell
winget install --id facebook.watchman --exact --source winget --scope user
```

Reopen the terminal after installation.

Equivalent Expo CLI command:

```bash
npx expo start
```

For web preview, run `npm run web`. Use the Expo CLI prompts to open the app on a development build, emulator, or Expo Go.

The Settings screen includes editable starter price ranges in NGN. They are illustrative estimates, not verified quotes; the AI attaches them to captured leads and Dispatch displays them separately from booked revenue.
