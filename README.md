# ZeugnisParser API Playground

An interactive developer portal for an AI-powered API that parses German employment reference letters (*Arbeitszeugnisse*) — decoding their famously coded language into structured grades, phrase-level analysis, and anomaly flags.

## Why this exists

Small API vendors selling developer integrations face a specific scaling problem: without a self-serve portal, every new ATS or HR platform partner requires manual onboarding — an engineer walking them through the API, explaining the response shape, writing sample code. That doesn't scale past a handful of integrations.

This playground is the solution: a self-serve developer portal that lets an integration partner go from zero to working code without any contact with the vendor's engineering team. Paste a reference letter, see the decoded output explained in plain English, and copy a ready-to-paste snippet in curl, JavaScript, or Python — all in under 30 seconds.

The domain makes the problem concrete: German *Arbeitszeugnisse* use a rigid coded vocabulary where subtle phrasing differences signal very different evaluations. An ATS developer integrating this API needs to understand not just the JSON schema but *what the data means* — which is why explainability (phrase-level grading + explanations) is a first-class feature of the portal, not an afterthought.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | Nuxt 3, Vue 3 (Composition API, `<script setup>`) |
| UI | Bootstrap 5 |
| API spec | OpenAPI 3.0 rendered via Scalar |
| Mock backend | Node.js + Express.js |
| Cross-origin | CORS via `cors` package |

**Key concepts demonstrated:**
- OpenAPI 3.0 spec authoring (request/response schemas, `$ref` components, security schemes)
- Nuxt 3 client-only plugins, composables, and `<ClientOnly>` hydration boundaries
- REST API design: versioned routes (`/v1/parse`), minimal request shape, typed response schema
- Realistic mock API: randomized latency (800–2000ms), 5% rate-limit simulation (429)
- Vue 3 reactivity: `ref`, `computed`, `onMounted`, `finally`-guarded loading state
- Clipboard API with graceful feedback (`navigator.clipboard.writeText`)
- Dynamic code snippet generation from live user input

## How to run locally

Requires Node.js 18+.

**1. Start the mock API**
```bash
cd mock-api
npm install
node index.js
# → running on http://localhost:3001
```

**2. Start the frontend**
```bash
cd frontend
npm install
npm run dev
# → running on http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000).

## What you'll see

- **Left panel** — Interactive OpenAPI spec for the `/v1/parse` endpoint (request shape, response schema, error codes)
- **Right panel** — Paste any German Arbeitszeugnis text, click **Parse →**, and within ~1 second see:
  - Overall grade badge (1–5 scale, color-coded)
  - Candidate metadata extracted from the letter
  - Each coded phrase decoded: category, grade, and a plain-English explanation
  - Anomaly flags (e.g. missing sections)
  - Auto-generated curl / JavaScript / Python snippets reflecting your exact input, with one-click copy

> **Demo:** *(add a screenshot or GIF here — `docs/demo.gif`)*

## Project structure

```
zeugnis-playground/
├── frontend/          # Nuxt 3 app (port 3000)
│   └── app/
│       ├── components/
│       │   ├── TryItPanel.vue       # Main interaction panel
│       │   ├── PhraseAnnotator.vue  # Grade badges + decoded phrase cards
│       │   ├── CodeSnippets.vue     # curl/JS/Python tabs with clipboard
│       │   └── SpecViewer.vue       # Scalar OpenAPI renderer
│       ├── composables/
│       │   └── useZeugnisParser.js  # Fetch logic + reactive state
│       └── assets/
│           └── openapi.yaml         # Full OpenAPI 3.0 spec
└── mock-api/          # Express mock server (port 3001)
    ├── routes/parse.js              # POST /v1/parse handler
    └── data/zeugnis-response.js     # Seeded realistic parse response
```