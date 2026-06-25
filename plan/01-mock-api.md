# Task 1: Express Mock API

Status: Pending
Created: 2026-06-25
Completed: —
Estimate: 25 min

## Goal
Build the Express mock API at `mock-api/` that accepts POST `/v1/parse`, simulates realistic latency, returns a hardcoded Zeugnis parse response, and occasionally returns 429.

## Acceptance criteria
- should return 200 with valid Zeugnis JSON when POST /v1/parse receives { text, language }
- should take 800–2000ms to respond (randomized)
- should return 429 { error: "rate_limit_exceeded" } on ~5% of requests
- should allow requests from http://localhost:3000 (CORS)
- should return 400 { error: "text is required" } when text field is missing

## Implementation steps
1. `mkdir mock-api && cd mock-api && npm init -y`
2. `npm install express@4.19.2 cors@2.8.5`
3. Create `data/zeugnis-response.js` with hardcoded realistic response:
   - candidate: { name: "Thomas Müller", employer: "Muster GmbH", role: "Software Engineer", dates: { start: "2019-03-01", end: "2023-11-30" } }
   - overall_grade: 2
   - phrases: at least 4 entries covering performance, conduct, teamwork, closing formula
   - anomalies: ["Leadership section omitted — may indicate limited responsibility"]
   - raw_text: echo back from request
4. Create `routes/parse.js` — validate body, random 429 (Math.random() < 0.05), latency await, return response
5. Create `index.js` — express app, cors({ origin: 'http://localhost:3000' }), mount routes, listen on 3001
6. Test with curl: `curl -X POST http://localhost:3001/v1/parse -H "Content-Type: application/json" -d '{"text":"test","language":"de"}'`

## Sample phrase objects to seed
```js
{ text: "stets zu unserer vollsten Zufriedenheit", category: "performance", grade: 1, position: { start: 142, end: 189 }, explanation: "Top grade (1/5) — implies exceptional, unreserved performance." },
{ text: "er hat sich stets kollegial verhalten", category: "conduct", grade: 1, position: { start: 210, end: 248 }, explanation: "Grade 1 conduct — consistently professional and cooperative." },
{ text: "wir wünschen ihm für die Zukunft alles Gute", category: "closing", grade: 2, position: { start: 380, end: 425 }, explanation: "Standard positive closing — absence of 'weiterhin viel Erfolg' slightly lowers grade." }
```

## Notes
- Use `raw_text: req.body.text` in the response so the UI can show it back
- Keep latency simulation as `await new Promise(r => setTimeout(r, 800 + Math.random() * 1200))`
- Run with `node index.js` from the mock-api directory