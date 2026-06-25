# Task 3: Try It Panel

Status: Pending
Created: 2026-06-25
Completed: —
Estimate: 35 min

## Goal
Build TryItPanel.vue and the useZeugnisParser composable — textarea input, Parse button, loading spinner, JSON response display, and 429 error handling.

## Acceptance criteria
- should show loading spinner when Parse button is clicked and response is pending
- should display parsed JSON response in a formatted block when API returns 200
- should display error message "Rate limit exceeded. Try again in a moment." when API returns 429
- should disable Parse button while loading
- should pre-populate textarea with sample Zeugnis text on first load

## Implementation steps
1. Create `composables/useZeugnisParser.js`:
   ```js
   export const useZeugnisParser = () => {
     const result = ref(null)
     const loading = ref(false)
     const error = ref(null)
     const parse = async (text, language = 'de') => {
       loading.value = true
       error.value = null
       try {
         const res = await fetch('http://localhost:3001/v1/parse', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({ text, language })
         })
         if (res.status === 429) throw new Error('Rate limit exceeded. Try again in a moment.')
         if (!res.ok) throw new Error(`API error: ${res.status}`)
         result.value = await res.json()
       } catch (e) {
         error.value = e.message
       } finally {
         loading.value = false
       }
     }
     return { result, loading, error, parse }
   }
   ```
2. Create `public/sample-zeugnis.txt` with a realistic 150-word German Zeugnis sample letter
3. Create `components/TryItPanel.vue`:
   - `<textarea>` bound to `text` ref, pre-filled with sample on `onMounted`
   - Language selector (just a static `<select>` with `de` pre-selected — no other options needed for demo)
   - "Parse →" button, disabled + shows spinner when `loading`
   - On success: renders `<pre>{{ JSON.stringify(result, null, 2) }}</pre>` in a card
   - On error: Bootstrap `alert-danger` div with error message
4. Import TryItPanel into `pages/index.vue` right column

## Sample Zeugnis text (for public/sample-zeugnis.txt)
```
Herr Thomas Müller war vom 1. März 2019 bis zum 30. November 2023 in unserem
Unternehmen als Software Engineer tätig. Er war stets zu unserer vollsten
Zufriedenheit tätig und hat die ihm übertragenen Aufgaben stets mit großem
Engagement und Sorgfalt erledigt. Herr Müller hat sich stets kollegial verhalten
und war bei Kollegen und Vorgesetzten gleichermaßen geschätzt. Wir bedauern sein
Ausscheiden sehr und wünschen ihm für seinen weiteren beruflichen und privaten
Lebensweg alles Gute.
```

## Notes
- Use `finally` block — not `.then()` — to clear `loading`, so spinner clears on both success and error
- The JSON `<pre>` block is fine for this phase; PhraseAnnotator (Task 4) will add the visual layer on top
