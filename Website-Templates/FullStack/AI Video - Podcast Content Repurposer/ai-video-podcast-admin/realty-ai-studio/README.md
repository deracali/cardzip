# RemixAI Admin Console

Vite + React admin demo for managing creator workspaces, content review, processing jobs, model configuration, integrations, usage, audit history, and platform settings.

## Run locally

```bash
npm install
npm run dev
```

The demo stores its workspace records and sign-in state in browser `localStorage`. Content approvals, creator status changes, queue actions, settings, and audit events persist in that browser.

This is not production authentication or a secure administrative system. Do not store real API secrets or use the local moderation and billing screens to control production services. Connect a protected backend before production use.
