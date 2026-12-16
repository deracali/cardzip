# RemixAI Agent Operations

Vite + React operations demo for reviewing the content queue, editing prompt drafts, configuring guardrails, and auditing operator activity.

## Run locally

```bash
npm install
npm run dev
```

The demo stores queue actions, prompt settings, guardrails, activity events, and operator sign-in state in browser `localStorage`.

The prompt preview does not call an AI provider. Guardrails and queue actions are local demo settings and do not enforce server-side controls. Connect an authenticated backend and model provider before production use.
