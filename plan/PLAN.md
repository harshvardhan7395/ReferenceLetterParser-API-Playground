
# Plan: ZeugnisParser API Playground

Status: Completed
Created: 2026-06-25
Completed: 2026-06-25

## What "done" looks like
A developer opens the playground in a browser, pastes a German employment reference letter into the "Try it" panel, clicks Parse, waits ~1 second, and sees: a structured JSON response with candidate info, an overall grade (1–5), a list of decoded phrases each with category/grade/explanation, and any anomalies flagged. Beneath the response, three code snippet tabs (curl / JS fetch / Python) auto-update with the user's actual input and copy to clipboard on click. A left-side nav shows the full OpenAPI spec for the `/v1/parse` endpoint rendered via Scalar. The whole thing runs with `npm run dev` (frontend) and `node server/index.js` (mock API) — two commands, zero config.

## File & Folder Structure

```
zeugnis-playground/
├── frontend/                        # Nuxt 3 app
│   ├── app.vue
│   ├── nuxt.config.js
│   ├── package.json
│   ├── pages/
│   │   └── index.vue               # Single page layout
│   ├── components/
│   │   ├── TryItPanel.vue          # Textarea + Parse button + response viewer
│   │   ├── PhraseAnnotator.vue     # Highlighted phrase list with grade badges
│   │   ├── CodeSnippets.vue        # curl/JS/Python tabs with clipboard copy
│   │   └── SpecViewer.vue          # Scalar OpenAPI renderer (iframe or component)
│   ├── composables/
│   │   └── useZeugnisParser.js     # fetch logic, loading state, error handling
│   ├── assets/
│   │   └── openapi.yaml            # OpenAPI 3.0 spec for ZeugnisParser
│   └── public/
│       └── sample-zeugnis.txt      # Pre-loaded sample letter for demo
│
└── mock-api/                        # Express mock server
    ├── package.json
    ├── index.js                     # Express app entry, CORS, routes
    ├── routes/
    │   └── parse.js                 # POST /v1/parse handler
    └── data/
        └── zeugnis-response.js      # Hardcoded realistic Zeugnis parse result
```

## Pinned Dependencies

### frontend/package.json
```json
{
  "dependencies": {
    "nuxt": "3.11.2",
    "vue": "3.4.21",
    "bootstrap": "5.3.3",
    "@scalar/api-reference": "1.24.4"
  }
}
```

### mock-api/package.json
```json
{
  "dependencies": {
    "express": "4.19.2",
    "cors": "2.8.5"
  }
}
```

## Test Scenarios
- should return parsed JSON with candidate, grade, phrases, anomalies when valid German text is POSTed to /v1/parse
- should show loading spinner when Parse button is clicked and response is pending
- should display phrase list with grade badges and explanations when response arrives
- should update code snippets with user's pasted text when input changes
- should copy snippet to clipboard when copy button is clicked
- should display error message when API returns 429
- should render OpenAPI spec in the spec viewer on page load

## Tasks
- [x] [01-mock-api.md](01-mock-api.md) — Express mock API with /v1/parse, CORS, latency, 429 simulation
- [x] [02-nuxt-scaffold.md](02-nuxt-scaffold.md) — Nuxt 3 project scaffold, Bootstrap, layout, nav
- [x] [03-try-it-panel.md](03-try-it-panel.md) — TryItPanel: textarea, fetch, loading state, JSON response display
- [x] [04-phrase-annotator.md](04-phrase-annotator.md) — PhraseAnnotator: phrase list with grade badges and explanations
- [x] [05-code-snippets.md](05-code-snippets.md) — CodeSnippets: tabs, dynamic generation, clipboard copy
- [x] [06-spec-viewer.md](06-spec-viewer.md) — SpecViewer: OpenAPI YAML + Scalar renderer

## Cut List (drop in this order if time runs short)
1. Scalar spec viewer (SpecViewer.vue) — replace with a static `<pre>` block showing the YAML
2. Python snippet tab — ship curl + JS only
3. 429 simulation in mock API — just always return 200
4. Sample letter auto-load from public/sample-zeugnis.txt — hardcode it in TryItPanel instead
5. Anomalies section in response UI — still return it from API, just don't render it in the UI