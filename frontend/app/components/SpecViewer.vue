<script setup>
import yaml from 'js-yaml'
import specYaml from '~/assets/openapi.yaml?raw'

const spec = computed(() => yaml.load(specYaml))

const resolveRef = (ref) => {
  if (!ref) return null
  // ref format: '#/components/schemas/Foo'
  const parts = ref.replace('#/', '').split('/')
  return parts.reduce((obj, key) => obj?.[key], spec.value)
}

const resolveSchema = (schema) => {
  if (!schema) return null
  if (schema.$ref) return resolveRef(schema.$ref)
  return schema
}

const schemaFields = (schema) => {
  const resolved = resolveSchema(schema)
  if (!resolved?.properties) return []
  return Object.entries(resolved.properties).map(([name, def]) => {
    const resolvedDef = def.$ref ? resolveRef(def.$ref) : def
    return {
      name,
      type: resolvedDef?.type || (def.$ref ? def.$ref.split('/').pop() : ''),
      required: resolved.required?.includes(name),
      description: resolvedDef?.description || def.description || '',
      example: resolvedDef?.example ?? def.example ?? null,
      enum: resolvedDef?.enum || null,
      isArray: resolvedDef?.type === 'array',
      arrayItemRef: resolvedDef?.items?.$ref?.split('/').pop() || resolvedDef?.items?.type || null
    }
  })
}

const methodColor = { get: 'success', post: 'dark', put: 'warning', patch: 'info', delete: 'danger' }
const statusColor = (code) => code < 300 ? 'success' : code < 500 ? 'warning' : 'danger'

const activeEndpoint = ref(null)
const activeResponse = ref('200')
const showRawYaml = ref(false)

const endpoints = computed(() => {
  if (!spec.value?.paths) return []
  return Object.entries(spec.value.paths).flatMap(([path, methods]) =>
    Object.entries(methods).map(([method, op]) => ({ path, method, op }))
  )
})

const toggle = (key) => {
  activeEndpoint.value = activeEndpoint.value === key ? null : key
}
</script>

