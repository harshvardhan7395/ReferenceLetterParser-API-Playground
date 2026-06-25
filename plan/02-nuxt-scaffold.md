# Task 2: Nuxt 3 Scaffold

Status: Pending
Created: 2026-06-25
Completed: —
Estimate: 20 min

## Goal
Scaffold the Nuxt 3 frontend with Bootstrap 5, a two-column layout (left: spec nav, right: try-it panel), and verify the dev server runs.

## Acceptance criteria
- should serve a page at http://localhost:3000 with no console errors
- should render a two-column layout: left sidebar (~35% width) and right main panel (~65% width)
- should load Bootstrap 5 styles globally (buttons, badges, cards render correctly)

## Implementation steps
1. `npx nuxi@latest init frontend` (select no TypeScript, no ESLint when prompted)
2. `cd frontend && npm install bootstrap@5.3.3 @scalar/api-reference@1.24.4`
3. Add Bootstrap to `nuxt.config.js`:
   ```js
   export default defineNuxtConfig({
     css: ['bootstrap/dist/css/bootstrap.min.css'],
     app: { head: { title: 'ZeugnisParser API Playground' } }
   })
   ```
4. Replace `app.vue` with a shell that imports `pages/index.vue` via `<NuxtPage />`
5. Create `pages/index.vue` with a two-column Bootstrap grid layout:
   - Left col (col-4): placeholder "API Reference" heading
   - Right col (col-8): placeholder "Try it" heading
6. Run `npm run dev` — verify page loads with layout

## Notes
- Use `<script setup>` throughout — no Options API
- Don't install Sass or PostCSS — Bootstrap CSS import is sufficient for this prototype
- The left sidebar will host SpecViewer (Task 6); the right will host TryItPanel (Task 3)
