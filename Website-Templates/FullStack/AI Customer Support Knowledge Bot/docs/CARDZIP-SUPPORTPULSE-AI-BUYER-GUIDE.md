# Cardzip SupportPulse AI — Buyer Guide

> Detailed setup and product guide for the mobile app, agent workspace, and admin preview.
> These are separate, local-first demonstrations; see the scope and security sections before use.

## 1. Product overview

SupportPulse AI is a three-part customer-support interface demonstration. The mobile app, agent workspace, and admin preview are separate frontends for exploring support workflows.

### Included

- Expo mobile app for support inboxes, conversations, AI reply experiments, knowledge articles, customer records, profile, and settings.
- Vite agent workspace for an inbox, customer conversations, a knowledge library, reply suggestions, and workspace settings.
- Vite admin preview for sample organization metrics, users, activity, and service status.

### Important scope

These are local-first demos, not a connected support platform. There is no shared application server, production database, real AI-provider connection, live billing, or integrated third-party support service. Sample information is illustrative.

### Package map

- ai-customer-support-app: Expo / React Native mobile application.
- ai-customer-support-agent/ai-customer-support: Vite agent workspace.
- ai-customer-support-admin/ai-customer-support: Vite admin preview.
## 2. Install and start

Install dependencies in each frontend separately. Run commands from that app’s directory; each has its own package manifest.

### Mobile app

- Open ai-customer-support-app and run npm install.
- Run npm run web for the browser version or npm start to open the Expo development tools.
- The Expo app can also be opened on a configured Android or iOS development device.

### Agent workspace

- Open ai-customer-support-agent/ai-customer-support and run npm install.
- Run npm run dev and open the local address printed by Vite.
- Use npm run build to create a Vite production bundle; this does not add a backend.

### Admin preview

- Open ai-customer-support-admin/ai-customer-support and run npm install.
- Run npm run dev and open the local address printed by Vite.
- Use npm run build for a static frontend bundle. Admin data remains sample/demo data.

### Demo sign-ins

Mobile and agent: alex@northstar.com / support123. Admin preview: admin@supportpulse.ai / pulse-demo. These are demonstration credentials only. Do not reuse them for real accounts or expose demo sign-in as production authentication.
## 3. Mobile app tour

The mobile app provides a guided support experience with local sign-in and sample customer-service data.

### Main areas

- Home: overview and shortcuts into support work.
- Inbox and conversation details: browse sample requests and inspect a conversation.
- AI Studio: try locally generated reply suggestions.
- Explore: search knowledge articles and inspect article or customer details.
- Profile and settings: edit the local profile and adjust demo preferences.

### Sign-in and onboarding

Use the demo account above or create a local demo account. Onboarding and authentication demonstrate client-side flows only; no account is created on a remote identity service.

### Keyboard and navigation

Forms use shared keyboard avoidance so their content can move and scroll above the on-screen keyboard. Expo Router organizes the screens under the app’s route tree.

### Persistence

On web, app state is stored in browser localStorage. On native, the app uses AsyncStorage. Clearing browser/site data or reinstalling/clearing app data may remove locally saved demo state.
## 4. Agent workspace tour

The agent frontend is a Vite single-page application for exploring day-to-day support workflows from an agent’s perspective.

### Workspace features

- Inbox views for browsing and selecting sample support conversations.
- Conversation details for reviewing a customer request and trying a suggested response.
- Knowledge base for browsing and maintaining demo support articles.
- Customer and settings areas for inspecting sample records and interface preferences.

### Try a support workflow

Sign in with the agent demo account, open an inbox item, read its customer context, consult a related knowledge article, and test a suggested response. Treat displayed changes as local demo state; they are not sent to a real customer.

### Build and preview

- npm run dev starts the local Vite development server.
- npm run build creates the static frontend bundle.
- npm run preview previews that bundle locally; it does not connect the workspace to a support API.
## 5. Admin preview tour

The admin frontend demonstrates an overview and organization-management presentation. Its dashboards and records are sample content, not operational reporting.

### Preview areas

- Overview cards and charts for illustrative support activity and business metrics.
- User, activity-log, and service-status views populated with example records.
- An admin demo sign-in screen for previewing the interface.

### Interpret metrics carefully

Revenue, subscriptions, customer counts, model usage, and service health are not read from live billing, infrastructure, or AI provider APIs. They do not represent real business or system health.

### Admin demo access

Use admin@supportpulse.ai / pulse-demo. This is a fixed demo login, not a secure role-based authorization system. Do not use it to protect real administration functions.
## 6. Support workflow

Use the three frontends to demonstrate a support journey. Their stores are independent, so work done in one app does not synchronize to the others.

### Suggested walkthrough

- Open the mobile or agent app and sign in with its demo account.
- Review an inbox item and identify the customer’s question and relevant context.
- Search the knowledge base for an applicable answer.
- Try a locally generated reply suggestion and edit it before treating it as a draft.
- Review the admin preview separately to show how a future organization dashboard might be presented.

### Safe demonstration practices

Use fictional data only. Do not paste customer personal information, credentials, payment data, health information, or confidential business information into these demos. Suggestions are examples, not verified support advice.

### No cross-app sync

The mobile app, agent workspace, and admin preview each run their own frontend and local/sample state. Creating a record or changing an item in one does not update the other two.
## 7. AI and knowledge behavior

