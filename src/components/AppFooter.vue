<template>
  <a-layout-footer class="app-footer">
    Middleware Pfalimentos © {{ year }}
  </a-layout-footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<style scoped>
.app-footer {
  text-align: center;
  font-size: 14px;
}
</style>
