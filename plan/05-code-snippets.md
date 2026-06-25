# Task 5: Code Snippets

Status: Pending
Created: 2026-06-25
Completed: —
Estimate: 20 min

## Goal
Build CodeSnippets.vue that shows auto-generated curl / JS / Python code snippets reflecting the user's current input text, with clipboard copy on each tab.

## Acceptance criteria
- should render three tabs: curl, JavaScript, Python
- should update snippet content when input text changes (reactive to prop)
- should copy snippet to clipboard when "Copy" button is clicked
- should show "Copied!" feedback for 2 seconds after copy then revert to "Copy"

## Implementation steps
1. Create `components/CodeSnippets.vue`:
   ```vue
   <script setup>
   const props = defineProps({ text: String, language: { default: 'de' } })
   const activeTab = ref('curl')
   const copied = ref(false)

   const escaped = computed(() => (props.text || '').replace(/"/g, '\\"').replace(/\n/g, '\\n'))

   const snippets = computed(() => ({
     curl: `curl -X POST https://api.verlingo.de/v1/parse \\\n  -H "Content-Type: application/json" \\\n  -H "Authorization: Bearer YOUR_API_KEY" \\\n  -d '{"text":"${escaped.value}","language":"${props.language}"}'`,
     js: `const response = await fetch('https://api.verlingo.de/v1/parse', {\n  method: 'POST',\n  headers: {\n    'Content-Type': 'application/json',\n    'Authorization': 'Bearer YOUR_API_KEY'\n  },\n  body: JSON.stringify({\n    text: "${escaped.value}",\n    language: "${props.language}"\n  })\n});\nconst data = await response.json();\nconsole.log(data);`,
     python: `import requests\n\nresponse = requests.post(\n  'https://api.verlingo.de/v1/parse',\n  headers={\n    'Authorization': 'Bearer YOUR_API_KEY',\n    'Content-Type': 'application/json'\n  },\n  json={\n    'text': "${escaped.value}",\n    'language': '${props.language}'\n  }\n)\nprint(response.json())`
   }))

   const copy = async () => {
     await navigator.clipboard.writeText(snippets.value[activeTab.value])
     copied.value = true
     setTimeout(() => { copied.value = false }, 2000)
   }
   </script>
   <template>
     <div class="mt-4">
       <div class="d-flex justify-content-between align-items-center mb-2">
         <ul class="nav nav-tabs">
           <li v-for="lang in ['curl','js','python']" :key="lang" class="nav-item">
             <button :class="['nav-link', activeTab===lang?'active':'']" @click="activeTab=lang">
               {{ lang === 'js' ? 'JavaScript' : lang }}
             </button>
           </li>
         </ul>
         <button class="btn btn-sm btn-outline-secondary" @click="copy">
           {{ copied ? 'Copied!' : 'Copy' }}
         </button>
       </div>
       <pre class="bg-dark text-light p-3 rounded" style="font-size:0.8rem;overflow-x:auto">{{ snippets[activeTab] }}</pre>
     </div>
   </template>
   ```
2. In TryItPanel.vue, pass `text` ref as prop to `<CodeSnippets :text="text" />`
3. Place CodeSnippets below PhraseAnnotator in the right column

## Notes
- `escaped` computed handles quotes and newlines in the user's pasted text — without this, the snippet breaks for multi-line letters
- `navigator.clipboard.writeText` works on localhost without HTTPS — no fallback needed for local demo
- Tab labels: "curl", "JavaScript", "Python" (capitalize JS for display)
