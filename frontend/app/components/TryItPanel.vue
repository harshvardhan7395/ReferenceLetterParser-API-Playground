<script setup>
const { result, loading, error, parse } = useZeugnisParser()
const text = ref('')
const language = ref('de')

onMounted(async () => {
  try {
    const sample = await $fetch('/sample-zeugnis.txt')
    text.value = sample
  } catch {
    text.value = 'Herr Thomas Müller war stets zu unserer vollsten Zufriedenheit tätig.'
  }
})

const handleParse = () => parse(text.value, language.value)
</script>

<template>
  <div>
    <h5 class="fw-bold mb-1">Try it</h5>
    <p class="text-muted small mb-3">Paste a German employment reference letter (Arbeitszeugnis) and parse it.</p>

    <div class="mb-3">
      <label class="form-label fw-semibold">Reference Letter Text</label>
      <textarea
        v-model="text"
        class="form-control font-monospace"
        rows="6"
        placeholder="Paste German Arbeitszeugnis text here..."
      />
    </div>

    <div class="d-flex align-items-center gap-3 mb-4">
      <div>
        <label class="form-label fw-semibold mb-1 small">Language</label>
        <select v-model="language" class="form-select form-select-sm" style="width:auto">
          <option value="de">German (de)</option>
        </select>
      </div>
      <button
        class="btn btn-dark mt-3"
        :disabled="loading || !text.trim()"
        @click="handleParse"
      >
        <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status" />
        {{ loading ? 'Parsing...' : 'Parse →' }}
      </button>
    </div>

    <div v-if="error" class="alert alert-danger">
      <strong>Error:</strong> {{ error }}
    </div>

    <template v-if="result">
      <PhraseAnnotator :result="result" />

      <details class="mt-4">
        <summary class="text-muted small" style="cursor:pointer">Raw JSON response</summary>
        <pre class="bg-light border rounded p-3 mt-2 small overflow-auto" style="max-height:300px">{{ JSON.stringify(result, null, 2) }}</pre>
      </details>

      <CodeSnippets :text="text" :language="language" />
    </template>
  </div>
</template>
