export const useZeugnisParser = () => {
  const result = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const parse = async (text, language = 'de') => {
    loading.value = true
    error.value = null
    result.value = null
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