# Task 4: Phrase Annotator

Status: Pending
Created: 2026-06-25
Completed: —
Estimate: 25 min

## Goal
Build PhraseAnnotator.vue that takes the parsed result and renders: overall grade badge, a phrase-by-phrase breakdown with color-coded grade badges and explanation text, and an anomalies list.

## Acceptance criteria
- should render overall grade as a Bootstrap badge (green=1, yellow=2, orange=3, red=4-5)
- should render each phrase with its text, category chip, grade badge, and explanation
- should render anomalies list when anomalies array is non-empty
- should not render when result is null

## Implementation steps
1. Create `components/PhraseAnnotator.vue`:
   ```vue
   <script setup>
   const props = defineProps({ result: Object })
   const gradeColor = (g) => ({ 1:'success', 2:'primary', 3:'warning', 4:'danger', 5:'danger' }[g] || 'secondary')
   </script>
   <template>
     <div v-if="result" class="mt-4">
       <!-- Overall grade -->
       <div class="mb-3">
         <span class="fw-bold">Overall Grade: </span>
         <span :class="`badge bg-${gradeColor(result.overall_grade)} fs-6`">
           {{ result.overall_grade }} / 5
         </span>
       </div>
       <!-- Candidate info -->
       <div class="card mb-3 p-3 bg-light">
         <div><strong>Candidate:</strong> {{ result.candidate.name }}</div>
         <div><strong>Role:</strong> {{ result.candidate.role }} at {{ result.candidate.employer }}</div>
         <div><strong>Period:</strong> {{ result.candidate.dates.start }} – {{ result.candidate.dates.end }}</div>
       </div>
       <!-- Phrases -->
       <h6 class="text-muted text-uppercase fw-bold mb-2">Decoded Phrases</h6>
       <div v-for="phrase in result.phrases" :key="phrase.text" class="card mb-2 p-3">
         <div class="d-flex justify-content-between align-items-start mb-1">
           <em class="text-dark">"{{ phrase.text }}"</em>
           <div class="ms-2 text-nowrap">
             <span class="badge bg-secondary me-1">{{ phrase.category }}</span>
             <span :class="`badge bg-${gradeColor(phrase.grade)}`">Grade {{ phrase.grade }}</span>
           </div>
         </div>
         <small class="text-muted">{{ phrase.explanation }}</small>
       </div>
       <!-- Anomalies -->
       <div v-if="result.anomalies?.length" class="alert alert-warning mt-3">
         <strong>Anomalies detected:</strong>
         <ul class="mb-0 mt-1">
           <li v-for="a in result.anomalies" :key="a">{{ a }}</li>
         </ul>
       </div>
     </div>
   </template>
   ```
2. In TryItPanel.vue, replace the raw `<pre>` JSON block with `<PhraseAnnotator :result="result" />` beneath it (keep the `<pre>` as a collapsible "Raw JSON" toggle)
3. Add a Bootstrap `<details>` / `<summary>` toggle for the raw JSON so developers can still see the full response

## Notes
- Grade color mapping: 1=success (dark green), 2=primary (blue), 3=warning (amber), 4-5=danger (red)
- Keep the raw JSON visible via toggle — the playground is for developers who want to see the actual response shape
