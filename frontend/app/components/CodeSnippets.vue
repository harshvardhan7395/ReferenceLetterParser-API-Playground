<script setup>
const props = defineProps({
  text: { type: String, default: '' },
  language: { type: String, default: 'de' }
})

const activeTab = ref('curl')
const copied = ref(false)

const escaped = computed(() =>
  (props.text || '').replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n')
)

const snippets = computed(() => ({
  curl:
`curl -X POST https://api.verlingo.de/v1/parse \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{"text":"${escaped.value}","language":"${props.language}"}'`,

  js:
`const response = await fetch('https://api.verlingo.de/v1/parse', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: JSON.stringify({
    text: "${escaped.value}",
    language: "${props.language}"
  })
});
const data = await response.json();
console.log(data);`,

  python:
`import requests

response = requests.post(
  'https://api.verlingo.de/v1/parse',
  headers={
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  json={
    'text': "${escaped.value}",
    'language': '${props.language}'
  }
)
print(response.json())`
}))

const copy = async () => {
  await navigator.clipboard.writeText(snippets.value[activeTab.value])
  copied.value = true
  setTimeout(() => { copied.value = false }, 2000)
}

const tabLabels = { curl: 'curl', js: 'JavaScript', python: 'Python' }
</script>

<template>
  <div class="mt-4">
    <h6 class="text-muted text-uppercase fw-bold small mb-2">Code Snippets</h6>
    <div class="d-flex justify-content-between align-items-center mb-0">
      <ul class="nav nav-tabs border-0">
        <li v-for="(label, key) in tabLabels" :key="key" class="nav-item">
          <button
            :class="['nav-link px-3 py-1 small', activeTab === key ? 'active fw-semibold' : 'text-muted']"
            @click="activeTab = key"
          >
            {{ label }}
          </button>
        </li>
      </ul>
      <button class="btn btn-sm btn-outline-secondary" @click="copy">
        {{ copied ? '✓ Copied!' : 'Copy' }}
      </button>
    </div>
    <pre
      class="bg-dark text-light p-3 rounded-bottom rounded-end mb-0"
      style="font-size:0.78rem;overflow-x:auto;min-height:120px;margin-top:-1px;border-top:1px solid #444"
    >{{ snippets[activeTab] }}</pre>
  </div>
</template>
