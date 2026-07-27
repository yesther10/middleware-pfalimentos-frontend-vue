<template>
  <a-layout class="app-layout">
    <a-layout-sider
      v-model:collapsed="collapsed"
      :trigger="null"
      collapsible
      width="240"
      class="app-sider"
    >
      <AppTitle />
      <a-menu
        v-model:openKeys="openKeys"
        v-model:selectedKeys="selectedKeys"
        mode="inline"
        theme="dark"
        :inline-collapsed="collapsed"
        @click="handleMenuClick"
      >
          <template v-for="group in menuGroups" :key="group.key">
            <a-sub-menu>
            <template #title>
              <component :is="group.icon" v-if="group.icon" />
              <span>{{ group.label }}</span>
            </template>
            <a-menu-item
              v-for="item in group.children"
              :key="item.key"
            >
              <component :is="item.icon" v-if="item.icon" />
              <span>{{ item.label }}</span>
            </a-menu-item>
          </a-sub-menu>
        </template>
      </a-menu>
    </a-layout-sider>
    <a-layout>
      <AppHeader @toggle-sidebar="collapsed = !collapsed" />
      <a-layout-content class="app-content">
        <router-view />
      </a-layout-content>
      <AppFooter />
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  AppstoreOutlined,
  ShoppingOutlined,
  DollarOutlined,
  CarOutlined,
  BankOutlined,
  FileTextOutlined,
  ScheduleOutlined,
  UserOutlined,
  DashboardOutlined,
} from '@ant-design/icons-vue';
import AppHeader from './AppHeader.vue';
import AppFooter from './AppFooter.vue';
import AppTitle from './AppTitle.vue';

interface MenuItem {
  key: string;
  label: string;
  icon?: any;
  routeName?: string;
}

interface MenuGroup {
  key: string;
  label: string;
  icon?: any;
  children: MenuItem[];
}

const collapsed = ref(false);
const openKeys = ref<string[]>([]);
const selectedKeys = ref<string[]>([]);
const route = useRoute();
const router = useRouter();

const menuGroups: MenuGroup[] = [
  {
    key: 'catalog',
    label: 'Catálogo',
    icon: AppstoreOutlined,
    children: [
      { key: 'categories', label: 'Categorías', icon: AppstoreOutlined, routeName: 'categories' },
      { key: 'attribute-options-attributes', label: 'Opciones de Atributos', routeName: 'attribute-options-attributes' },
      { key: 'attribute-options-options', label: 'Valores de Opciones', routeName: 'attribute-options-options' },
      { key: 'products', label: 'Productos', icon: ShoppingOutlined, routeName: 'products' },
    ],
  },
  {
    key: 'prices',
    label: 'Precios',
    icon: DollarOutlined,
    children: [
      { key: 'prices', label: 'Precios', icon: DollarOutlined, routeName: 'prices' },
    ],
  },
  {
    key: 'dispatch',
    label: 'Despacho',
    icon: CarOutlined,
    children: [
      { key: 'orders', label: 'Órdenes', icon: CarOutlined, routeName: 'orders' },
    ],
  },
  {
    key: 'commercial',
    label: 'Comercial',
    icon: BankOutlined,
    children: [
      { key: 'stock-sources', label: 'Fuentes de Stock', routeName: 'stock-sources' },
      { key: 'stock-source-stocks', label: 'Stock por Fuente', routeName: 'stock-source-stocks' },
      { key: 'stock-sale-representant-sources', label: 'Fuentes por Rep. Venta', routeName: 'stock-sale-representant-sources' },
      { key: 'frequencies', label: 'Frecuencias', routeName: 'frequencies' },
      { key: 'companies', label: 'Empresas', icon: BankOutlined, routeName: 'companies' },
      { key: 'companies-customers', label: 'Clientes', routeName: 'companies-customers' },
      { key: 'companies-sales-representatives', label: 'Rep. de Venta', routeName: 'companies-sales-representatives' },
      { key: 'credit', label: 'Crédito', routeName: 'credit' },
      { key: 'credit-notes', label: 'Notas de Crédito', routeName: 'credit-notes' },
      { key: 'customer-groups', label: 'Grupos de Clientes', routeName: 'customer-groups' },
      { key: 'companies-prospects', label: 'Prospectos', routeName: 'companies-prospects' },
    ],
  },
  {
    key: 'reports',
    label: 'Reportes',
    icon: FileTextOutlined,
    children: [
      { key: 'companies-sync-report', label: 'Sync de Empresas', routeName: 'companies-sync-report' },
      { key: 'prices-sync-report', label: 'Sync de Precios', routeName: 'prices-sync-report' },
    ],
  },
  {
    key: 'system',
    label: 'Sistema',
    icon: DashboardOutlined,
    children: [
      { key: 'dashboard', label: 'Dashboard', icon: DashboardOutlined, routeName: 'dashboard' },
      { key: 'logs', label: 'Logs', icon: FileTextOutlined, routeName: 'logs' },
      { key: 'schedules', label: 'Programaciones', icon: ScheduleOutlined, routeName: 'schedules' },
      { key: 'users', label: 'Usuarios', icon: UserOutlined, routeName: 'users' },
    ],
  },
];

// Sync selected keys with route
watch(
  () => route.name,
  (name) => {
    if (name && typeof name === 'string') {
      selectedKeys.value = [name];
      // Open parent group
      for (const group of menuGroups) {
        const match = group.children.find((c) => c.routeName === name);
        if (match) {
          openKeys.value = [group.key];
          break;
        }
      }
    }
  },
  { immediate: true },
);

function handleMenuClick({ key }: { key: string }) {
  for (const group of menuGroups) {
    const item = group.children.find((c) => c.key === key);
    if (item?.routeName) {
      router.push({ name: item.routeName });
      return;
    }
  }
}
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
}
.app-sider {
  overflow: auto;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 10;
}
.app-content {
  margin: 24px;
  margin-left: 264px;
  transition: margin-left 0.2s;
}
.app-layout .app-sider.ant-layout-sider-collapsed + .ant-layout .app-content {
  margin-left: 104px;
}
</style>
