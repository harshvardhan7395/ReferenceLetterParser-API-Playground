<script setup>
defineProps({ result: Object })

const gradeColor = (g) => ({ 1: 'success', 2: 'primary', 3: 'warning', 4: 'danger', 5: 'danger' }[g] || 'secondary')

const gradeLabel = (g) => ({ 1: 'Sehr gut', 2: 'Gut', 3: 'Befriedigend', 4: 'Ausreichend', 5: 'Mangelhaft' }[g] || '—')
</script>

<template>
  <div v-if="result">
    <div class="d-flex align-items-center gap-3 mb-3">
      <div>
        <span class="text-muted small text-uppercase fw-bold">Overall Grade</span><br>
        <span :class="`badge bg-${gradeColor(result.overall_grade)} fs-5 px-3 py-2`">
          {{ result.overall_grade }} / 5 — {{ gradeLabel(result.overall_grade) }}
        </span>
      </div>
    </div>

    <div class="card mb-3 border-0 bg-light">
      <div class="card-body py-2">
        <div class="row small">
          <div class="col-4"><span class="text-muted">Candidate</span><br><strong>{{ result.candidate?.name }}</strong></div>
          <div class="col-4"><span class="text-muted">Role</span><br><strong>{{ result.candidate?.role }}</strong></div>
          <div class="col-4"><span class="text-muted">Employer</span><br><strong>{{ result.candidate?.employer }}</strong></div>
        </div>
        <div class="row small mt-1">
          <div class="col-12">
            <span class="text-muted">Period: </span>
            {{ result.candidate?.dates?.start }} – {{ result.candidate?.dates?.end }}
          </div>
        </div>
      </div>
    </div>

    <h6 class="text-muted text-uppercase fw-bold small mb-2">Decoded Phrases</h6>
    <div v-for="phrase in result.phrases" :key="phrase.text" class="card mb-2 border-start border-4" :class="`border-${gradeColor(phrase.grade)}`">
      <div class="card-body py-2 px-3">
        <div class="d-flex justify-content-between align-items-start mb-1">
          <em class="text-dark small">"{{ phrase.text }}"</em>
          <div class="ms-2 text-nowrap">
            <span class="badge bg-secondary me-1 text-capitalize">{{ phrase.category }}</span>
            <span :class="`badge bg-${gradeColor(phrase.grade)}`">Grade {{ phrase.grade }}</span>
          </div>
        </div>
        <small class="text-muted">{{ phrase.explanation }}</small>
      </div>
    </div>

    <div v-if="result.anomalies?.length" class="alert alert-warning d-flex gap-2 mt-3 mb-0">
      <span>⚠</span>
      <div>
        <strong>Anomalies detected</strong>
        <ul class="mb-0 mt-1 small">
          <li v-for="a in result.anomalies" :key="a">{{ a }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>
