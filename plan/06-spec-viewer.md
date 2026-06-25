# Task 6: OpenAPI Spec Viewer

Status: Pending
Created: 2026-06-25
Completed: —
Estimate: 25 min

## Goal
Write the OpenAPI 3.0 YAML spec for the ZeugnisParser API and render it in the left sidebar using Scalar's API reference component.

## Acceptance criteria
- should render the /v1/parse endpoint with request and response schemas in the left sidebar
- should show request body schema (text: string, language: string)
- should show 200 response schema with candidate, overall_grade, phrases, anomalies
- should show 400 and 429 error response schemas

## Implementation steps
1. Create `assets/openapi.yaml`:
```yaml
openapi: 3.0.3
info:
  title: ZeugnisParser API
  version: 1.0.0
  description: |
    Parse German employment reference letters (Arbeitszeugnisse) using AI.
    Decodes coded HR language and returns structured grades, phrase analysis, and anomaly detection.
servers:
  - url: https://api.verlingo.de/v1
    description: Production
  - url: http://localhost:3001/v1
    description: Local mock
paths:
  /parse:
    post:
      summary: Parse a German employment reference letter
      tags: [Parsing]
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [text]
              properties:
                text:
                  type: string
                  description: Full text of the Arbeitszeugnis
                  example: "Herr Müller war stets zu unserer vollsten Zufriedenheit tätig..."
                language:
                  type: string
                  default: de
                  description: Language code (currently only 'de' supported)
      responses:
        '200':
          description: Successful parse result
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ParseResult'
        '400':
          description: Missing or invalid input
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '429':
          description: Rate limit exceeded
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
components:
  schemas:
    ParseResult:
      type: object
      properties:
        candidate:
          type: object
          properties:
            name: { type: string }
            employer: { type: string }
            role: { type: string }
            dates:
              type: object
              properties:
                start: { type: string, format: date }
                end: { type: string, format: date }
        overall_grade:
          type: integer
          minimum: 1
          maximum: 5
          description: German grade scale — 1 is best, 5 is worst
        phrases:
          type: array
          items:
            $ref: '#/components/schemas/Phrase'
        anomalies:
          type: array
          items: { type: string }
        raw_text:
          type: string
    Phrase:
      type: object
      properties:
        text: { type: string }
        category:
          type: string
          enum: [performance, conduct, teamwork, leadership, closing]
        grade: { type: integer, minimum: 1, maximum: 5 }
        position:
          type: object
          properties:
            start: { type: integer }
            end: { type: integer }
        explanation: { type: string }
    Error:
      type: object
      properties:
        error: { type: string }
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer
security:
  - BearerAuth: []
```

2. Create `components/SpecViewer.vue`:
   - Load the YAML file as a raw string (use `?raw` Vite import)
   - Render using `@scalar/api-reference` — check their Nuxt/Vue integration docs for the exact component name (`ApiReference` or via CDN script tag)
   - Fallback if Scalar integration is tricky: render the YAML in a `<pre>` block with a note "Full spec"

3. Import SpecViewer into `pages/index.vue` left column

## Notes
- Scalar has a Vue component (`@scalar/api-reference`) and a CDN option — try the Vue component first; if import fails within 10 min, fall back to CDN `<script>` tag in nuxt.config `app.head.script`
- The YAML `?raw` import is a Vite feature that works in Nuxt 3 natively — `import spec from '~/assets/openapi.yaml?raw'`
- This task is #1 on the cut list — if time is tight, replace with a styled `<pre>` of the YAML and move on
