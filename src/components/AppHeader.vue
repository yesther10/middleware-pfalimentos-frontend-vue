<template>
  <a-layout-header class="app-header">
    <div class="header-left">
      <MenuUnfoldOutlined
        v-if="collapsed"
        class="trigger"
        @click="$emit('toggleSidebar')"
      />
      <MenuFoldOutlined
        v-else
        class="trigger"
        @click="$emit('toggleSidebar')"
      />
    </div>
    <div class="header-right">
      <span class="user-greeting" v-if="user">
        Hola, {{ user.name }}
      </span>
      <a-button
        type="text"
        class="theme-toggle"
        @click="colorModeStore.toggle()"
      >
        <BulbFilled v-if="colorModeStore.mode === 'dark'" />
        <BulbOutlined v-else />
      </a-button>
      <a-button type="text" danger @click="handleLogout">
        <LogoutOutlined />
        Cerrar sesión
      </a-button>
    </div>
  </a-layout-header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import {
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  BulbOutlined,
  BulbFilled,
  LogoutOutlined,
} from '@ant-design/icons-vue';
import { useAuthStore } from '@/stores/auth';
import { useColorModeStore } from '@/stores/colorMode';

defineProps<{
  collapsed?: boolean;
}>();

defineEmits<{
  toggleSidebar: [];
}>();

const router = useRouter();
const authStore = useAuthStore();
const colorModeStore = useColorModeStore();

const user = computed(() => authStore.user);

function handleLogout() {
  authStore.logout();
  router.push({ name: 'login' });
}
</script>

<style scoped>
.app-header {
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 9;
}
.header-left,
.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}
.trigger {
  font-size: 18px;
  cursor: pointer;
  transition: color 0.3s;
}
.trigger:hover {
  color: #10b981;
}
.user-greeting {
  /* Inherit from Ant Design Layout header — adapts to dark/light mode */
}
</style>