<template>
  <div class="d-flex flex-column h-100 overflow-hidden" v-if="spec">

    <!-- Header from spec.info -->
    <div class="px-3 pt-3 pb-2 border-bottom flex-shrink-0">
      <div class="text-muted text-uppercase mb-1" style="font-size:0.68rem">API Reference</div>
      <div class="fw-semibold">
        {{ spec.info.title }}
        <span class="badge bg-secondary ms-1">v{{ spec.info.version }}</span>
      </div>
      <div class="text-muted" style="font-size:0.73rem">{{ spec.info.description?.split('\n')[0] }}</div>
    </div>

    <!-- Servers from spec.servers -->
    <div class="px-3 py-2 border-bottom bg-light flex-shrink-0">
      <div class="text-muted text-uppercase mb-1" style="font-size:0.68rem">Servers</div>
      <div v-for="server in spec.servers" :key="server.url" class="font-monospace" style="font-size:0.73rem">
        <span class="badge me-1" :class="server.description === 'Local mock' ? 'bg-success' : 'bg-secondary'" style="font-size:0.62rem">
          {{ server.description === 'Local mock' ? 'MOCK' : 'PROD' }}
        </span>
        {{ server.url }}
      </div>
    </div>

    <!-- Auth from spec.components.securitySchemes -->
    <div class="px-3 py-2 border-bottom flex-shrink-0" v-if="spec.components?.securitySchemes">
      <div class="text-muted text-uppercase mb-1" style="font-size:0.68rem">Auth</div>
      <div v-for="(scheme, name) in spec.components.securitySchemes" :key="name" style="font-size:0.73rem">
        <span class="fw-semibold">{{ name }}</span>
        <span class="text-muted ms-1">— {{ scheme.type }} / {{ scheme.scheme }}</span>
        <div class="font-monospace text-muted" style="font-size:0.7rem">Authorization: Bearer <span class="text-warning">YOUR_API_KEY</span></div>
      </div>
    </div>

    <!-- Endpoints from spec.paths -->
    <div class="overflow-auto flex-grow-1">
      <div class="px-3 pt-2">
        <div class="text-muted text-uppercase mb-2" style="font-size:0.68rem">Endpoints</div>

        <div v-for="({ path, method, op }) in endpoints" :key="`${method}:${path}`" class="mb-2">
          <!-- Endpoint header row -->
          <div
            class="d-flex align-items-center gap-2 p-2 rounded border"
            style="cursor:pointer"
            :style="activeEndpoint === `${method}:${path}` ? 'background:#f8f9fa' : ''"
            @click="toggle(`${method}:${path}`)"
          >
            <span class="badge text-uppercase" :class="`bg-${methodColor[method] || 'secondary'}`" style="font-size:0.68rem;min-width:38px">{{ method }}</span>
            <span class="font-monospace fw-semibold" style="font-size:0.82rem">{{ path }}</span>
            <span class="text-muted small ms-auto me-1" style="font-size:0.73rem">{{ op.summary }}</span>
            <span style="font-size:0.7rem">{{ activeEndpoint === `${method}:${path}` ? '▲' : '▼' }}</span>
          </div>

          <!-- Expanded endpoint detail -->
          <div v-if="activeEndpoint === `${method}:${path}`" class="border border-top-0 rounded-bottom p-3" style="background:#fafafa">
            <p v-if="op.description" class="text-muted small mb-3">{{ op.description }}</p>

            <!-- Request body -->
            <template v-if="op.requestBody">
              <div class="text-uppercase text-muted mb-2" style="font-size:0.68rem">
                Request Body
                <span v-if="op.requestBody.required" class="text-danger ms-1">* required</span>
              </div>
              <template v-for="(mediaType, contentType) in op.requestBody.content" :key="contentType">
                <div class="text-muted mb-1" style="font-size:0.7rem">{{ contentType }}</div>
                <div class="mb-3">
                  <div
                    v-for="field in schemaFields(mediaType.schema)"
                    :key="field.name"
                    class="d-flex gap-2 align-items-start border-bottom py-1"
                    style="font-size:0.75rem"
                  >
                    <span class="font-monospace fw-semibold text-dark" style="min-width:80px">{{ field.name }}</span>
                    <span class="badge bg-light text-dark border" style="font-size:0.65rem">{{ field.type }}</span>
                    <span v-if="field.required" class="badge bg-danger" style="font-size:0.62rem">required</span>
                    <span class="text-muted">{{ field.description }}</span>
                  </div>
                </div>
              </template>
            </template>

            <!-- Responses -->
            <div class="text-uppercase text-muted mb-2" style="font-size:0.68rem">Responses</div>
            <div class="d-flex gap-1 mb-2 flex-wrap">
              <button
                v-for="(resp, code) in op.responses"
                :key="code"
                class="btn btn-sm"
                :class="activeResponse === code ? `btn-${statusColor(Number(code))}` : `btn-outline-${statusColor(Number(code))}`"
                style="font-size:0.7rem;padding:2px 8px"
                @click="activeResponse = code"
              >
                {{ code }}
              </button>
            </div>

            <template v-if="op.responses[activeResponse]">
              <div class="text-muted mb-2" style="font-size:0.73rem">{{ op.responses[activeResponse].description }}</div>
              <template v-for="(mediaType, contentType) in op.responses[activeResponse].content" :key="contentType">
                <div
                  v-for="field in schemaFields(mediaType.schema)"
                  :key="field.name"
                  class="d-flex gap-2 align-items-start border-bottom py-1"
                  style="font-size:0.75rem"
                >
                  <span class="font-monospace fw-semibold text-dark" style="min-width:100px">{{ field.name }}</span>
                  <span class="badge bg-light text-dark border" style="font-size:0.65rem">
                    {{ field.isArray ? `${field.arrayItemRef}[]` : field.type }}
                  </span>
                  <span class="text-muted">{{ field.description }}</span>
                </div>
              </template>
            </template>
          </div>
        </div>
      </div>

      <!-- Raw YAML toggle -->
      <div class="px-3 pb-3 mt-2">
        <button class="btn btn-link btn-sm p-0 text-muted" style="font-size:0.72rem" @click="showRawYaml = !showRawYaml">
          {{ showRawYaml ? 'Hide' : 'Show' }} raw OpenAPI spec
        </button>
        <pre v-if="showRawYaml" class="bg-light border rounded p-2 mt-1 overflow-auto" style="font-size:0.67rem;max-height:300px">{{ specYaml }}</pre>
      </div>
    </div>
  </div>
</template>
