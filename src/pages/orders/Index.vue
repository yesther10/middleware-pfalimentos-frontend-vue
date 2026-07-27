<template>
  <div class="orders-page">
    <a-row :gutter="[16, 16]">
      <a-col :span="24">
        <SyncPanel domain="orders" />
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import SyncPanel from '@/components/SyncPanel.vue';
</script>

<style scoped>
.orders-page {
  width: 100%;
}
</style>