The “AI” reply experience is a local JavaScript demonstration. It is not a remote large-language-model integration.

### Reply suggestions

The demo analyzes text using local rule-based logic and sample support context to produce a suggested reply. It does not call an AI provider, send prompts to a server, or guarantee that a response is accurate, complete, current, or safe to send.

### Knowledge articles

Sample articles help demonstrate search and agent workflows. A production knowledge service would need managed content, access controls, publishing/version history, retrieval, and a way to keep answers grounded in approved sources.

### Human review

- Verify account, policy, product, and troubleshooting details against authoritative sources.
- Remove unsupported promises and sensitive details from any draft.
- Keep a human agent responsible for approval and sending.
- Do not represent the local reply lab as an autonomous or production AI system.
## 8. Data, privacy, and security

The frontends are suitable for local exploration with fictional data, not for storing or processing real customer information.

### Where demo state lives

- Mobile web: browser localStorage on the current browser and origin.
- Mobile native: device AsyncStorage.
- Agent/admin: frontend-local demo state and sample data; no shared application API or production database.

### Limitations

Local storage is not a secure database or identity system. Demo credentials and logic ship with frontend code and can be inspected. There is no server-side authorization, audit-grade event stream, encryption/key management service, backup policy, retention controls, or tenant isolation.

### Before handling real data

- Implement secure server-side authentication, authorization, and tenant boundaries.
- Use a production database and define encryption, backups, retention, deletion, and audit policies.
- Remove hard-coded demo credentials; protect secrets on the server.
- Complete a privacy, security, and compliance review for the intended jurisdiction and data types.
## 9. Android APK build

The Expo project is configured for EAS Android APK output. These steps start an actual cloud build; they are separate from preparing the configuration.

### Prerequisites

- Install Node.js and dependencies in ai-customer-support-app.
- Sign in to an Expo account with EAS build access.
- Install EAS CLI globally or invoke it with npx.

### Build preview APK

From the mobile app directory, run: npx eas-cli build --platform android --profile preview

### Build production-profile APK

Run: npx eas-cli build --platform android --profile production. Both configured Android profiles use buildType apk; the command uploads/submits a cloud build request and does not guarantee a completed build or store approval.

### App identity and icon

The Android application ID is com.cardzip.supportpulseai. Expo configuration uses the 512 × 512 SupportPulse icon at assets/images/icon.png. Check app.json and eas.json before changing identifiers or build profiles.

### After submission

Follow the build URL printed by EAS, wait for the build to complete, then download and test the APK on supported Android devices. No APK is included merely by running this documentation generator.
## 10. Troubleshooting

Check that commands run from the intended app folder and that the required runtime is installed.

### Install or startup problems

- “Missing script” or package errors: confirm the terminal is in the correct app folder and run npm install there.
- Port already in use: use the alternate port offered by Vite or stop only the process you own.
- Blank or stale browser view: check the terminal for compile errors and refresh after the server is ready.

### Mobile app issues

- Expo cannot find a device: use the Expo development tools and confirm the device and computer can reach one another.
- Old local account/data appears: clear the app’s site data or device app data; this removes local demo state.
- Keyboard obscures a form: test the current screen in the supported Expo runtime and report the device, OS, and steps to reproduce.

### EAS APK issues

- Authentication or permission error: sign in with the Expo account that owns or can access the EAS project.
- Build failure: open the EAS build logs and address the first build error; a valid profile does not guarantee successful cloud compilation.
- Wrong artifact type: check the selected profile in eas.json and verify the completed build artifact is an APK.
## 11. Production readiness checklist

Treat this project as a UI and workflow prototype. A live support service requires substantial backend, security, and operational work.

### Core integrations

- Create a documented backend API and persistent database shared by the client applications.
- Integrate real identity, role-based permissions, support ticket lifecycle, customer records, and approved knowledge sources.
- If AI is required, connect through a secured server-side provider integration with logging, rate limits, privacy controls, and evaluation.

### Operations and assurance

- Replace all fixed demo credentials, sample metrics, and mock activity with controlled production services.
- Add input validation, error handling, monitoring, backups, migration strategy, and recovery procedures.
- Test accessibility, performance, supported devices/browsers, security boundaries, privacy obligations, and release processes.
- Review third-party package licenses and obtain legal approval for the intended distribution and branding.

### Release decision

Do not market demo metrics as actual performance, describe the local reply helper as a connected AI service, or use these frontends to store real customer data until the required integrations and reviews are complete.
## 12. License and handover

This guide documents the SupportPulse AI customer-support frontend demonstrations in the Cardzip workspace.

### What this handover covers

The mobile app, agent workspace, admin preview, their local demo workflows, and the EAS APK configuration described in this guide. A configured APK profile is not itself a built or certified release.

### Third-party components

The project uses Expo, React Native, React, Vite, and other open-source packages. Each dependency remains subject to its own license and terms. Review the package manifests and upstream notices before commercial distribution.

### Before redistribution

Confirm the right to use and distribute all source code, names, logos, images, fonts, and other assets included in your copy. This guide is informational and is not legal advice or a substitute for a signed commercial license.

### Prepared for

Cardzip SupportPulse AI
Buyer documentation and setup handover

---

Prepared for Cardzip SupportPulse AI. Third-party dependencies and included brand assets remain subject to their respective licenses and permissions.
