<template>
  <a-config-provider :locale="locale" :theme="themeConfig">
    <router-view />
  </a-config-provider>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { theme } from 'ant-design-vue';
import esES from 'ant-design-vue/es/locale/es_ES';
import { useColorModeStore } from '@/stores/colorMode';
import type { ThemeConfig } from 'ant-design-vue/es/config-provider/context';

const colorModeStore = useColorModeStore();

const locale = esES;

const themeConfig = computed<ThemeConfig>(() => ({
  algorithm: colorModeStore.algorithm,
  token: {
    colorPrimary: '#10b981',
  },
}));
</script>
