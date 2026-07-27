<template>
  <a-result
    status="404"
    title="404"
    sub-title="Lo sentimos, la página que visitaste no existe."
  >
    <template #extra>
      <a-button type="primary" @click="$router.push('/dashboard')">
        Volver al inicio
      </a-button>
    </template>
  </a-result>
</template>
