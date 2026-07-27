<template>
  <div class="app-title">
    <img src="/logo-martech.svg" alt="Logo" class="logo" />
    <span v-if="!collapsed" class="brand-text">PF Alimentos</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  collapsed?: boolean;
}>();
</script>

<style scoped>
.app-title {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 0 16px;
}
.logo {
  height: 32px;
  width: 32px;
}
.brand-text {
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  white-space: nowrap;
}
</style>
