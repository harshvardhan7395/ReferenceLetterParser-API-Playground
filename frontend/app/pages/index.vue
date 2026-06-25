<script setup>
</script>

<template>
  <div class="container-fluid vh-100 d-flex flex-column">
    <nav class="navbar navbar-dark bg-dark px-3 py-2 flex-shrink-0">
      <span class="navbar-brand fw-bold">ZeugnisParser <span class="text-warning">API Playground</span></span>
      <span class="text-secondary small">v1.0 · Mock API</span>
    </nav>
    <div class="row flex-grow-1 overflow-hidden">
      <div class="col-4 border-end bg-light overflow-auto h-100 p-0">
        <SpecViewer />
      </div>
      <div class="col-8 overflow-auto h-100 p-4">
        <TryItPanel />
      </div>
    </div>
  </div>
</template>